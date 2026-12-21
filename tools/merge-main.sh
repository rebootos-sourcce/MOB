#!/usr/bin/env bash
# MERGE MAIN, WITHOUT HAND RESOLVING BUILD PRODUCTS.
#
# Usage, from the branch you want brought up to date, with a clean tree:
#
#     tools/merge-main.sh            merge origin/main into this branch
#     tools/merge-main.sh <ref>      merge another ref instead (default origin/main)
#     tools/merge-main.sh origin/trunk   the trunk flow's pull (docs/TRUNK.md)
#
# What it does, in plain words:
#   1. Fetches, then merges origin/main. For the generated files (engine.js,
#      source.html, atuned-packed.html, funnel/tokens.css, funnel/dist/*) git
#      takes main's copy by itself, through the merge driver this script sets
#      in your clone's .git/config. They are rebuilt in step 3 anyway.
#   2. If any file that is NOT generated conflicts (a real source conflict in
#      atuned_src/, funnel/, tests/ ...), it prints them and stops with the
#      merge still open. Fix those by hand, git add them, git commit, then run
#      this script again: it sees nothing to merge and goes on to step 3.
#   3. Rebuilds with the three CI builds, runs node tools/products.js, and if
#      the committed products are behind their source, commits the rebuilt
#      generated files. It never commits anything else.
#
# It needs what the build needs: bash, node, python3, and typescript 5.9.3
# where `npx --no-install tsc` finds it (CI runs: npm install --no-save
# typescript@5.9.3). Merging a branch INTO main with this file's driver would
# take the branch's copy, not main's: use this script on the branch side only.
set -uo pipefail

REF="${1:-origin/main}"
cd "$(git rev-parse --show-toplevel)"

GEN=(engine.js source.html atuned-packed.html funnel/tokens.css funnel/dist)
say() { printf 'merge-main: %s\n' "$*"; }
die() { printf 'merge-main: STOP: %s\n' "$*" >&2; exit 1; }

# %A is the current branch's copy and is where the result goes; %B is the other
# side's, the one being merged in, which is main. So `cp %B %A` takes main's.
git config merge.regen.name 'generated build product: take the merged-in side, rebuild after'
git config merge.regen.driver 'cp %B %A'

if [ -f "$(git rev-parse --git-dir)/MERGE_HEAD" ]; then
  say "a merge is already open in this clone; resolve it and commit it first"
  git diff --name-only --diff-filter=U | sed 's/^/  conflict: /'
  exit 1
fi
[ -z "$(git status --porcelain --untracked-files=no)" ] || die "uncommitted changes to tracked files; commit or stash them first"

case "$REF" in origin/*) git fetch -q origin "${REF#origin/}" || die "git fetch origin ${REF#origin/} failed" ;; esac

if git merge-base --is-ancestor "$REF" HEAD; then
  say "$REF is already in this branch; nothing to merge"
else
  say "merging $REF"
  if ! git merge --no-edit "$REF"; then
    unresolved="$(git diff --name-only --diff-filter=U)"
    if [ -n "$unresolved" ]; then
      printf 'merge-main: STOP: real conflicts in source files. Fix them, git add, git commit, then run this script again.\n' >&2
      printf '%s\n' "$unresolved" | sed 's/^/  conflict: /' >&2
      exit 1
    fi
    die "git merge failed with no conflicted file; see its output above"
  fi
fi

say "rebuilding generated files"
LOG="$(mktemp "${TMPDIR:-/tmp}/merge-main-build.XXXXXX")"
{ ./atuned_src/BUILD-engine.sh && ./atuned_src/BUILD.sh && ./funnel/BUILD-single.sh; } >"$LOG" 2>&1 \
  || { tail -20 "$LOG"; die "the build failed; full log in $LOG"; }

# products.js reads the COMMITTED copies, so it can only be asked after a commit.
# A rebuild changes source.html's stamp every time, so the working tree being
# dirty is not the question; whether the committed products match is.
if node tools/products.js >/dev/null 2>&1; then
  git checkout -q -- "${GEN[@]}"
  say "committed products already match their source; nothing to commit"
else
  git add -- "${GEN[@]}"
  git commit -q -m "Regenerate build products from source after merging $REF" -m "Rebuilt by tools/merge-main.sh." || die "commit failed"
  node tools/products.js || die "products.js still fails after the rebuild; the source itself does not build to the committed products"
  say "regenerated build products committed"
fi
say "done: $(git rev-parse --short HEAD), $REF merged and products match"
