<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.workflow.implementation
version: 10
status: active
created_on: "2026-11-02"
updated_on: "2026-11-27"
layer: 03.product
domain: packages.design-system
disciplines: [agentic, architecture, frontend]
kind: workflow
purpose: Govern shared design-system implementation, selectable configurations and browser specimens.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.readme
  path: .agentic/03.product/design/README.md
-->

# Implement the design system

Current application status (2026-11-22): the catalogue UI in `apps/design-system-authoring/frontend` and its `products/design-system-catalogue/frontend` bootstrap have been restored at the user’s request. The brochure remains retired. Preview-only routes and checks apply again; brochure transfer/deployment claims remain historical. See the [recovery record](../plans/migration/retire-brochure-and-preview-apps.md).

For catalogue extraction, product-owned designs or browser product composition,
use [implement-product-designs](implement-product-designs.md) alongside this
workflow. Its standard supersedes the earlier global package registry and owns
the narrow verification scope for inspection chrome.

Use for shared layout/component code, token configuration, design registration,
generation and their preview consumers. Use
[change-harness](../../../01.harness/workflows/change-harness.md) when changing
this workflow or its standards. The user's task defines write and execution
authority; this workflow does not grant Git or deployment approval.

## Required context and boundaries

For every component addition or change, apply
[mandatory value ownership](../standards/capability-authoring.v1.md#mandatory-ownership-of-component-values).
Record each affected value's contract/token owner and inheritance before coding;
review actual resolution and consumption before completion. Extend the existing
design ownership guard for new detectable forms; do not invent a parallel guard
or treat existing violations as exemptions. Deferred execution is not a pass.

For configurable building blocks and named-variant boundaries follow
[capability authoring v1](../standards/capability-authoring.v1.md). Its panel
pilot groups contracts by catalogue family and reuses runtime validation;
it does not imply editor integration or a completed authoring service.

For the catalogue foundations/surfaces/controls sequence follow the
[active phased plan](../plans/implementation/catalogue-foundations-and-controls.md).
Implement shared contracts before authoring-page controls. Apply its explicit
draft/save boundaries; do not resume the paused fifty-template editor ahead of
Layout Foundations and Spacing & Surfaces. The layout-props section of the
existing layout standard owns the new reusable primitives.
For shared surface appearance and the consolidated editor follow
[surfaces v1](../standards/surfaces.v1.md). Reuse the existing spacing and shadow
contracts. Its approved colour-editor section and the linked catalogue colour
selection rule apply to new element/property editors, including later controls.

For direction-led page layouts and their combined showcase use the direction
section of [layout foundations](../standards/layout-foundations.v1.md) and its
[tracker](../plans/implementation/direction-layout-showcase-v1.md). Keep allowed
creative choices separate from invariant structure and application behaviour.

For application-shell compositions read [shell layout](../standards/application-shell.v1.md)
and its [tracker](../plans/implementation/application-shell-v1.md). Keep shell
geometry separate from navigation/modal interactions and preserve legacy schemas.

For region/template sizing read [region sizing](../standards/region-sizing.v1.md)
and its [tracker](../plans/implementation/region-sizing-v1.md). Keep layout v1
unchanged and prove viewport rules with a real independent viewport.

For colour work read [colour foundations](../standards/colour-foundations.v1.md)
and its [tracker](../plans/implementation/colour-foundations-v1.md). Use the
separate colour checks rather than unchanged font/profile matrices.
For component-specific role/offset combinations, apply the colour standard's
component contrast relationships after theme resolution. Reuse its resolver and
declare the component's actual adjacent surfaces; picker validity alone is not
contrast acceptance. Prove rendered states and preserved saved requests.
For direction-led colour v3, research/reference the palette families before
generation; prove Historical/Futuristic first, then complete19 directions. Use
accepted-anchor mapping and requested/resolved provenance, not more global hue
offset tuning. Follow the colour standard's explicit version/migration boundary.
For v4 composition coverage, retain that first family decision; author twelve
approved variants per direction and run the compiler's duplicate/separation gate
before output writes. Use its existing colour proof, not the unchanged font matrix.

For every design slice, apply the [accessibility standard](../standards/accessibility.v1.md).
Record applicable criteria, affected states, automated evidence and outstanding
human review in the owning plan. Use the existing scoped checks; scanner success
alone is not conformance. The initial [baseline tracker](../plans/implementation/accessibility-baseline-v1.md)
records the brochure implementation and its remaining review requirements.

Read the current chat's recorded worktree/session, the applicable implementation
tracker, the [layout standard](../standards/layout-foundations.v1.md), the
[configuration standard](../standards/design-configuration.v1.md), the existing
[design-system rules](../../../../docs/03.product/rules/design-system/layers/design-system.yml),
[design-label rules](../../../../docs/03.product/rules/design-system/concerns/design-label-theming.yml)
and [component rule pack](../../../../docs/03.product/rule-packs/design-system/add-design-system-component.yml).
Use [change completion](../../../shared/standards/require-change-completion.md)
for consumer impact, proof limits and handoff.

For typography work also read the
[typography standard](../standards/typography-foundations.v2.md). Its code-owned
subset contract, native APIs and marker-cycle semantics specialize this workflow.
For brand typography selection also read the
[profile standard](../standards/brand-profiles.v2.md),
[font catalogue standard](../standards/font-catalogue.v2.md) and its
[tracker](../plans/implementation/brand-typography-profiles-v1.md).
For bundled font assets use the
[bundled-font tracker](../plans/implementation/bundled-font-pairings-v1.md).
For the five-position extension use the
[five-position tracker](../plans/implementation/brand-spectra-five-step-v2.md).
For static-font, Banner and identity-role-retirement work read the
[marketing extension](../standards/marketing-typography.v1.md) and
[its tracker](../plans/implementation/marketing-typography-v1.md). Their explicit
unpublished schema migrations extend the preceding version-specific contracts.

For rating fonts, new assessment-based suggestions or disputed personality fit,
use the [font-assessment workflow](assess-font-personality.md) and its standard.
It owns repeatable eighteen-endpoint fit scores and separate role decisions.
Catalogue admission still follows the asset contract. Existing recipes are not
retrospectively approved or rewritten by that procedure.

The first runtime slice requires the diagnostic-coverage workflow named in the
user's AGENTS.md instructions: `.agentic/shared/workflows/verify-diagnostic-coverage.md`.
Its runtime contracts, review ledger and executable gate must be available in
the active worktree, or a specific resolution must be approved through the
[missing-governance procedure](../../../01.harness/standards/missing-governance-stop-condition.md).
This design workflow does not waive or replace that requirement.

## Ordered procedure

For subset-independent brand definitions and reference directions, read the
[art-direction standard](../standards/brand-art-direction.v1.md) and its
[tracker](../plans/implementation/brand-art-direction-v1.md). This additive
review contract does not replace existing typography recipes or approve their fit.

1. Record the exact task scope and active milestone in the existing tracker.
   Preserve unrelated edits and name affected public APIs, configurations,
   generated outputs, preview consumers and checks.
2. Establish the diagnostic predicate/consumer inventory before executable
   edits. Resolve required ownership or diagnostic prerequisites before runtime
   work; document-only work can proceed with no runtime predicate change.
3. Decide whether the request changes a shared contract, a design value, a
   composition or only inspection chrome. Update its narrow owner and use the
   existing rule pack's applicable checks. Apply the layout standard's
   presentation-ownership section: name node owners and coordination interfaces
   before changing geometry; run the existing design ownership guard and its
   negative fixtures for affected shared code.
4. Implement the smallest connected change: source data and validation,
   deterministic generation, public React/CSS API, then its actual consumer.
   Browser code consumes generated artifacts; design identity is selected at
   the boundary rather than inside individual components.
   For authoring UI changes and shared-component adoption, apply
   [governed authoring UI components](../standards/capability-authoring.v1.md#governed-components-in-the-authoring-ui).
5. During the authorized initial bootstrap, choose supported tool versions from
   current official documentation and installed runtime evidence. Record exact
   versions; add workspace dependencies using the package manager. Do not
   substitute tools after a failure without checking this workflow's recovery
   boundary. No package installation is a deployment.
6. Add focused tests alongside the changed responsibility. The preview uses
   public package exports, and browser tests inspect actual rendered geometry,
   responsive behaviour and configuration switching.
7. Consolidate source/consumer review. Apply the diagnostic workflow and
   proportionate repository verification with frozen inputs after the normal
   chat preparation sequence. Register actual commands, inputs and dependencies
   with the existing check selector as those commands are introduced.
8. Present the browser specimen and exact start/stop instructions. Record which
   results are automated, which remain unproved, and which require human visual
   acceptance. Update the tracker and session log.

## Command interface to implement

These root commands are implemented; their arguments are documented in the
package/preview READMEs. Token updates remain an explicit developer action.

| Command | Intended responsibility |
| --- | --- |
| `npm run design:tokens` | Explicitly regenerate owned CSS/types/docs. |
| `npm run design:tokens:check` | Fail when committed generated artifacts differ; no output rewrite. |
| `npm run design:check` | Package build/types, configuration tests and package boundaries. |

## Supported correction and recovery

Before recording verification inputs, compile the public package with
`npm run build --workspace @kanbien/design-system`, followed by
`npm run design:catalogue:build` when catalogue consumers are affected. Consumer proof binds the
workspace dependency including its emitted JS/declarations; building a stale
dependency during a check changes those inputs and correctly makes that attempt
uncertain. Rebuild first, repeat preparation and rerun the affected checks.
Do not exclude consumed compiled artifacts or accept an uncertain receipt.
For bundled-font browser proof also run `npm run design:preview:build` before
preparation. The browser suite consumes the actual production bundle through
an isolated Vite preview process; its declared dist inputs must be frozen too.
The focused design:browser command consumes prepared packages without rebuilding
unchanged catalogue inputs. Build dependencies before preparation. The explicit
design:browser:full command retains the exhaustive historical browser suite.

The delivery CI owner prepares that package after npm ci, and installs the
matching Chromium/runtime prerequisites with the locked Playwright CLI before
selected browser proof. These are local build/test prerequisites, not publication
or provider operations. The delivery census protects that preparation order.

A failed validation/test retains its evidence. Correct the owning source,
refresh generated outputs only through the owning generator, and rerun the
affected proof; do not hand-edit generated values or weaken assertions.
The generator must distinguish read-only checking from explicit output updates.

For an occupied development port, keep the existing process and let the preview
choose another available local port, reporting the actual address. Browser
tests use their own declared server/port. Install a required browser binary only
as part of authorized browser tooling setup; record which browser ran.
<!-- deterministic-check: allow reason="OS dependency recovery and administrative permission require environment-specific human judgment; this is not a universal automatic install condition" -->
When the installed browser reports missing Linux libraries, the authorized
bootstrap can use Playwright's official `install-deps chromium` command through
the tool approval mechanism before retrying launch. Record installation and
actual browser proof separately; do not turn a launch failure into skipped tests.
<!-- deterministic-check: allow reason="Choosing a confined distro-library workaround requires explicit environment and permission review, not an automatic fallback" -->
If administrative installation cannot run, the bootstrap may unpack the missing
distribution packages in a task-specific temporary directory and supply its
library path only to the browser-test process. Keep that path out of versioned
runtime configuration and record its use/limits in the session evidence.

Dependency installation and test failures require diagnosis before retry.
Network/sandbox retries follow the tool approval mechanism. Unavailable runtime
contracts, undocumented substitutions, inaccessible sources, uncertain
destructive recovery or required missing gates use the existing missing-governance
procedure rather than an improvised bypass.

## Completion

Use the tracker's acceptance criteria and distinguish local runtime proof from
visual approval and any future deployment. Generated validity alone is not
browser proof. Passing browser tests is not human acceptance. A localhost URL
describes a live process only while that process remains running.

