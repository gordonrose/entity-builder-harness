#!/usr/bin/env bash
set -euo pipefail

# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: chat.script.local-merge.verify-chat-ready-to-merge-local-main.smoke-test
#   version: 2
#   status: active
#   created_on: "2026-06-16"
#   updated_on: "2026-11-29"
#   layer: 00.chat
#   domain: local-merge
#   disciplines:
#   - agentic
#   kind: script
#   purpose: Smoke test local-main merge readiness verifier classifications.
#   portability:
#     class: reusable
#     targets:
#     - llm-workbench
#   used_by:
#   - id: chat.workflows.chat-promote-to-main
#     path: .agentic/00.chat/workflows/chat-promote-to-main.md
#   - id: chat.script.local-merge.verify-chat-ready-to-merge-local-main
#     path: scripts/00.chat/local-merge/verify-chat-ready-to-merge-local-main/script.sh
#   effects:
#   - branches
#   - commits
#   - worktrees
#   - writes-files

SOURCE_ROOT="$(git rev-parse --show-toplevel)"
TMP_ROOT="$(mktemp -d "${TMPDIR:-/tmp}/local-convergence-verifier-smoke.XXXXXX")"

cleanup() {
  rm -rf "$TMP_ROOT"
}

trap cleanup EXIT

fail() {
  echo "ERROR: $*" >&2
  exit 1
}

copy_verifier_scripts() {
  local repo="$1"

  mkdir -p "$repo/scripts/00.chat/local-merge/verify-chat-ready-to-merge-local-main" "$repo/scripts/00.chat/session-log/paths" "$repo/scripts/00.chat/worktree/paths"
  cp "$SOURCE_ROOT/scripts/00.chat/local-merge/verify-chat-ready-to-merge-local-main/script.sh" "$repo/scripts/00.chat/local-merge/verify-chat-ready-to-merge-local-main/script.sh"
  cp "$SOURCE_ROOT/scripts/00.chat/worktree/paths/lib.sh" "$repo/scripts/00.chat/worktree/paths/lib.sh"
  cp "$SOURCE_ROOT/scripts/00.chat/session-log/paths/lib.sh" "$repo/scripts/00.chat/session-log/paths/lib.sh"
  mkdir -p "$repo/scripts/00.chat/local-merge/list-active-chat-branches" "$repo/scripts/00.chat/reporting/report-chat-workspaces"
  cp "$SOURCE_ROOT/scripts/00.chat/local-merge/list-active-chat-branches/script.sh" "$repo/scripts/00.chat/local-merge/list-active-chat-branches/script.sh"
  cp "$SOURCE_ROOT/scripts/00.chat/reporting/report-chat-workspaces/script.sh" "$repo/scripts/00.chat/reporting/report-chat-workspaces/script.sh"
  mkdir -p "$repo/scripts/00.chat/local-merge/report-chat-branch-overlaps"
  cp "$SOURCE_ROOT/scripts/00.chat/local-merge/report-chat-branch-overlaps/script.sh" "$repo/scripts/00.chat/local-merge/report-chat-branch-overlaps/script.sh"
}

init_repo() {
  local name="$1"
  local repo="$TMP_ROOT/$name/repo"

  mkdir -p "$repo"
  copy_verifier_scripts "$repo"

  git -C "$repo" init -q -b main
  git -C "$repo" config user.name "Smoke Test"
  git -C "$repo" config user.email "smoke@example.invalid"

  printf 'base\n' > "$repo/base.txt"
  git -C "$repo" add base.txt scripts
  git -C "$repo" commit -q -m "initial"

  printf '%s\n' "$repo"
}

canonical_worktree_path() {
  local repo="$1"
  local branch="$2"

  (
    cd "$repo"
    # shellcheck source=../worktree/paths/lib.sh
    source scripts/00.chat/worktree/paths/lib.sh
    AGENTIC_CHAT_WORKTREE_ROOT="$TMP_ROOT/worktrees/$(printf '%s' "$repo" | cksum | awk '{print $1}')" \
      chat_worktree_path_for_branch "$repo" "$branch"
  )
}

