# Copilot Instructions

This repo uses the `llm-workbench` chat harness.

Read and follow `AGENTS.md` for current operating layers and task workflows.

At the start of a chat, follow `.agentic/00.chat/workflows/chat-start.md`.
Use the current branch's `commitLogs/<session>/README.md` as the first source
of truth for chat lifecycle, branch, worktree, context-packet references,
commits, and metrics.

Do not assign the whole chat a durable layer, mode, or workflow. When a prompt
needs layer, mode, workflow, corpus, or rule context, use the current user
request, this repo's assistant instructions, and any repo-provided context
router if one exists.

Do not push, rewrite history, discard work, or overwrite work without explicit
human approval.
