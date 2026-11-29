<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.plan.layout-foundations-v1
version: 1
status: active
created_on: "2026-11-02"
updated_on: "2026-11-21"
layer: 03.product
domain: packages.design-system
disciplines: [agentic, architecture, frontend]
kind: plan
purpose: Track the first shared 24-track layout implementation with selectable design configurations and a local browser specimen.
portability: {class: source-only, targets: []}
used_by:
- id: product.readme
  path: .agentic/03.product/README.md
-->

# Design System Layout Foundations v1

## Sidebar and available-height laboratory — 2026-11-09

- [x] L1 Align the root layout page with the typography/colour workbenches:
  one navigation/header, collapsible tools sidebar, primary/comparison/nested
  specimens retained. Keep width, placement, composition, RTL and stress tools.
- [x] L2 Add preview-only Auto/Minimum/Fixed height modes (120..1200px), default
  Auto. Minimum grows with content; Fixed is a named keyboard-scrollable region,
  not clipped content. Preserve 24 tracks and responsive composition behaviour.
- [x] L3 Prove affected layout geometry, scroll/overlay, controls and narrow/
  enlarged accessibility; leave the live preview available and document limits.

Pre-edit inventory: app-owned LayoutFoundationsPage and new scoped layout CSS;
PreviewControls gains an optional inspection slot without changing its legacy
defaults/labels; LayoutSpecimen gains optional preview height settings with Auto
default and scroll-coordinate-correct measured overlay. App delegates root-page
navigation to its workbench; fixture routes retain their current navigation.
No shared package/token/schema/component/product/generated/font/colour changes.
Height values model the available containing region, not a new global fixed page
height or a claim that Grid stretches/vertically aligns content. Future reusable
page/panel fill, alignment and overflow policies need their own shared contract.
This slice does not introduce those policies through inspection CSS.

Controls bound finite integer dimensions and keep last valid state; no new thrown
runtime diagnostic predicates. Existing approved chat-local design error exception
is retained, with no Core/backend diagnostic work. A11y scope: labelled native
controls, visible focus/skip link, unique navigation, retained nodes/state,
keyboard-scrollable overflow,320px/200% text-spacing reflow and whole-page scans.
Use the existing layout browser files, preview build and ownership proof only;
avoid unchanged font/profile/colour matrices. Extend the owning README with the
write-readme skill; no Git/dependency/deployment work.

Initial preview build and six ownership fixtures pass. Fourteen layout browser
cases pass, including original geometry/breakpoints/scope/RTL plus height modes,
scrolled overlay and four desktop/narrow open/closed accessibility scans. The new
sidebar test incorrectly kept locating the button by its old “Hide settings”
name after it correctly changed to “Show settings”. Fixed only that locator to
follow both native names, retaining focus/geometry/node assertions and failed
trace. Rerun this affected case only after scoped preparation; no runtime repair,
timeout/assertion relaxation or unchanged matrix rerun is needed.

The initial scans also retained one aria-prohibited-attr needs-review result each:
the existing visual Grid div had an unsupported aria-label without a semantic
role. Remove that label at the app call (the containing specimen section/scroll
region remains named), rather than inventing an interactive ARIA grid role or
disabling a scanner rule. Rerun the three new affected browser cases. The sidebar
expansion case explicitly uses Full width so a valid Wide maximum does not mask
its available-space assertion.

User's live5185 report reproduced a real500 from Vite's cached missing CSS import:
the CSS was added during a multi-file update but the older running resolver kept
the earlier absence even after reloading/changing the importer. Isolated fresh
test/build servers were unaffected. Stopped only this chat's known5185 server
session32952 and restarted its same command/port; brochure5186 left running.
Fresh live Chromium now reports no overlay, failed responses or page errors and
shows the sidebar/Fixed height. Preserve failed/live evidence under the task cache;
do not claim initial HTTP200 HTML fallback requests proved module validity.

Complete. Final preview build/types, scoped preparation, six ownership fixtures
and all15 unique layout browser cases pass across the initial14 positives and
three corrected affected reruns. Existing geometry, breakpoint, scope/RTL and
content-retention checks remain; fixed-height scrolling/overlay and native sidebar
controls pass at desktop and320px with200%/spacing overrides. Four final axe4.14.0
reports have zero violations. Three have zero incomplete results; desktop/open
retains one color-contrast needs-review result for three partially scroll-clipped
sidebar labels. This is not a cleared scanner result or full accessibility proof.
The original unsupported-ARIA-label finding is absent after its app-owned fix.
Actual zoom/AT/visual acceptance and clipped-state review remain separate.

