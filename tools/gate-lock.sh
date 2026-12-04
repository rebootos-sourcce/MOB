#!/usr/bin/env bash
# Runs one heavy, browser-driven gate (functional.js, design.js, boot.js,
# monitor.js, or anything else that launches Chromium) inside one of a small,
# fixed number of slots shared by every build on this machine.
#
# Usage, unchanged since 28 November:
#        tools/gate-lock.sh node tests/functional.js
#        tools/gate-lock.sh node tests/design.js
#        tools/gate-lock.sh node tools/monitor.js
# One call per gate, never one call around a whole list of gates: a slot
# held for a batch is a slot nobody else can use (tests/README.md has the
# 30 November case). A worktree branched before 30 November has the old
# one-slot copy; call /home/user/MOB/tools/gate-lock.sh from it instead.
# The command's own exit code is returned. Status, any time:
#        tools/gate-status.sh
#
# History. 28 November: five to eight Chromium gates launched at once on this
# 16GB box, the kernel OOM-killed them mid-run and every kill cost a full
# retry. The fix then was one global flock, so exactly one browser gate ran
# at a time. 30 November: that mutex became the bottleneck instead, with
# four callers queued behind one, the longest for 49 minutes.
# Measured on this box that night (tests/README.md, "Running the browser
# gates under load", has the numbers): one browser gate costs about 1 to 1.6
# of the 4 cores and 1 to 2.5GB of memory at peak out of about 14.5GB free,
# so the ceiling is CPU and disk, not memory. Two at once were measured
# fitting with room to spare; three were not measured, so 2 is the default.
# So this is now a counting semaphore of GATE_LOCK_SLOTS flock files.
#
# Rules this keeps:
# - Slot 1 IS the old lock file, /tmp/mob-browser-gate.lock. A caller still
#   running the old one-slot script waits on the same file as slot 1 here,
#   so old and new callers together never exceed the slot count.
# - A gate that finds every slot free always runs, exactly as before. A
#   second or later concurrent gate is admitted only while the box has the
#   headroom floors below, so concurrency is never worse than the old mutex
#   and never the cause of an OOM or a full disk.
# - Waiters queue on one queue lock; only the head of the queue polls for a
#   free slot, once a second, so N waiters do not spin.
# - The gate inherits the slot's descriptor, as it did under flock(1), so
#   the slot stays held while the gate lives even if this wrapper is killed
#   outright. Chromium closes inherited descriptors for its own processes,
#   checked 30 November in /proc/<pid>/fd on a live run: the node gate held
#   the old lock and no Chrome process did. A TERM, INT or HUP sent here is
#   passed to the gate as TERM, and the history line is written once it
#   has exited.
#
# Tunables, all optional:
#   GATE_LOCK_SLOTS        slots, default 2 (1 restores the old mutex)
#   GATE_LOCK_TIMEOUT      seconds to wait for a slot, default 1800; on
#                          timeout this exits 1 without running the gate
#   GATE_LOCK_MIN_MEM_MB   MemAvailable floor to admit a 2nd+ gate, 4000
#   GATE_LOCK_MIN_DISK_MB  free disk on /tmp floor to admit a 2nd+ gate, 800
#   GATE_LOCK_DIR          state directory, default /tmp/mob-browser-gate.d
#   GATE_LOCK_FILE         slot 1's file, default /tmp/mob-browser-gate.lock;
#                          slot K is that path with .K added. Set it and
#                          GATE_LOCK_DIR only to test this script in private.
set -uo pipefail

if [ "$#" -eq 0 ]; then
  echo "usage: $(basename "$0") <command> [args...]" >&2
  exit 1
fi

SLOTS="${GATE_LOCK_SLOTS:-2}"
TIMEOUT_SECONDS="${GATE_LOCK_TIMEOUT:-1800}"
MIN_MEM_MB="${GATE_LOCK_MIN_MEM_MB:-4000}"
MIN_DISK_MB="${GATE_LOCK_MIN_DISK_MB:-800}"
STATE_DIR="${GATE_LOCK_DIR:-/tmp/mob-browser-gate.d}"
LEGACY_LOCK="${GATE_LOCK_FILE:-/tmp/mob-browser-gate.lock}"

case "$SLOTS" in ''|*[!0-9]*|0) echo "gate-lock: GATE_LOCK_SLOTS must be a whole number of 1 or more, got '$SLOTS'" >&2; exit 1;; esac
case "$TIMEOUT_SECONDS" in ''|*[!0-9]*) echo "gate-lock: GATE_LOCK_TIMEOUT must be whole seconds, got '$TIMEOUT_SECONDS'" >&2; exit 1;; esac

mkdir -p "$STATE_DIR" 2>/dev/null
slot_file() { if [ "$1" -eq 1 ]; then echo "$LEGACY_LOCK"; else echo "$LEGACY_LOCK.$1"; fi; }
now() { date +%s; }
mem_avail_mb() { awk '/^MemAvailable:/{print int($2/1024)}' /proc/meminfo; }
disk_avail_mb() { df -Pm /tmp 2>/dev/null | awk 'NR==2{print $4}'; }
cmdline="$*"
start=$(now)
deadline=$((start + TIMEOUT_SECONDS))
me=$$