write_session_log() {
  local repo="$1"
  local session="$2"
  local branch="$3"
  local worktree="$4"
  local latest_sha="$5"
  local log_path="$repo/commitLogs/2026/jun/16/$session/README.md"

  mkdir -p "$(dirname "$log_path")"
  cat > "$log_path" <<EOF
# Chat Session: $session

<!-- agentic-session
id: $session
task: smoke test local convergence
branch: $branch
worktree: $worktree
layer: shared
mode: implementation
workflow: .agentic/shared/workflows/change-shared-process.md
status: ready
latest_commit_sha: $latest_sha
-->

## Commits

- Commit: \`$latest_sha\`
EOF
}

create_chat_branch_with_log() {
  local repo="$1"
  local session="$2"
  local latest_sha="${3:-}"
  local branch="chat/$session"
  local worktree
  local task_sha

  worktree="$(canonical_worktree_path "$repo" "$branch")"

  git -C "$repo" switch -q -c "$branch"
  printf 'work\n' > "$repo/work-$session.txt"
  git -C "$repo" add "work-$session.txt"
  git -C "$repo" commit -q -m "task work"
  task_sha="$(git -C "$repo" rev-parse HEAD)"

  if [ -z "$latest_sha" ]; then
    latest_sha="$task_sha"
  fi

  write_session_log "$repo" "$session" "$branch" "$worktree" "$latest_sha"
  git -C "$repo" add "commitLogs/2026/jun/16/$session/README.md"
  git -C "$repo" commit -q -m "record session log"
  git -C "$repo" switch -q main
  mkdir -p "${worktree%/*}"
  git -C "$repo" worktree add -q "$worktree" "$branch"
}

LOCAL_PROOF_ARGS=()
run_expect_state() {
  local repo="$1"
  local branch="$2"
  local state="$3"
  local should_succeed="$4"
  local out="$TMP_ROOT/output"
  local err="$TMP_ROOT/error"

  if [ "$should_succeed" = "yes" ]; then
    (
      cd "$repo"
      bash scripts/00.chat/local-merge/verify-chat-ready-to-merge-local-main/script.sh "${LOCAL_PROOF_ARGS[@]}" "$branch"
    ) > "$out" 2> "$err" || {
      cat "$out" >&2
      cat "$err" >&2
      fail "expected verifier success for $state"
    }
  else
    if (
      cd "$repo"
      bash scripts/00.chat/local-merge/verify-chat-ready-to-merge-local-main/script.sh "${LOCAL_PROOF_ARGS[@]}" "$branch"
    ) > "$out" 2> "$err"; then
      cat "$out" >&2
      fail "expected verifier failure for $state"
    fi
  fi

  if ! grep -q "State: $state" "$out"; then
    cat "$out" >&2
    cat "$err" >&2
    fail "expected state $state"
  fi
}

repo="$(init_repo eligible)"
session="2026-06-16-22-32-eligible"
branch="chat/$session"
create_chat_branch_with_log "$repo" "$session"
run_expect_state "$repo" "$branch" "eligible" "yes"

# Exercise committed candidate code from root, including its own helpers.
candidate_path="$(canonical_worktree_path "$repo" "$branch")"
candidate_result="$(cd "$repo" && bash "$candidate_path/scripts/00.chat/local-merge/verify-chat-ready-to-merge-local-main/script.sh" "$branch")"
[[ "$candidate_result" == *"State: eligible"* ]] || fail "committed candidate bootstrap failed"
touch "$candidate_path/pending-candidate-change"
if (cd "$repo" && bash "$candidate_path/scripts/00.chat/local-merge/verify-chat-ready-to-merge-local-main/script.sh" "$branch") >"$TMP_ROOT/bootstrap.out" 2>&1; then
  fail "dirty implementation bootstrap accepted"
fi
grep -q implementation-identity-read-failed "$TMP_ROOT/bootstrap.out" || fail "bootstrap identity failure lost"
rm "$candidate_path/pending-candidate-change"

# Report callers retain successful inventory rows and refuse unavailable reads.
worktree="$(canonical_worktree_path "$repo" "$branch")"
mkdir -p "$worktree/commitLogs/$session"
cp "$worktree/commitLogs/2026/jun/16/$session/README.md" "$worktree/commitLogs/$session/README.md"
git -C "$worktree" add "commitLogs/$session"
git -C "$worktree" commit -qm "add legacy branch-log fixture"
export REAL_GIT="$(command -v git)"
mkdir "$TMP_ROOT/report-fault-bin"
cat > "$TMP_ROOT/report-fault-bin/git" <<'EOF'
#!/usr/bin/env bash
args=("$@")
if [ "${1:-}" = -C ]; then shift 2; fi
case "$FAULT:${1:-}:${2:-}" in
  root:rev-parse:--show-toplevel|reference:show-ref:*|list:branch:--format=*|comparison:rev-list:*|status:status:*|tree:ls-tree:*|content:show:*)
    "$REAL_GIT" "${args[@]}"
    echo private-report-canary@example.invalid >&2
    exit 79 ;;
esac
exec "$REAL_GIT" "${args[@]}"
EOF
chmod +x "$TMP_ROOT/report-fault-bin/git"
for report in reporting/report-chat-workspaces local-merge/list-active-chat-branches; do
  success="$(cd "$repo" && bash "scripts/00.chat/$report/script.sh")"
  [[ "$success" == *"$branch"* ]] || fail "report omitted supported branch"
  for stage in root reference list comparison status tree content; do
    case "$report:$stage" in
      reporting/*:tree|reporting/*:content|local-merge/*:status) continue ;;
    esac
    if failure="$(cd "$repo" && PATH="$TMP_ROOT/report-fault-bin:$PATH" FAULT="$stage" \
      bash "scripts/00.chat/$report/script.sh" 2>&1)"; then
      fail "report accepted failed $stage read"
    else
      [ "$?" -eq 2 ] || fail "report lost unavailable status"
    fi
    [[ "$failure" == *read-failed* && "$failure" != *private-report-canary* && "$failure" != *missing-log* ]] || fail "report replaced failed observation with absence"
  done
done

missing_path="$(canonical_worktree_path "$repo" "$branch")"
mv "$missing_path" "$missing_path.unavailable"
inventory="$(cd "$repo" && bash scripts/00.chat/reporting/report-chat-workspaces/script.sh)"
[[ "$inventory" == *absent* && "$inventory" == *"$branch"* ]] || fail "missing unrelated registration aborted inventory"
if missing="$(cd "$repo" && bash scripts/00.chat/local-merge/verify-chat-ready-to-merge-local-main/script.sh "$branch" 2>&1)"; then
  fail "missing selected worktree accepted"
fi
[[ "$missing" == *worktree-registration-unavailable* ]] || fail "selected target lost strict availability failure"
mv "$missing_path.unavailable" "$missing_path"

repo="$(init_repo renamed-log)"
session="2026-06-16-22-32-renamed-log"
branch="chat/$session"
create_chat_branch_with_log "$repo" "$session"
worktree="$(canonical_worktree_path "$repo" "$branch")"
git -C "$worktree" mv \
  "commitLogs/2026/jun/16/$session" \
  "commitLogs/2026/jun/16/2026-06-16-22-32-short-log-name"
git -C "$worktree" commit -q -m "rename session log folder"
run_expect_state "$repo" "$branch" "eligible" "yes"

overlap_repo="$(init_repo overlap)"
git -C "$overlap_repo" switch -q -c chat/overlap-one
printf 'one\n' >> "$overlap_repo/base.txt"
git -C "$overlap_repo" commit -qam one
git -C "$overlap_repo" switch -q -c chat/overlap-two main
printf 'two\n' >> "$overlap_repo/base.txt"
git -C "$overlap_repo" commit -qam two
(cd "$overlap_repo"; bash scripts/00.chat/local-merge/report-chat-branch-overlaps/script.sh) > "$TMP_ROOT/overlap.out"
grep -q 'chat/overlap-one <-> chat/overlap-two' "$TMP_ROOT/overlap.out" || fail "ordinary overlap lost"
export OVERLAP_REAL_GIT="$(command -v git)"
mkdir -p "$TMP_ROOT/overlap-bin"
cat > "$TMP_ROOT/overlap-bin/git" <<'SH'
#!/usr/bin/env bash
case "$OVERLAP_FAULT:$*" in
  base-reference:show-ref*|branch-list:'branch --format='*|branch-paths:'diff --name-only main...'*)
    echo OVERLAP_NATIVE_CANARY >&2; exit 99 ;;
esac
exec "$OVERLAP_REAL_GIT" "$@"
SH
cat > "$TMP_ROOT/overlap-bin/comm" <<'SH'
#!/usr/bin/env bash
echo OVERLAP_NATIVE_CANARY >&2
exit 99
SH
chmod +x "$TMP_ROOT/overlap-bin/"*
for fault in base-reference branch-list branch-paths path-comparison; do
  status=0
  (cd "$overlap_repo"; OVERLAP_FAULT="$fault" PATH="$TMP_ROOT/overlap-bin:$PATH" \
    bash scripts/00.chat/local-merge/report-chat-branch-overlaps/script.sh) > "$TMP_ROOT/overlap-fault.out" 2>&1 || status=$?
  [ "$status" -eq 2 ] || fail "overlap $fault status"
  grep -q "stage=$fault" "$TMP_ROOT/overlap-fault.out" || fail "overlap $fault reason"
  if grep -Eq 'OVERLAP_NATIVE_CANARY|No overlapping|does not exist' "$TMP_ROOT/overlap-fault.out"; then fail "overlap $fault misreported"; fi
done

repo="$(init_repo behind)"
session="2026-06-16-22-33-behind"
branch="chat/$session"
worktree="$(canonical_worktree_path "$repo" "$branch")"
write_session_log "$repo" "$session" "$branch" "$worktree" "$(git -C "$repo" rev-parse HEAD)"
git -C "$repo" add "commitLogs/2026/jun/16/$session/README.md"
git -C "$repo" commit -q -m "record shared session log"
git -C "$repo" branch "$branch"
printf 'main update\n' > "$repo/main-update.txt"
git -C "$repo" add main-update.txt
git -C "$repo" commit -q -m "main update"
mkdir -p "${worktree%/*}"
git -C "$repo" worktree add -q "$worktree" "$branch"
run_expect_state "$repo" "$branch" "blocked-behind" "no"

repo="$(init_repo diverged)"
session="2026-06-16-22-34-diverged"
branch="chat/$session"
create_chat_branch_with_log "$repo" "$session"
printf 'main update\n' > "$repo/main-update.txt"
git -C "$repo" add main-update.txt
git -C "$repo" commit -q -m "main update"
run_expect_state "$repo" "$branch" "blocked-diverged" "no"

repo="$(init_repo dirty-chat)"
session="2026-06-16-22-35-dirty-chat"
branch="chat/$session"
create_chat_branch_with_log "$repo" "$session"
worktree="$(canonical_worktree_path "$repo" "$branch")"
printf 'dirty\n' > "$worktree/dirty.txt"
run_expect_state "$repo" "$branch" "blocked-dirty-chat-worktree" "no"

repo="$(init_repo missing-log)"
session="2026-06-16-22-36-missing-log"
branch="chat/$session"
git -C "$repo" branch "$branch"
run_expect_state "$repo" "$branch" "blocked-missing-log" "no"

repo="$(init_repo missing-worktree)"
session="2026-06-16-22-37-missing-worktree"
branch="chat/$session"
create_chat_branch_with_log "$repo" "$session"
worktree="$(canonical_worktree_path "$repo" "$branch")"
git -C "$repo" worktree remove "$worktree" >/dev/null
run_expect_state "$repo" "$branch" "blocked-missing-worktree" "no"

repo="$(init_repo log-mismatch)"
session="2026-06-16-22-38-log-mismatch"
branch="chat/$session"
create_chat_branch_with_log "$repo" "$session" "deadbeefdeadbeefdeadbeefdeadbeefdeadbeef"
run_expect_state "$repo" "$branch" "blocked-log-head-mismatch" "no"

repo="$(init_repo integration-proof)"
session="2026-06-16-22-39-integration-proof"
branch="chat/$session"
create_chat_branch_with_log "$repo" "$session"
worktree="$(canonical_worktree_path "$repo" "$branch")"
mkdir -p "$worktree/scripts/repo/check-selection"
mkdir -p "$worktree/scripts/04.deploy/inventory-deploy-control"
cat > "$worktree/scripts/04.deploy/inventory-deploy-control/script.py" <<'PYTHON'
import os
from pathlib import Path
import subprocess
Path(subprocess.check_output(['git', 'rev-parse', '--git-path', 'delivery-invoked'], text=True).strip()).write_text('invoked')
raise SystemExit(int(os.environ.get('FIXTURE_DELIVERY_EXIT', '0')))
PYTHON
cat > "$worktree/scripts/repo/check-selection/script.sh" <<'EOF'
#!/usr/bin/env bash
set -euo pipefail
[[ "$*" == '--checks fixture-proof --execute-local --json' ]]
test ! -f "$(git rev-parse --git-path delivery-invoked)"
[[ "$(git rev-parse HEAD)" == "$HEAD_SHA" ]]
git merge-base --is-ancestor "$BASE_SHA" "$HEAD_SHA"
printf '%s\n' invoked > "$(git rev-parse --git-path integration-invoked)"
if [ "${FIXTURE_INTEGRATION_DRIFT:-0}" = 1 ]; then touch unqualified-drift; fi
exit "${FIXTURE_INTEGRATION_EXIT:-0}"
EOF
git -C "$worktree" add scripts/repo/check-selection scripts/04.deploy/inventory-deploy-control
git -C "$worktree" commit -qm "Add fixture integration proof"
run_expect_state "$repo" "$branch" "blocked-missing-focused-proof" "no"
LOCAL_PROOF_ARGS=(--check fixture-proof)
run_expect_state "$repo" "$branch" "eligible" "yes"
test -f "$(git -C "$worktree" rev-parse --git-path integration-invoked)" || fail "integration proof was skipped"
rm -f "$(git -C "$worktree" rev-parse --git-path integration-invoked)"
FIXTURE_DELIVERY_EXIT=1 run_expect_state "$repo" "$branch" "eligible" "yes"
test -f "$(git -C "$worktree" rev-parse --git-path integration-invoked)" || fail "local integration proof was skipped"
test ! -f "$(git -C "$worktree" rev-parse --git-path delivery-invoked)" || fail "local merge invoked the deployment census"
FIXTURE_INTEGRATION_EXIT=1 run_expect_state "$repo" "$branch" "blocked-integration-proof" "no"

# Exercise actual callers with failing observations, including valid-looking
# stdout followed by failure. No pre-proof failure may invoke integration.
export REAL_GIT="$(command -v git)" REAL_AWK="$(command -v awk)"
export PROOF_MARKER="$(git -C "$worktree" rev-parse --git-path integration-invoked)"
mkdir "$TMP_ROOT/fault-bin"
cat > "$TMP_ROOT/fault-bin/git" <<'EOF'
#!/usr/bin/env bash
set -euo pipefail
args=("$@")
cwd=""
if [ "${1:-}" = -C ]; then cwd="$2"; shift 2; fi
failed=no
case "$FAULT:${1:-}:${2:-}" in
  root:rev-parse:--show-toplevel|reference:show-ref:*|branch:branch:*|tree:ls-tree:*|content:show:*|comparison:rev-list:*|ancestry:merge-base:*)
    failed=yes ;;
  root-status:status:*) [ "$cwd" != "$CHAT_PATH" ] || exit 88; failed=yes ;;
  chat-status:status:*) [ "$cwd" != "$CHAT_PATH" ] || failed=yes ;;
  post-status:status:*) [ ! -f "$PROOF_MARKER" ] || failed=yes ;;
  post-head:rev-parse:refs/heads/main) [ ! -f "$PROOF_MARKER" ] || failed=yes ;;
esac
if [ "$failed" = yes ]; then
  "$REAL_GIT" "${args[@]}"
  echo private-merge-canary@example.invalid >&2
  exit 128
fi
exec "$REAL_GIT" "${args[@]}"
EOF
cat > "$TMP_ROOT/fault-bin/awk" <<'EOF'
#!/usr/bin/env bash
set -euo pipefail
"$REAL_AWK" "$@"
if [ "$FAULT" = metadata ] && [ "${2:-}" = key=branch ]; then
  echo private-merge-canary@example.invalid >&2
  exit 2
fi
EOF
chmod +x "$TMP_ROOT/fault-bin/git" "$TMP_ROOT/fault-bin/awk"
for stage in root reference branch tree content metadata root-status chat-status comparison ancestry post-status post-head; do
  rm -f "$PROOF_MARKER"
  if failure="$(cd "$repo" && PATH="$TMP_ROOT/fault-bin:$PATH" FAULT="$stage" CHAT_PATH="$worktree" \
    bash scripts/00.chat/local-merge/verify-chat-ready-to-merge-local-main/script.sh "${LOCAL_PROOF_ARGS[@]}" "$branch" 2>&1)"; then
    fail "failed $stage read permitted eligibility"
  else
    [ "$?" -eq 2 ] || fail "$stage unavailable outcome became a state diagnosis: $failure"
  fi
  [[ "$failure" == *read-failed* && "$failure" != *private-merge-canary* && "$failure" != *State:\ eligible* ]] || fail "$stage safe failure lost"
  case "$stage" in
    post-*) [ -f "$PROOF_MARKER" ] || fail "post-proof observation was not exercised" ;;
    *) [ ! -f "$PROOF_MARKER" ] || fail "$stage failed observation permitted integration checks" ;;
  esac
done

FIXTURE_INTEGRATION_DRIFT=1 run_expect_state "$repo" "$branch" "blocked-integration-input-drift" "no"

echo "local merge readiness verifier smoke test passed."
