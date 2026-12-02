#!/usr/bin/env bash
# publish-release.sh — dual-publish built artifacts to an orphan `release` branch.
#
# Run from anywhere inside the repo AFTER the build artifacts (rules/, index/,
# state.json) have been generated/committed. Creates a brand-new ROOT commit
# (no parents) whose tree contains ONLY:
#   rules/  index/  state.json  README.md (generated, see below)
# and force-pushes it to refs/heads/release on origin.
#
# Implementation notes:
#  - Pure plumbing (temp index + hash-object + commit-tree + push <sha>:<ref>).
#    HEAD, the current branch, the real index and the working tree are NEVER
#    touched, so it is safe from a detached-HEAD CI checkout and leaves the
#    checkout exactly as it found it.
#  - Idempotent/repeatable: every run builds a fresh orphan commit and
#    force-updates the remote branch; release history stays a single commit.
set -euo pipefail

cd "$(git rev-parse --show-toplevel)"

for p in rules index state.json; do
  if [ ! -e "$p" ]; then
    echo "publish-release: missing artifact '$p' — run the build first" >&2
    exit 1
  fi
done

# Committer/author identity for commit-tree: honour existing git config/env,
# fall back to the bot identity the workflow configures (do not mutate config).
export GIT_AUTHOR_NAME="${GIT_AUTHOR_NAME:-$(git config user.name || echo 'rule-sync[bot]')}"
export GIT_AUTHOR_EMAIL="${GIT_AUTHOR_EMAIL:-$(git config user.email || echo 'rule-sync[bot]@users.noreply.github.com')}"
export GIT_COMMITTER_NAME="${GIT_COMMITTER_NAME:-$GIT_AUTHOR_NAME}"
export GIT_COMMITTER_EMAIL="${GIT_COMMITTER_EMAIL:-$GIT_AUTHOR_EMAIL}"

tmp_index="$(mktemp)"; rm -f "$tmp_index" # nonexistent path = empty index; a 0-byte file makes git print a spurious "index file smaller than expected"
trap 'rm -f "$tmp_index"' EXIT
export GIT_INDEX_FILE="$tmp_index"

git read-tree --empty
# -f: artifacts must land even if a stray .gitignore pattern matches them.
git add -f -A -- rules index state.json
[ -d binary ] && git add -f -A -- binary

# Generated README.md (blob via plumbing, never written into the worktree).
readme_blob="$(printf '%s\n' \
  '# release — generated mirror' \
  '' \
  'This branch is generated automatically by CI on every build.' \
  'It mirrors the built artifacts (`rules/`, `index/`, `state.json`) from `main`.' \
  'Do not edit or commit here — changes will be overwritten on the next run.' \
  | git hash-object -w --stdin)"
git update-index --add --cacheinfo "100644,${readme_blob},README.md"

tree="$(git write-tree)"
unset GIT_INDEX_FILE

commit="$(printf '%s\n' "chore: publish release artifacts ($(date -u +%Y-%m-%dT%H:%M:%SZ))" \
  | git commit-tree "$tree")"

git push --force origin "${commit}:refs/heads/release"
echo "publish-release: release -> ${commit} (tree ${tree})"
