#!/usr/bin/env bash
set -eu
: > review.md
: > tests.log
codex exec -s read-only - \
  < plan.txt > plan.md
cat plan.md
read -rp 'Build? [y/N] ' ok
test "$ok" = y
codex exec -s workspace-write - \
  < build.txt
git status --short
git diff HEAD
read -r -p 'Run tests? [y/N] ' ok
test "$ok" = y
node --test > tests.log 2>&1
codex exec -s read-only - \
  < review.txt > review.md
test "$(cat review.md)" = PASS
echo 'Ready for human review'