Initial failure/scan/trace evidence is retained in
.cache/design-layout-sidebar-2026-11-09/initial-browser/; corrected proof in
final-browser/ and live/ (plus /tmp/design-layout-sidebar-*.log). README skill
documents only the changed app controls, optional inspection slot and height
ownership;36 relative paths and source/reader/whitespace review pass. Shared
tokens/packages, product output, fonts/colours and dependencies are untouched.
No unchanged font/profile/colour suites or Git/deployment work. Review
http://localhost:5185/; both5185 and brochure5186 remain running. Live captured
page has one navigation, working height tools, no Vite overlay or page errors.

## Outcome and current position

Build one shared React layout implementation and demonstrate it through a local
preview. The user can select either of two design configurations, change the
container width and composition, and inspect the same 24-track grid at different
available widths. The preview background is explicitly white; the shared grid
is transparent.

The user authorized implementation, dependency installation and local/browser
checks on 2026-11-02. The package, configuration pipeline, shared React layouts
and interactive preview are implemented. The user approved a chat-scoped
diagnostic exception on 2026-11-02. M1-M7 are complete: the user confirmed layout
review and the approved G2/G3 corrections pass their direct owning checks.
Later typography integration verification is tracked separately.
Git commits, merges, pushes and deployment remain outside
the authorization. The user's final visual acceptance remains a separate review.

At plan creation, the recorded chat worktree contains neither the design-system
package nor the preview app. Workspace discovery already includes `packages/*`
and `apps/*`; React and the proposed preview/browser tooling are not declared in
the root package. Existing design-system rules describe the architectural
direction, but no design implementation workflow currently exists.

## Existing authority and first implementation boundary

Use the existing sources rather than duplicate or move their rules:

- [Harness changes](../../../../01.harness/workflows/change-harness.md) govern
  creation of the design workflow and standards in M1.
- [Artifact placement](../../../../01.harness/standards/document-artifact-placement.md)
  governs the design namespace and this plan's product ownership.
- [Design-system rules](../../../../../docs/03.product/rules/design-system/layers/design-system.yml)
  govern tokens, generated artifacts, reusable React UI and application boundaries.
- [Design-label rules](../../../../../docs/03.product/rules/design-system/concerns/design-label-theming.yml)
  govern configuration selection, stable APIs and scoped generated CSS.
- [Component rule pack](../../../../../docs/03.product/rule-packs/design-system/add-design-system-component.yml)
  supplies applicable component, token, public-export and verification checks.
- [Change completion](../../../../shared/standards/require-change-completion.md)
  governs connected implementation, consumer impact and evidence.
- [Focused verification](../../../../../scripts/repo/check-selection/README.md)
  describes the existing check registration and selection mechanism.
- [Product entry point](../../../README.md) exposes this tracker. Session,
  branch and worktree facts remain in the current chat's session log.

M1 must establish and validate the owning design implementation workflow before
M2 introduces runtime code or dependencies. The existing product default
workflow is a placeholder and cannot substitute for that missing workflow.
The inventory below records the implemented responsibility boundaries; additions
and the intentionally absent accepted-screenshot directory are explained below.

## Agreed scope

| ID | Requirement |
| --- | --- |
| R1 | One shared implementation uses a fixed 24-track baseline. Track count is structural, not a per-design theme override. |
| R2 | Reading, wide and full container modes are independent of track count. Container placement and text alignment remain separate concerns. |
| R3 | Demonstrate one region; equal 2, 3, 4, 6, 8 and 12-column arrangements; and a main/sidebar arrangement such as 16 + 8. |
| R4 | Define responsive transitions in shared compositions. Preserve meaningful DOM/reading order when regions stack. |
| R5 | Two registered designs configure shared layout roles through data and the same subset contract. No copied grid, renderer or design-specific component fork. |
| R6 | Validate token sources, registry entries, aliases and complete resolved configurations at build time; emit deterministic scoped CSS and typed design IDs. |
| R7 | Select a design at a shared React boundary. Components consume stable CSS variables without resolving raw token JSON in the browser. |
| R8 | Preview width, composition, design and the optional 24-track overlay are controllable in the browser. Show two designs side by side as well as switching one specimen. |
| R9 | Layout works in constrained containing regions. Check narrow specimens inside a wide browser, long content, gaps, overflow and enlarged content. |
| R10 | Provide a documented local start command and report its actual working localhost URL. Use a local preview without platform services or a database. |
| R11 | Document public APIs, configuration ownership, build/check commands and how another page can consume the package. Register meaningful automated checks. |
| R12 | Keep inspection chrome and white background in the preview app; do not ship either as production grid styling. |

