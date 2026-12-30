# AGENTS.md

## Starting Assumption
I am building this repo, but I don't know best practices. If I ask for something that's not best practice, assume it's ignorance on my part rather than an instruction to ignore best practice and raise it in discussion.

## What this repo is
Kanbien: a platform layer that gives app features shared tools (persistence,
observability, diagnostics, retention, scheduling, workers, authentication,
authorization, i18n/l10n, generated frontends, repeatable deployment) so that
entities can be built reliably. AWS first, Azure later.

Where things live:
- `apps/` – app features (design-system authoring, smoke apps)
- `products/kanbien-platform/` – which apps make up the product; web frontend
- `packages/core/` – shared types and rules, no runtime dependencies
- `packages/design-system/`, `packages/design-catalogue/` – UI components and design values
- `platform/` – server, workers, persistence, security, observability, config
- `platform/adapters/aws/` – everything AWS-specific
- `infra/04.deploy/` – Dockerfiles and CloudFormation templates

Long-term direction: a software factory that builds apps from entity
definitions. That is the direction, not a rule for every task. Do the task
that was asked.

## How to work
- Make the smallest change that does the job. Prefer editing existing code over adding files.
- When something breaks, fix it. Do not add a check, rule or script to stop it recurring unless asked.
- Do not create new scripts, npm commands, rule/standard/workflow docs, CI workflows or evidence files unless asked by name.
- Prefer well-known libraries over building our own.
- Deleting unused code and docs is welcome. Say what you removed.
- If a task needs more than ~5 new files or ~30 minutes, stop and give a short plan first.
- When something is unclear, make the sensible choice and say so. Stop only for risky or hard-to-undo actions.
- A change is done only when the rule, the code, everything that uses it, and its checks agree. Do not confuse code that uses a component with the component itself.
- Report what is proved and what is not. Never claim a check passed that you did not run.

## Task types – read only what matches
- Design-system work (components, layout, colour, surfaces, typography) → start with `.agentic/03.product/design/workflows/implement-design-system.md`; it says which few files to read.

No match → read nothing extra.

## Checking your work
- Each package has `npm run <name>:check` (typecheck, build, tests), e.g.
  `npm run core:check`, `npm run platform:contracts:check`, `npm run design:check`.
  Run the checks for the areas you changed.
- Design values: `npm run design:tokens:check`.
- Run the design authoring app locally: `npm run design:dev`.
- Do not deploy or run AWS commands unless asked.

## Git
- One task per branch. Keep it small and merge soon.
- No bookkeeping commits (session logs, checkpoints).
- Never push, force-push, rewrite history, delete branches or discard work without explicit approval.

## Older guides
The old chat and process harness has been removed. What is left in `.agentic/`
is guides for design, entities, features, testing and deployment. Read one only
when a task type above, a skill or a README points to it. Its deployment guides
are partly out of date: to deploy, use `scripts/04.deploy/README.md`.

# Educate While Execute

When working with me, use small, teachable increments.

<!-- deterministic-check: allow reason="choosing and explaining a task-specific proving check is a human teaching instruction, not a deterministic verification procedure" -->
Before making each meaningful code change:
- explain the goal in plain English;
- name the exact files likely involved;
- describe the smallest proposed change;
- name one check that will show it worked;
- say what is deliberately not changing yet.

Wait for my explicit agreement before implementing that increment, unless I explicitly ask you to proceed autonomously.

After implementing an agreed increment:
- show what changed;
- explain how the pieces work together in plain English;
- state what remains untouched;
- propose only the next smallest increment.

Keep jargon low. Prefer one concept at a time. Treat “walk me through it” and “I’m tired” as requests to slow down further.
This instruction does not override safety, repository rules, or my explicit request to move faster.

Do not introduce new terms or vocabulary without first explaining what they are and why they are relevant to bring up now.
