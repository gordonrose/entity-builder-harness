<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.standard.frontend-performance-v1
version: 1
status: active
created_on: "2026-11-28"
updated_on: "2026-11-29"
layer: 03.product
domain: frontend.performance
disciplines: [frontend, architecture]
kind: standard
purpose: Govern frontend response budgets, efficient implementation and honest performance evidence.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.implementation
  path: .agentic/03.product/design/workflows/implement-design-system.md
- id: product.design.workflow.product-design-composition
  path: .agentic/03.product/design/workflows/implement-product-designs.md
- id: harness.architecture.rules.layers.apps
  path: docs/03.product/rules/apps/layers/apps.yml
- id: harness.architecture.rule-packs.create-entity
  path: docs/03.product/rule-packs/apps/create-entity.yml
- id: product.readme
  path: .agentic/03.product/README.md
-->
# Frontend performance v1

## Scope and owners

A page should become useful promptly, and a control should show its response
without making the user wait for unrelated work. Apply this standard to browser
apps, product composition, shared components and their preview surfaces when
frontend work is selected. Backend entity work does not require a UI to satisfy
this standard.

This file owns implementation expectations and interpretation of performance
evidence. The public `@kanbien/platform-contracts/frontend-performance` entry
owns the shared values and record definitions. Its
[measurements](../../../platform/contracts/src/frontend-performance/measurements.ts),
[reports](../../../platform/contracts/src/frontend-performance/reports.ts) and
[validators](../../../platform/contracts/src/frontend-performance/validation.ts)
are the code owners; consumers must reuse them rather than define independent
defaults or report formats. The [source guide](../../../platform/contracts/src/README.md#frontend-performance--shared-measurement-contracts)
explains those exports. A contract or this standard alone does not establish
that an application records timings or meets its budgets.

## User-visible budgets

`frontendPerformanceBudgets` is the single value owner. Its current values are:

| What the user experiences | Target | Maximum |
| --- | --- | --- |
| An action's visible response | 200ms | 400ms |
| A page becoming ready to use | 1000ms | 2000ms |

These are fixed user requirements. Do not relax them because a current page is
slow, a development environment is inconvenient or a measurement is incomplete.
Use the shared classification function for measured action/page durations;
record the measurement's limitations alongside the result.

An action's feedback and a remote operation's completion are separate events.
For example, Save can promptly show that saving has started while the request
continues. Show success only when the actual save outcome is known. The
`remote` category records that later completion using `app-completion`; it has
no implied 400ms deadline and its summary is `not-budgeted`. A quick pending
indicator must not be reported as a completed save. Keep failure, cancellation
and unsupported measurement distinct from successful completion.

## Implementation requirements

- Load only the code, styles, fonts and data needed for the selected page or
  visible feature. Keep authoring/catalogue material behind its owning boundary;
  a product page should not load every available design to render its selection.
- Reuse unchanged work. Resolve or compile shared configuration at its existing
  owner, reuse the result while its inputs are unchanged, and invalidate it when
  those inputs change. Avoid repeating whole-page work for an unrelated edit.
- Keep local actions local when their meaning permits it. Update the affected
  state and visible response promptly; explicit save or remote work retains its
  own completion and failure boundary. Performance changes must preserve data,
  focus, accessibility and the action's actual behavior.
- Let CSS and the shared layout primitives express arrangement and responsive
  sizing. Follow [layout ownership](../design/standards/layout-foundations.v1.md)
  when measurement is necessary. Group layout reads before writes where possible;
  avoid repeatedly reading geometry after each style change or letting a child
  mutate its ancestors to force a layout.
- Keep previews proportionate to the question being inspected. Render the
  relevant specimen or visible subset and defer unrelated expensive work.
  Preserve the interaction and layout being evaluated; a simpler preview is
  not evidence that an untested full page is fast.
- Keep recording and checks cheap enough to leave the behavior meaningful.
  Reuse the shared bounded records and existing verification owners; avoid
  per-render logging, duplicate measurement pipelines and unbounded retention.
  Measure recorder overhead before relying on its timings for acceptance.

These requirements guide implementation and source review. Loading on demand,
cached derived values and deferred previews are techniques to consider at the
responsible owner, not requirements to add a new cache, framework or generator.

## Honest measurements and comparisons

Name the operation, its start/end meaning and supported precision before using
its duration as evidence. The contract permits `app-ready-estimate` for page
readiness, `event-to-next-paint` or `app-ready-estimate` for actions, and
`app-completion` for remote completion. An application readiness estimate or a
scheduled drawing opportunity does not establish physical paint. Unsupported
timing must remain unsupported, not a fabricated zero or a compliance claim.

Retain the source, measurement version, environment, scenario, settings and
navigation conditions associated with observations. Keep development and built
preview results separate. Distinguish first visits, repeat visits and in-app
navigation. For a before/after comparison, change only the intended source and
keep the comparison conditions and operation definitions compatible; preserve
both source identities and the individual observations.

V1 reports are always `provisional`, their `p95Ms` is `null`, and comparison
impact is always `inconclusive` with `policy-unqualified` among its reasons.
Medians, maxima and numerical deltas describe the retained observations; they
do not establish a reliable improvement, regression or accepted baseline.
Retain failures, cancellations, unsupported outcomes, losses, rejected batches,
missing operations, mismatched conditions and overlapping observations. Do not
hide those gaps behind an average or a successful schema check.

There is no accepted sample floor in this version. Capacity limits in
`frontendPerformanceLimits` bound admitted data; they are not evidence of
adequate sampling. [Measurement qualification](../../../commitLogs/2026/oct/31/2026-10-31-10-17-design-system-layout-plan/plans/frontend-performance/README.md#measurements-and-acceptance)
remains pending: it must establish actual precision, recorder overhead and
unchanged-code variation before agreeing a comparison policy. Qualified claims
require its versioned contract/consumer handoff; existing v1 reports remain
provisional and cannot acquire qualification by changing a flag.

## Proportionate proof and handoff

Use [change completion](../../shared/standards/require-change-completion.md) and
the [test-execution standard](../../shared/testing/standards/test-execution.md).
Name the affected operation and risk, reuse valid evidence for unchanged inputs,
and run the existing checks selected for the changed owner. Scope preview proof
to the behavior changed; documentation pointers alone do not require an
application or browser suite. State what input changes invalidate reused proof.

Report implemented behavior, observed timings, measurement limits and pending
acceptance separately. Passing contracts or metadata checks proves those
boundaries; it does not prove page speed, remote completion or a production
result. Record actual check cost and unresolved evidence in the existing task
record without creating another tracker or recurring verification mechanism.