Excluded from this slice: populated typography specimens, typography/colour
token families, light/dark modes, product navigation/shells, business workflows,
tenant persistence, cloud resources, publishing and deployment. Do not import
Kanbien's legacy runtime or rebuild its canonical persistence machinery. Future
typography work consumes these layout foundations through the public API.

## Configuration and layout decisions to close in M1

These are proposed starting decisions for browser review, not accepted visual
baselines. Record the final choice and rationale in the decision log.

| Decision | Proposed starting point |
| --- | --- |
| Design identity | Use neutral fixture IDs `design-one` and `design-two`; keep identity separate from future light/dark modes. |
| Value precedence | Shared foundation values, shared semantic defaults, then explicit per-design overrides. Resolve each design independently. Avoid multi-parent design inheritance in v1. |
| Subset declaration | Registry entries name their configuration sources and layout contract version. Support only the layout subset initially; require no empty typography/colour subsets. |
| Measurements | Design one: gutter 24px, gap 16px, reading maximum 48rem, wide maximum 80rem. Design two: gutter 40px, gap 8px, reading maximum 52rem, wide maximum 95rem. Values are provisional fixtures. |
| Spacing ownership | Page/container owns outer gutters and placement; grid owns row/column gaps; items do not introduce implicit outer margins. Define full width as filling available space while retaining gutters. |
| Responsive basis | Prefer available container width for compositions. Decide named transitions and whether any threshold is an approved configuration parameter. Generate resolved query values where needed; do not promise arbitrary CSS-variable substitution inside query conditions. |
| Narrow behaviour | Keep 24 underlying tracks; change region spans/rows. Define each composition's transitions explicitly, including dense diagnostic examples. |
| Nesting | Decide and document independent nested grids versus inherited tracks. Implement only the selected v1 model, with an example and overflow proof. |
| Scope isolation | Generate every required layout variable within each design scope. Test adjacent/nested scopes so missing values cannot silently leak from another design. |
| Public API | Constrain container modes, supported compositions and spans 1 through 24. Separate native semantic markup, placement options and visual values. |

The design configuration standard owns these rules once implemented. This plan
tracks their initial introduction; it must not become a second permanent rulebook.

## Planned deliverables

The inventory is a starting implementation map. Retain stable responsibility
boundaries; explain file additions, consolidations or removals in the work log.
Do not create empty files simply to match this tree.

```text
.agentic/03.product/
  README.md                                      update discovery link
  workflows/README.md                            update workflow discovery in M1
  design/
    README.md                                    governance entry point
    workflows/implement-design-system.md
    standards/layout-foundations.v1.md
    standards/design-configuration.v1.md
    plans/implementation/layout-foundations-v1.md  this tracker

packages/design-system/
  README.md
  package.json
  tsconfig.json
  tsconfig.check.json
  01.tokens/
    01.foundation/core.tokens.json
    02.semantic/layout.tokens.json
    03.builder/page-container.tokens.json            only useful construction mappings
    04.designs/registry.json
    04.designs/design-one/layout.tokens.json
    04.designs/design-two/layout.tokens.json
    schema/tokens.schema.ts
    schema/design-registry.schema.ts
    schema/layout.schema.ts
    generated/tokens.css
    generated/design-ids.ts
    generated/token-names.ts
    generated/token-docs.json
  02.resolvers/validateTokens.ts
  02.resolvers/resolveDesign.ts
  02.resolvers/buildTokens.ts
  03.foundations/base.css
  04.providers/DesignProvider.tsx
  05.primitives/Grid/Grid.tsx
  05.primitives/Grid/GridItem.tsx
  05.primitives/Grid/Grid.types.ts
  05.primitives/Grid/Grid.css
  06.patterns/layout/compositions.ts
  06.patterns/layout/compositions.css
  07.components/PageContainer/PageContainer.tsx
  07.components/PageContainer/PageContainer.types.ts
  07.components/PageContainer/PageContainer.css
  index.ts
  styles.css
  tests/tokens.test.ts
  tests/layout-types.test.tsx
  tests/package-boundaries.test.mjs

apps/design-system-preview/
  README.md
  package.json
  tsconfig.json
  index.html
  vite.config.ts
  playwright.config.ts
  src/main.tsx
  src/App.tsx
  src/pages/LayoutFoundationsPage.tsx
  src/specimens/LayoutSpecimen.tsx
  src/inspection/PreviewControls.tsx
  src/inspection/TrackOverlay.tsx
  src/inspection/inspection.css
  tests/layout-behaviour.spec.ts
  tests/layout-visual.spec.ts
  tests/screenshots/                              reviewed baselines only

scripts/repo/check-selection/checks.yml            register actual checks/inputs
package.json                                     root convenience commands
package-lock.json                                resolved workspace dependencies
```

