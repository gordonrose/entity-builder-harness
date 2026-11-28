#!/usr/bin/env bash
set -euo pipefail

# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: harness.script.smoke-test-governed-script-command-drift
#   version: 2
#   status: active
#   created_on: "2026-06-19"
#   updated_on: "2026-11-28"
#   layer: 01.harness
#   domain: validation
#   disciplines:
#   - agentic
#   kind: script
#   purpose: Smoke test governed script command drift detection.
#   portability:
#     class: reusable
#     targets:
#     - llm-workbench
#   used_by:
#   - id: harness.standards.governed-script-permissions
#     path: .agentic/01.harness/standards/governed-script-permissions.md
#   - id: harness.script.check-governed-script-command-drift
#     path: scripts/01.harness/check-governed-script-command-drift.sh
#   effects:
#   - commits
#   - writes-files

fail() {
  echo "FAIL: $*" >&2
  exit 1
}

SOURCE_ROOT="$(git rev-parse --show-toplevel)"
TMP_ROOT="$(mktemp -d "${TMPDIR:-/tmp}/governed-script-command-drift.XXXXXX")"
trap 'rm -rf "$TMP_ROOT"' EXIT

REPO="$TMP_ROOT/repo"
mkdir -p \
  "$REPO/.agentic/00.chat/checklists" \
  "$REPO/.agentic/00.chat/workflows" \
  "$REPO/scripts/00.chat/session-log/checkpoint-chat-session-log" \
  "$REPO/scripts/01.harness"

cp "$SOURCE_ROOT/scripts/01.harness/run-governed-script.sh" \
  "$REPO/scripts/01.harness/run-governed-script.sh"
for dependency in scripts/01.harness/artifact-metadata/header_discovery.py .agentic/01.harness/artifact-metadata/taxonomy.yml; do
  mkdir -p "$REPO/${dependency%/*}"
  cp "$SOURCE_ROOT/$dependency" "$REPO/$dependency"
done
cp "$SOURCE_ROOT/scripts/01.harness/check-governed-script-command-drift.sh" \
  "$REPO/scripts/01.harness/check-governed-script-command-drift.sh"

cat > "$REPO/scripts/00.chat/session-log/checkpoint-chat-session-log/script.sh" <<'EOF'
#!/usr/bin/env bash
set -euo pipefail

# agentic-artifact:
#   schema: agentic-artifact/v2
#   id: smoke.fixture.checkpoint-chat-session-log
#   version: 1
#   status: active
#   layer: 00.chat
#   domain: smoke-test
#   disciplines:
#   - agentic
#   kind: script
#   purpose: Fixture approval-sensitive script for command drift smoke tests.
#   effects:
#   - writes-files

echo checkpoint
EOF

git -C "$REPO" init --quiet
git -C "$REPO" add scripts
cd "$REPO"

cat > .agentic/00.chat/checklists/bad.md <<'EOF'
# Bad

```bash
bash scripts/00.chat/session-log/checkpoint-chat-session-log/script.sh
```
EOF

if bash scripts/01.harness/check-governed-script-command-drift.sh \
    --paths .agentic/00.chat/checklists/bad.md \
    > "$TMP_ROOT/bad.out" 2>&1; then
  fail "direct approval-sensitive command was not flagged"
fi

grep -q 'direct-approved-governed-script' "$TMP_ROOT/bad.out" \
  || fail "drift finding did not include expected type"

cat > .agentic/00.chat/checklists/good.md <<'EOF'
# Good

```bash
bash scripts/01.harness/run-governed-script.sh --approved-action scripts/00.chat/session-log/checkpoint-chat-session-log/script.sh
```
EOF

bash scripts/01.harness/check-governed-script-command-drift.sh \
  --paths .agentic/00.chat/checklists/good.md \
  > "$TMP_ROOT/good.out"

cat > .agentic/00.chat/workflows/prose.md <<'EOF'
# Prose

The checkpoint helper lives at scripts/00.chat/session-log/checkpoint-chat-session-log/script.sh.
EOF

bash scripts/01.harness/check-governed-script-command-drift.sh \
  --paths .agentic/00.chat/workflows/prose.md \
  > "$TMP_ROOT/prose.out"

cat > .agentic/00.chat/workflows/basename-prose.md <<'EOF'
# Basename prose

The checkpoint-chat-session-log.sh helper is approval-sensitive.
EOF

bash scripts/01.harness/check-governed-script-command-drift.sh \
  --paths .agentic/00.chat/workflows/basename-prose.md \
  > "$TMP_ROOT/basename-prose.out"

export REAL_GREP="$(command -v grep)" REAL_FIND="$(command -v find)"
mkdir "$TMP_ROOT/fault-bin"
for command in grep find; do
  printf '#!/usr/bin/env bash\ncommand=%q\n' "$command" > "$TMP_ROOT/fault-bin/$command"
  cat >> "$TMP_ROOT/fault-bin/$command" <<'EOF'
case "$FAULT:$command:${1:-}" in
  content:grep:-n|scan:find:*)
    echo private-command-drift-canary@example.invalid >&2
    exit 78 ;;
esac
case "$command" in
  grep) exec "$REAL_GREP" "$@" ;;
  find) exec "$REAL_FIND" "$@" ;;
esac
EOF
  chmod +x "$TMP_ROOT/fault-bin/$command"
done
for stage in content scan; do
  if failure="$(PATH="$TMP_ROOT/fault-bin:$PATH" FAULT="$stage" \
    bash scripts/01.harness/check-governed-script-command-drift.sh --paths .agentic 2>&1)"; then
    fail "failed $stage read reported no drift"
  else
    [ "$?" -eq 2 ] || fail "$stage failure status lost"
  fi
  [[ "$failure" == *"command-drift-$stage-read-failed"* && "$failure" != *private-command-drift-canary* && "$failure" != *No\ governed* ]] || fail "$stage safe failure lost"
done

# With no instruction input the classifier is irrelevant; with an instruction
# input the same unavailable classifier must still fail closed.
printf '#!/usr/bin/env bash\nexit 79\n' > "$TMP_ROOT/fault-bin/python3"
chmod +x "$TMP_ROOT/fault-bin/python3"
PATH="$TMP_ROOT/fault-bin:$PATH" bash scripts/01.harness/check-governed-script-command-drift.sh \
  --paths scripts/00.chat/session-log/checkpoint-chat-session-log/script.sh > "$TMP_ROOT/code-only.out"
if failure="$(PATH="$TMP_ROOT/fault-bin:$PATH" \
    bash scripts/01.harness/check-governed-script-command-drift.sh \
      --paths .agentic/00.chat/checklists/good.md 2>&1)"; then
  fail "instruction input bypassed unavailable classification"
else
  [ "$?" -eq 2 ] || fail "classification failure status lost"
fi
[[ "$failure" == *command-drift-classification-read-failed* && "$failure" != *No\ governed* ]] \
  || fail "classification safe failure lost"

echo "governed script command drift smoke test passed"