# Announce this caller as waiting, for tools/gate-status.sh.
waitfile="$STATE_DIR/wait.$me"
printf 'pid=%s\nsince=%s\ncwd=%s\ncmd=%s\n' "$me" "$start" "$PWD" "$cmdline" > "$waitfile" 2>/dev/null
cleanup_wait() { rm -f "$waitfile"; }
log_timeout() {
  printf '%s slot=none/%s waited=%ss TIMEOUT, did not run, cwd=%s cmd=%s\n' \
    "$(date -u +%Y-%m-%dT%H:%M:%SZ)" "$SLOTS" "$TIMEOUT_SECONDS" "$PWD" "$cmdline" \
    >> "$STATE_DIR/history.log" 2>/dev/null
}

# Join the queue. Only the head of the queue looks for a slot.
exec {qfd}>>"$STATE_DIR/queue.lock"
if ! flock -w "$TIMEOUT_SECONDS" "$qfd"; then
  cleanup_wait; log_timeout
  echo "gate-lock: timed out after ${TIMEOUT_SECONDS}s still queued, did not run: $cmdline (tools/gate-status.sh shows who holds the slots)" >&2
  exit 1
fi

got=0
said_floor=0
while :; do
  for i in $(seq 1 "$SLOTS"); do
    exec {sfd}>>"$(slot_file "$i")"
    if flock -n "$sfd"; then
      # A free slot. If no other slot is held, this is the only gate and it
      # runs, as under the old mutex; otherwise it must pass the floors.
      busy=0
      for j in $(seq 1 "$SLOTS"); do
        [ "$j" -eq "$i" ] && continue
        exec {pfd}>>"$(slot_file "$j")"
        if ! flock -n "$pfd"; then busy=1; fi
        exec {pfd}>&-
        [ "$busy" -eq 1 ] && break
      done
      if [ "$busy" -eq 0 ]; then got=$i; break; fi
      ma=$(mem_avail_mb); da=$(disk_avail_mb)
      if [ "${ma:-0}" -ge "$MIN_MEM_MB" ] && [ "${da:-0}" -ge "$MIN_DISK_MB" ]; then got=$i; break; fi
      if [ "$said_floor" -eq 0 ]; then
        echo "gate-lock: a slot is free but the box is below the floor for a second gate (memory ${ma}MB free, needs ${MIN_MEM_MB}MB; disk ${da}MB free, needs ${MIN_DISK_MB}MB); waiting for the running gate to finish" >&2
        said_floor=1
      fi
      exec {sfd}>&-
      break
    fi
    exec {sfd}>&-
  done
  [ "$got" -gt 0 ] && break
  if [ "$(now)" -ge "$deadline" ]; then
    cleanup_wait; log_timeout
    echo "gate-lock: timed out after ${TIMEOUT_SECONDS}s, all $SLOTS slots held, did not run: $cmdline (tools/gate-status.sh shows who holds them)" >&2
    exit 1
  fi
  sleep 1
done

# Leave the queue so the next waiter can take the next slot.
flock -u "$qfd"; exec {qfd}>&-
cleanup_wait

waited=$(( $(now) - start ))
heldfile="$STATE_DIR/slot.$got"
acquired=$(now)
printf 'pid=%s\nsince=%s\nwaited=%s\ncwd=%s\ncmd=%s\n' "$me" "$acquired" "$waited" "$PWD" "$cmdline" > "$heldfile" 2>/dev/null
echo "gate-lock: slot $got of $SLOTS after ${waited}s wait: $cmdline" >&2

# Run the gate. It is started in the background only so a stop signal sent
# to this wrapper can be passed on; stdin is kept explicitly, because a
# background command otherwise reads /dev/null. INT becomes TERM because a
# background command in a script ignores INT.
child=0
forward() { [ "$child" -gt 0 ] && kill -TERM "$child" 2>/dev/null; }
trap forward TERM INT HUP
"$@" 0<&0 &
child=$!
echo "child=$child" >> "$heldfile" 2>/dev/null
rc=0
while :; do
  wait "$child"; rc=$?
  # wait returns early (rc > 128) when a trapped signal arrives; keep the
  # slot until the gate has really gone.
  kill -0 "$child" 2>/dev/null || break
done
held=$(( $(now) - acquired ))
rm -f "$heldfile"
printf '%s slot=%s/%s waited=%ss held=%ss exit=%s cwd=%s cmd=%s\n' \
  "$(date -u +%Y-%m-%dT%H:%M:%SZ)" "$got" "$SLOTS" "$waited" "$held" "$rc" "$PWD" "$cmdline" \
  >> "$STATE_DIR/history.log" 2>/dev/null
exit "$rc"