Package entry points and preview build configuration must agree on how CSS,
generated artifacts and TypeScript reach consumers. Do not rely on the preview
deep-importing package internals to make an otherwise unusable package work.

## Milestones and task checklist

Use statuses `pending`, `in progress`, `blocked`, `awaiting review` and `done`.
Check a task only when its stated result exists and the relevant evidence has
been recorded. `Blocked` describes a specific missing input or failed condition,
not ordinary unfinished work. Preserve failed or superseded evidence.

| Milestone | Depends on | Status | Completion boundary |
| --- | --- | --- | --- |
| M1 Governance and contracts | This plan; implementation authorization | done | Contracts verified; diagnostic prerequisite resolved by the explicit chat-scoped exception. |
| M2 Workspace and toolchain | M1 | done | Package/app scaffolds, supported tool versions and public build/style paths work. |
| M3 Design configuration pipeline | M2 | done | Two complete independently resolved configurations generate validated deterministic artifacts. |
| M4 Shared React layout | M3 | done | Public container/grid/composition APIs use the generated configuration and pass focused checks. |
| M5 Local layout preview | M4 | done | Working localhost specimen exposes all agreed inspection controls. |
| M6 Automated verification | M3-M5 | done | All three registered design checks passed; targeted source-impact plans select their expected consumers. Wider repository failures are recorded, not waived. |
| M7 Review and handoff | M6 | done | User confirmed layout review; G2/G3 direct repairs passed. Exact screenshot baseline promotion was not requested. Typography has independent review/proof. |

### M1: Establish governance and contracts

- [x] M1.1 Create the design README, implementation workflow and two standards;
  update product/workflow discovery without extending AGENTS.md with domain rules.
- [x] M1.2 Close the configuration/layout decisions above. Define required roles,
  allowed units/ranges, explicit defaults, configuration precedence and failure
  behaviour. Keep fixed structure distinct from selectable values.
- [x] M1.3 Define the public API, responsive/nesting model, generated-output
  ownership and browser acceptance cases. Assess whether an ADR is warranted
  against existing rules; record the disposition rather than assume one is needed.
- [x] M1.4 Validate governance metadata, links and applicable process checks;
  resolve missing ownership before runtime work starts.

### M2: Establish the package and preview toolchain

- [x] M2.1 Verify React, TypeScript, Vite and browser-test compatibility against
  current official documentation and the installed environment before selecting
  versions. Reuse existing conventions where applicable; record actual versions.
- [x] M2.2 Add the workspace manifests/configuration and public JS/type/CSS
  exports. Model React as a package peer dependency and an actual app dependency.
  Install dependencies only within the later authorized implementation task.
- [x] M2.3 Establish build, typecheck, token-generation, local-start and test
  commands. Record exact commands when they exist; proposed names are not proof.

### M3: Build two selectable layout configurations

- [x] M3.1 Author the shared layout values/defaults, registry, schemas and both
  design configurations. Reject unknown IDs/subsets, invalid values and references.
- [x] M3.2 Implement bounded alias resolution and explicit override precedence;
  detect cycles, missing tokens, unsupported units and invalid final configurations.
