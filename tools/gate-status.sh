#!/usr/bin/env bash
# Shows, at a glance, who holds the browser gate slots that tools/gate-lock.sh
# hands out, who is waiting, how long each has been there, and whether the
# box has headroom. Read only: it never takes, frees or kills anything.
#
# Usage: tools/gate-status.sh          the board
#        tools/gate-status.sh --brief  one line, for the end of a round
#
# The truth is the kernel's own lock table, /proc/locks, not the note files
# gate-lock.sh writes; a note with no lock behind it is reported as stale.
# A caller still running the pre-30-November one-slot script shows up in
# slot 1 (the same file) with its command read off the process tree.
#
# A slot held past GATE_STATUS_WARN_MIN minutes (default 45, the length
# reported for one tests/functional.js run under load on 30 November) is
# flagged LONG, and a slot whose caller has exited while
# something it started still holds it is flagged ORPHAN. Either exits 2.
# Both are a reason to look, not to kill:
# a whole chain of gates run under one hold legitimately takes longer.
set -uo pipefail

SLOTS="${GATE_LOCK_SLOTS:-2}"
STATE_DIR="${GATE_LOCK_DIR:-/tmp/mob-browser-gate.d}"
LEGACY_LOCK="${GATE_LOCK_FILE:-/tmp/mob-browser-gate.lock}"
WARN_MIN="${GATE_STATUS_WARN_MIN:-45}"
MIN_MEM_MB="${GATE_LOCK_MIN_MEM_MB:-4000}"
MIN_DISK_MB="${GATE_LOCK_MIN_DISK_MB:-800}"
BRIEF=0; [ "${1:-}" = "--brief" ] && BRIEF=1

slot_file() { if [ "$1" -eq 1 ]; then echo "$LEGACY_LOCK"; else echo "$LEGACY_LOCK.$1"; fi; }
now=$(date +%s)
fmt_dur() { local s=$1; if [ "$s" -ge 3600 ]; then printf '%dh%02dm' $((s/3600)) $((s%3600/60)); elif [ "$s" -ge 60 ]; then printf '%dm%02ds' $((s/60)) $((s%60)); else printf '%ds' "$s"; fi; }
lock_key() {  # dev:inode as /proc/locks prints it, e.g. fe:00:680873
  [ -e "$1" ] || return 1
  local d i; d=$(stat -c '%D' "$1"); i=$(stat -c '%i' "$1")
  printf '%02x:%02x:%s' $((0x$d >> 8)) $((0x$d & 0xff)) "$i"
}
note() { awk -F= -v k="$2" '$1==k{sub(/^[^=]*=/,""); print; exit}' "$1" 2>/dev/null; }
proc_age() { ps -o etimes= -p "$1" 2>/dev/null | tr -d ' '; }
proc_cmd() { ps -o args= -p "$1" 2>/dev/null | cut -c1-110; }
# The innermost command under a pid: what the gate actually is right now.
leaf_cmd() {
  local p=$1 c
  for _ in 1 2 3 4 5 6; do
    c=$(ps -o pid=,args= --ppid "$p" 2>/dev/null | grep -v -e chrome -e crashpad | awk 'NR==1{print $1}')
    [ -z "$c" ] && break; p=$c
  done
  proc_cmd "$p"
}

