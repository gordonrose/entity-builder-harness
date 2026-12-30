<!-- agentic-artifact:
  schema: agentic-artifact/v3
  id: aws.workflows.execute-approved-aws-change
  version: 9
  status: active
  created_on: "2026-06-19"
  updated_on: "2026-12-30"
  layer: 04.deploy
  domain: infra.ci-cd
  disciplines:
  - agentic
  - sre
  kind: workflow
  purpose: Document Execute Approved AWS Change Workflow.
  portability:
    class: source-only
    targets: []
  used_by:
  - id: repo.agents
    path: AGENTS.md
-->
# Execute Approved AWS Change Workflow

Use this only after the user explicitly approves an AWS command or change plan
that may change cloud state. To deploy, use
[the deployment guide](../../../scripts/04.deploy/README.md).

Before running the command, confirm:

- AWS profile or account
- AWS region, when the service is regional
- target environment
- exact intended change
- rollback or recovery path

## Rules

- Do not run commands that change AWS without explicit approval in the current
  chat.
- Use the narrowest command that performs the approved change.
- Do not print or store secret values.
- Stop and ask before destructive actions the approval does not cover, such as
  deleting resources, replacing persistent storage, revoking access broadly, or
  changing DNS in a way that could interrupt service.
- Capture the result and verification evidence after execution.

## Output

Report what changed, which profile, region and environment was targeted, whether
verification passed, and any follow-up needed.