- [x] M3.3 Generate scoped CSS, design IDs, token names and documentation data;
  verify stable output on repeat builds and fail-on-stale-output checking.
- [x] M3.4 Add focused positive/negative configuration tests. Prove complete
  variable sets and independent resolution rather than accidental CSS inheritance.

### M4: Implement the shared layout API

- [x] M4.1 Implement a typed DesignProvider boundary using generated IDs. Load
  generated CSS through the public stylesheet path; do not resolve tokens during render.
- [x] M4.2 Implement reading/wide/full containers, the 24-track grid and items.
  Support the agreed placement options and validate unsupported usage appropriately.
- [x] M4.3 Implement equal 2/3/4/6/8/12-column and 16+8 compositions, plus a
  single region, with the chosen responsive and nesting model.
- [x] M4.4 Keep native document order, logical spacing and intrinsic sizing
  predictable. Keep styles scoped, the grid transparent and the preview background external.
- [x] M4.5 Add public-API compile-pass/fail and package-boundary checks as the API lands.

### M5: Build and run the local specimen

- [x] M5.1 Build the preview app as a public-package consumer with simple labels,
  region outlines and long-content examples; no typography catalogue or platform dependency.
- [x] M5.2 Add accessible design/container/composition/width/overlay controls.
  Switch the same specimen between designs and show two independent scopes side by side.
- [x] M5.3 Align the overlay to actual grid geometry and gaps. Its styles and
  measurement code belong to inspection, not the reusable layout package.
- [x] M5.4 Start the local server, confirm an HTTP response and actual rendered
  page, and report the working URL/port. Record if the process stops; a past URL
  is not evidence that a server remains running.

### M6: Connect automated proof

- [x] M6.1 Exercise every composition in both designs at narrow, intermediate
  and wide available widths. Include 320px, 768px and 1440px viewports plus narrow
  specimen containers inside a wide viewport; add exact transition-edge cases.
- [x] M6.2 Assert real geometry: container maxima/gutters, track spans, gaps,
  stacking, document order, nested layout and overflow. Test long unbroken content,
  enlarged content and RTL where logical layout is claimed; document intentional
  local overflow rather than hiding defects with page-level clipping.
- [x] M6.3 Prove switching changes intended measurements while retaining content,
  DOM order and the shared renderer. Check adjacent/nested scope isolation and
  usable keyboard/label behaviour for the preview controls.
- [x] M6.4 Capture deterministic visual states. Keep proposed captures separate
  from reviewed baselines; screenshots supplement behavioural assertions.
- [x] M6.5 Register actual check commands, runtime/configuration dependencies and
  full consumed inputs with the existing selector. Demonstrate that package,
  token and preview edits select their affected checks and consumers.

### M7: Review, document and hand off

- [x] M7.1 Document package usage, token ownership, public exports, supported
  layouts, configuration extension and local commands using the README skill.
- [x] M7.2 Present the live preview for user review. Record accepted/rejected
  measurements and responsive decisions. Reconcile source values and visual
  baselines with that review; do not infer visual acceptance from passing tests.
- [x] M7.3 Run applicable final checks after required preparation; record exact
  results and remaining limitations. Update this tracker and the session log.
- [x] M7.4 Hand off start/stop commands, actual local URL and the reusable entry
  points for the next typography slice. Leave all out-of-scope capabilities explicit.

## Tracking and evidence

Latest continuation: user confirmed layout review complete with no requested
measurement changes. G2/G3 direct repairs now pass: covered census, 27 census
regressions, acceptance-route rehearsal, infrastructure and both client checks.
Earlier failures below remain historical evidence. New typography work has its
own tracker; layout approval does not approve typography or exact PNG baselines.

At each work session, update the active milestone and its task checkboxes, append
a concise work-log entry, and link evidence using repository paths or safe local
report references. For checks record command, outcome, relevant inputs and limits.
Tests may be written alongside M3-M5; M6 consolidates their coverage and registration.
Reopen affected tasks when later changes invalidate their proof. Passing a
configuration test does not prove browser layout or human visual acceptance.

Current implementation progress: **7 of 7 milestones complete**. User review and
direct G2/G3 repair proof now close this layout slice. Historical failures below
remain evidence, not waivers; typography's subsequent full integration run is
recorded in its tracker/session log. No deployment or all-browser claim follows.