held=0; long=0; lines=()
for i in $(seq 1 "$SLOTS"); do
  f=$(slot_file "$i"); key=$(lock_key "$f") || key=""
  holder=""
  [ -n "$key" ] && holder=$(awk -v k="$key" '$2=="FLOCK" && $6==k {print $5; exit}' /proc/locks)
  nf="$STATE_DIR/slot.$i"
  if [ -z "$holder" ]; then
    if [ -f "$nf" ]; then lines+=("  slot $i  free   (stale note left by pid $(note "$nf" pid); harmless)"); else lines+=("  slot $i  free"); fi
    continue
  fi
  held=$((held+1))
  npid=$(note "$nf" pid)
  if [ -n "$npid" ] && kill -0 "$npid" 2>/dev/null; then
    since=$(note "$nf" since); dur=$((now - since)); waited=$(note "$nf" waited)
    what=$(note "$nf" cmd); cwd=$(note "$nf" cwd); now_running=$(leaf_cmd "$npid")
    extra="waited $(fmt_dur "${waited:-0}") first"
  elif ! kill -0 "$holder" 2>/dev/null; then
    # The process that took the lock is gone, but something it started
    # inherited the descriptor and still holds the slot. Name it.
    waitpids=" $(awk -v k="$key" '$2=="->" && $7==k {printf "%s ", $6}' /proc/locks)"
    orphans=""
    for p in $(fuser "$f" 2>/dev/null); do
      case "$waitpids" in *" $p "*) continue;; esac
      orphans="$orphans $p"
    done
    lines+=("  slot $i  HELD   ORPHAN: its caller (pid $holder) has exited; still held open by:")
    for p in $orphans; do lines+=("          pid $p, up $(fmt_dur "$(proc_age "$p")"): $(proc_cmd "$p")"); done
    lines+=("          the slot frees when that exits; worth a look, not a blind kill")
    long=$((long+1))
    continue
  else
    # An old-style flock(1) caller: its age includes its time queued.
    dur=$(proc_age "$holder"); dur=${dur:-0}
    what=$(proc_cmd "$holder"); cwd=$(readlink "/proc/$holder/cwd" 2>/dev/null)
    now_running=$(leaf_cmd "$holder"); extra="old-style caller, time includes its wait"
  fi
  flag=""; if [ "$dur" -ge $((WARN_MIN*60)) ]; then flag="  LONG, past ${WARN_MIN}m: worth a look, not a kill"; long=$((long+1)); fi
  lines+=("  slot $i  HELD   $(fmt_dur "$dur")  pid $holder  ($extra)$flag")
  lines+=("          caller: $what")
  [ -n "$now_running" ] && [ "$now_running" != "$what" ] && lines+=("          now:    $now_running")
  [ -n "$cwd" ] && lines+=("          in:     $cwd")
done

# Waiters: new-style notes with a live pid, then old-style flock(1) callers
# the kernel shows blocked on slot 1.
waiters=()
for wf in "$STATE_DIR"/wait.*; do
  [ -f "$wf" ] || continue
  p=$(note "$wf" pid); kill -0 "$p" 2>/dev/null || continue
  s=$(note "$wf" since); waiters+=("$((now - s)) pid $p  $(note "$wf" cmd)")
done
lk=$(lock_key "$LEGACY_LOCK") || lk=""
if [ -n "$lk" ]; then
  for p in $(awk -v k="$lk" '$2=="->" && $7==k {print $6}' /proc/locks); do
    [ -f "$STATE_DIR/wait.$p" ] && continue
    a=$(proc_age "$p"); [ -n "$a" ] && waiters+=("$a pid $p  $(proc_cmd "$p" | sed 's/^flock .*\.lock //')  (old-style)")
  done
fi

ma=$(awk '/^MemAvailable:/{print int($2/1024)}' /proc/meminfo)
da=$(df -Pm /tmp | awk 'NR==2{print $4}')
cores=$(nproc); load=$(cut -d' ' -f1 /proc/loadavg)
room="ok"; [ "$ma" -lt "$MIN_MEM_MB" ] && room="LOW MEMORY, a second gate will wait"
[ "$da" -lt "$MIN_DISK_MB" ] && room="LOW DISK, a second gate will wait"

if [ "$BRIEF" -eq 1 ]; then
  echo "gates: $held/$SLOTS slots held, ${#waiters[@]} waiting, $long long; memory ${ma}MB free, disk ${da}MB free, load $load on $cores cores ($room)"
  exit 0
fi

echo "Browser gate slots, $(date '+%Y-%m-%d %H:%M:%S %Z'): $held of $SLOTS held, ${#waiters[@]} waiting"
printf '%s\n' "${lines[@]}"
if [ "${#waiters[@]}" -gt 0 ]; then
  echo "  waiting, longest first:"
  printf '%s\n' "${waiters[@]}" | sort -rn | while read -r s rest; do echo "    $(fmt_dur "$s")  $rest" | cut -c1-150; done
fi
echo "Box: memory ${ma}MB available (second gate needs ${MIN_MEM_MB}), disk ${da}MB free on /tmp (second gate needs ${MIN_DISK_MB}), load $load on $cores cores: $room"
if [ -s "$STATE_DIR/history.log" ]; then
  echo "Last finished gates (UTC):"
  tail -n 5 "$STATE_DIR/history.log" | sed 's/ cwd=[^ ]*//' | cut -c1-150 | sed 's/^/  /'
fi
[ "$long" -gt 0 ] && exit 2
exit 0