### Decision log

| Date | Decision | Basis |
| --- | --- | --- |
| 2026-11-02 | Use `.agentic/03.product/design/` for the design harness. | User-selected namespace. |
| 2026-11-02 | Use 24 tracks and shared React UI with selectable layout configurations. | Agreed architecture; existing design-label rules. |
| 2026-11-02 | Keep the initial preview white and defer populated typography/colour/mode work. | Agreed grid-first scope. |
| 2026-11-02 | Include two configurations and DesignProvider in the first slice. | Switching is a foundational acceptance case, not deferred theming work. |
| 2026-11-02 | Authorize implementation, dependencies and local/browser checks; retain human visual acceptance. | User's implementation approval. No Git publication approval. |
| 2026-11-02 | Choose independent nested grids and shared available-width transitions at 40rem/64rem. | Delegated initial choices recorded in the layout standard; measurements remain provisional for visual review. |
| 2026-11-02 | No new ADR for the initial governance contracts. | They specialize existing design-label and package-boundary rules without changing ownership or introducing an exception. Reassess for later structural changes. |
| 2026-11-02 | Bound the effective column gap by `100cqi / 48`. | Twenty-three unrestricted gaps can exceed a narrow 24-track grid. Preserve configured gaps at usable widths and cap only the effective column gap; row gap is unchanged. |
| 2026-11-02 | Keep a dedicated strict `tsconfig.design.json`. | Existing backend compiler settings do not describe DOM/JSX or bundler resolution. Shared frontend settings avoid preview-only compilation assumptions. |
| 2026-11-02 | Keep visual captures as unapproved ignored test artifacts. | Deterministic captures are automated evidence, not user-approved reference images. |

### Work log

| Date | Task/milestone | Result and evidence | Next action |
| --- | --- | --- | --- |
| 2026-11-02 | Planning | Created the scoped inventory, requirements, decision register and seven pending implementation milestones. Runtime work has not started. | M1 is the next milestone after implementation instruction; record plan verification in the session log. |
| 2026-11-02 | M1.1-M1.3 | Authored design entry point, workflow and two standards; linked discovery and recorded initial layout/configuration choices. These are governance artifacts only. | Verify the governance delta; resolve G1 before executable work. |
| 2026-11-02 | M1.4 | User explicitly approved G1's bounded chat-scoped diagnostic exception. Governance metadata, links and classification fixture check passed. | Implement without importing unfinished observability work. |
| 2026-11-02 | M2-M4 | Implemented both workspaces, strict frontend build, validated token pipeline, generated artifacts, scoped provider and public container/grid/composition API. Package check passed 9 unit/component and 3 boundary tests plus build/types. | Consolidate final registered check evidence. |
| 2026-11-02 | M5-M6.4 | Local preview running at http://127.0.0.1:5173/; Chromium suite passed, including both designs, eight compositions, three viewports, edges, nesting, controls, RTL and deterministic captures. | Complete registered repository verification and present for human review. |
| 2026-11-02 | Documentation | Applied README skill to package, schema, preview and script guides. Added shared `validation.ts`, component rendering tests and three check wrappers beyond the original tree. No empty screenshot-baseline directory was created. | Keep usage and ownership aligned with actual exports. |
| 2026-11-02 | Final source review | Hardened generator cleanup to remove only a temporary file it successfully created. Added a collision regression and effective builder bounds/maxima tests; subsequent registered package check passed. | No further runtime edits made during verification. |
| 2026-11-02 | M6.5-M7.3 | Governed preparation passed. All three design checks and the selector regression passed. Full selected local run: 38 passed (37 executed + one reused), four failed, 17 later-stage checks deferred. Exact failures are recorded below. | Obtain direction for G2/G3; do not claim repository-wide readiness or extend the diagnostic exception. |
| 2026-11-02 | M7.4 | Package/preview guides document public consumption, configuration ownership, watch/build commands and Ctrl+C stop behaviour. Actual preview http://127.0.0.1:5173/ remains available for review. | Review design values and responsive behaviour before typography work. |

### Verification record

- `npm run design:tokens`: generated complete scoped CSS, design IDs, token
  names and docs for both designs; subsequent `design:tokens:check` passed.
- `npm run design:check`: passed generation freshness, library compilation,
  compile-pass/fail fixtures, 9 unit/component tests and 3 package-boundary tests.
- Preview production build passed. Toolchain: Node 22.22.1, npm 9.2.0,
  TypeScript 5.9.3, React/React DOM 19.3.1, Vite 8.3.5, React plugin 5.2.0,
  Playwright 1.64.1 and tsx 4.23.15. Package guides link official documentation.
- Chromium 156.0.8078.4 (Playwright revision 1248) ran the actual preview.
  Latest expanded suite: 13 tests passed; screenshot captures match consecutive
  captures byte-for-byte. Human visual approval remains unproved.
- Browser bootstrap initially lacked Linux libraries. Official `install-deps`
  could not authenticate sudo. Under the workflow's explicit recovery path,
  missing Ubuntu libraries were unpacked in a task-specific `/tmp` directory
  and supplied through process-local `LD_LIBRARY_PATH`. No system installation
  or persistent application/library configuration change was made.
- Retained correction history: initial unit fixtures exposed a missing fixture
  foundation and JSX runner configuration; initial browser assertions exposed
  ambiguous/unusable control labels. Corrected fixtures/configuration and real
  accessible names, then reran passing suites; no test was skipped or weakened.
- Final preparation: 15 artifact headers passed, no deterministic-process or
  governed-command drift; commit-boundary identities recorded without findings.
  Two human-governed OS recovery conditions received explained allow markers
  after the initial deterministic heuristic rejected their prose.
- Full repository headers: 1,449 artifacts passed. Relative links: 56 across
  12 changed Markdown files passed. Whitespace checks passed.
- Final impact-selected local execution used all 71 changed task files with
  `--execute-local --json` after preparation. Runtime inputs remained frozen.
  Report: `/tmp/design-final-verification.json` (ephemeral local observation);
  the session log retains outcomes and exact command. Elapsed 1415.282939s;
  command execution 1205.927105s. 41 local instances executed: 37 passed and
  four failed; one further check reused a valid pass; 17 later-stage checks
  stayed deferred. No provider/package/deployment operation was performed.
- Registered `design-layout-package`, `design-layout-preview` and
  `design-layout-browser` passed in that run. Chromium: 13 tests passed (31.9s).
  Package proof includes the final collision and effective-builder regressions.
  The selector's own 80-case regression suite also passed.
- Independent impact plans passed without findings: a token edit and grid CSS
  edit each select package/preview/browser; a specimen-only edit selects preview
  and browser. These plans prove routing, not execution by themselves.
- Whole-run verdict is `gap`: acceptance-route-regression, shell-infrastructure,
  shell-negative-authz-client-check and shell-persistence-write-client-check
  failed. See G2/G3; these are not waived by G1.
- After that runtime-frozen run, only documentation/status bookkeeping changes
  were made. Those receive focused governance checks. They change the broad
  selector regression's consumed documentation bytes, so its earlier receipt is
  historical evidence, not a claim of reusable whole-repository readiness.

### Open issues and limitations

#### G1: Resolved for this chat by an explicit exception

The user's AGENTS.md instructions require
`.agentic/shared/workflows/verify-diagnostic-coverage.md` alongside coding work.
The supplied observability worktree has that workflow and a newer diagnostic
standard; this chat's recorded design worktree at `77f086d6` has neither that
workflow nor `scripts/repo/diagnostic-coverage/` and its review ledger/gates.
Its Core diagnostic module has the older descriptor API rather than the required
versioned record constructors/parser. Read-only comparison established the gap;
no other worktree's files were modified or copied.

The required workflow has been read in the supplied worktree. It requires
source-owned records, a review ledger and executable structural/semantic checks.
This slice cannot honestly claim those checks or substitute a local assertion
for them. General implementation approval does not authorize importing unfinished
observability work or waiving required governance.

Resolution requires the user's direction: integrate an approved diagnostic
baseline under the Git workflow, update the harness with a governed compatible
path, or approve a bounded one-off exception under the existing missing-governance
procedure. The user then explicitly approved the exception for this chat session.
Scope: implement this local design-system layout slice without importing the
unfinished newer diagnostic workflow/runtime/adoption machinery. Continue safe,
closed validation outcomes, predicate review, unit/type/boundary/browser tests
and normal verification. This is not diagnostic-adoption compliance and does
not waive future integration, shared policies in other chats or disclosure rules.
Follow-up: adopt the completed diagnostic baseline for this package when available.
No code from the observability worktree is copied under this exception.

#### Diagnostic predicate and consumer inventory (implemented under exception)

G1 was resolved before runtime edits. Token schemas and the resolver own closed
`DesignConfigurationError` codes and safe logical locations; public React APIs
own closed `LayoutInputError` codes. Tests exercise their actual callers and CLI
paths. This is bounded validation evidence, not diagnostic-ledger adoption.

| Boundary | Distinguishable observations | Owner and consumer | Implemented proof |
| --- | --- | --- | --- |
| Configuration source read/parse | Read rejected/thrown vs readable malformed JSON vs valid contents. | Build source reader; generator command reports failure without treating it as empty data. | Token tests; exact safe source classification and sensitive-value exclusion. |
| Registry/selection | Missing/empty/wrong-type/unknown ID; wrong subset version; duplicate/default ambiguity. | Registry schema/resolver and provider; prevent dependent generation/rendering. | Token and provider consumer tests. |
| Token content | Missing vs empty vs wrong type; unsupported unit; negative/nonfinite/out-of-range lengths; unknown keys. | Code-owned token/layout schemas; resolver consumes checked values only. | Positive/negative token tests, independent conditions and multi-issue cases. |
| Alias graph | Unknown reference vs cycle vs bounded-resolution failure. | Resolver; no generated output from unresolved configuration. | Exact alias and rejection tests. |
| Resolved layout | Complete valid defaults/overrides vs incompatible maxima or missing required roles. | Layout validator; CSS/types/docs generator. | Two-design resolution and isolation tests. |
| Output check/write | Stale output vs source-validation failure vs filesystem write failure/unknown partial update. | Generator/CLI; preserve nonzero outcome and safe uncertainty. | Determinism/staleness and filesystem failure tests. |
| Public props/preview controls | Valid typed/unchecked selection vs unsupported mode, composition, design or span. | Provider/layout components and control boundary; preserve content/state on supported switching. | Type fixtures plus actual component/browser callers. |

#### G2: Resolved — bounded local Vite/workspace census support

The independent delivery census reports two unresolved command relationships:
`apps/design-system-preview/package.json#scripts.build` (`implementation-unresolved`)
and `package.json#scripts.design:preview:build` (`unresolved-or-cyclic-npm-alias`).
Its bounded command tracer handles `tsc` but not `vite`. This is an integration
gap introduced by this slice, despite all three design checks passing.

The negative-authz and persistence-write client validators require a covered
census, so they fail with `delivery-inventory-not-covered`; infrastructure
verification includes the former and fails too. A direct read-only census
confirmed exactly these two findings. No provider call is needed to reproduce.

The diagnostic exception does not waive delivery coverage. Stop before an
unsupported command substitution or broadening the tracer's trust boundary.
Request direction to extend the owning harness for local frontend build tooling
with explicit classification, dependency mapping and regression proof.

#### G3: Resolved — acceptance-rehearsal fixture completed

The unchanged acceptance fixture at
`scripts/04.deploy/lifecycle/60-run/targets/kanbien-core-platform/core-server-persistence/acceptance-route-rehearsal/smoke-test.py:344`
expects `acceptance-evidence-retained-proof-receipts-required`, but its legacy
proof rejection case omits the mandatory restoration-verifier receipt. The
unchanged collector parser rejects missing arguments first, returning
`acceptance-evidence-arguments-invalid`. This failure does not exercise design
code. A clean-baseline suite was not run, so no baseline pass is claimed.

Proposed follow-up: under the owning deployment workflow, supply the required
receipt in that negative fixture so it reaches the intended retained-proof
predicate. Do not change the parser contract merely to satisfy the assertion.
User direction is requested before expanding this slice into that separate owner.

- Initial measurements remain provisional for visual review. Shared 40rem/64rem
  transitions, independent nested grids and gap clamping are recorded in the
  layout standard. Tool versions and browser-environment limits are recorded above.
- This plan provides no production deployment, platform adoption or tenant-setting
  persistence guarantee. Design selection initially belongs to the local preview.
- Additional design subsets and design modes need their own contracts and proof
  when introduced; registry presence alone must not claim they are implemented.
