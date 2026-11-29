<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.plan.typography-foundations-v1
version: 1
status: active
created_on: "2026-11-02"
updated_on: "2026-11-03"
layer: 03.product
domain: packages.design-system
disciplines: [agentic, architecture, frontend]
kind: plan
purpose: Track typography subset, native public components and the reusable browser specimen.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.readme
  path: .agentic/03.product/design/README.md
-->

# Typography foundations v1 implementation

## Authorization and prerequisites

User confirmed the existing layout review complete and requested integration
repair first, then this plan and implementation. No commit, merge, push, provider
operation or deployment is authorized. Continue in the session log's recorded
design worktree, preserving the separate observability worktree.

Integration repair now passes direct local checks: independent census covered,
27 census regression tests, acceptance-route rehearsal, infrastructure validation
(including negative-authz client validation), and persistence-write client tests.
The existing layout tracker retains earlier failures and their resolutions.
The chat-scoped diagnostic exception continues for this design-system work;
bounded safe outcomes and consumer tests remain required. No diagnostic ledger
adoption or new Core runtime is claimed.

Use the [implementation workflow](../../workflows/implement-design-system.md),
[typography standard](../../standards/typography-foundations.v1.md) and
[configuration standard](../../standards/design-configuration.v1.md).
README authoring follows the available write-readme skill.

## Result and deliberate limits

A /typography preview page demonstrates title, subtitle, eyebrow, native headings
1..6, paragraph, inline/block code, quote, caption/helper text, eight unordered
levels and six ordered levels. The same content can be inspected in reading,
wide/full pages and the existing 24-track compositions with comparison, overlay,
narrow width, RTL and stress controls. It is an actual public-package consumer.

Use one component family and complete generated configurations for both designs.
Design one uses sans; design two demonstrates serif headings/body and different
scale/leading/spacing/case. Use system font stacks only. Values remain provisional
for typography review. Colours inherit; no new colour themes, remote fonts,
syntax highlighting, Markdown parser, rich-text editor or business behaviour.

Native semantics and visual roles stay separate: Heading level controls h1..h6;
Text owns paragraph-like roles; Code/Quote/List own their appropriate HTML.
List marker cycles are shared structure and repeat indefinitely through context,
including across nested design providers. Mixed list kinds restart the cycle.
Narrow-list adaptation and local code scrolling are shared behaviour.

## Planned files and dependency boundaries

| Owner | Files / changes |
| --- | --- |
| Governance | This tracker; typography standard; workflow/configuration standard and design README discovery; layout tracker acceptance/resolution. |
| Sources | 01.tokens/01.foundation/typography.tokens.json; 02.semantic/typography.tokens.json; 04.designs/*/typography.tokens.json; registry v2. |
| Validation/generation | 01.tokens/schema/typography.schema.ts; 02.resolvers/resolveTypography.ts; registry schema, buildTokens.ts; generated typography-roles.ts plus existing CSS/names/docs. |
| Native components | 07.components/Typography/Typography.tsx and Typography.types.ts; 05.primitives/List/List.tsx; 06.patterns/typography/typography.css; existing styles/index/error exports. |
| Preview | pages/TypographyPage.tsx; specimens/TypographySpecimen.tsx; shared LayoutSpecimen content slot; App navigation; inspection-only styling. |
| Proof/docs | typography unit/render/type tests; typography browser/visual tests; package/schema/preview guides; selector inputs include new sources and tests. |
| Verification bootstrap | Delivery CI compiles the workspace dependency and installs matching Chromium before protected proof; census regressions bind the order and exact commands. |

No empty builder family: the CSS recipe directly maps semantic roles to generated
variables. No new package dependency is planned. Registry v2 migration is explicit;
layout source/API/measurements stay unchanged. Generated docs switch from a
layout-only schema name to a resolved-design schema.

## Milestones

### Follow-up: numbered source folders

User authorized the previously proposed navigation-only numbering. Rename the
seven package layers to 01.tokens, 02.resolvers, 03.foundations, 04.providers,
05.primitives, 06.patterns and 07.components. Within tokens, number foundation,
semantic, builder and designs as 01 through 04. Keep tests, schema, generated,
component names, public exports and npm command names unchanged.

The package is still untracked in this chat, so no committed artifact path or
published deep-import compatibility is being migrated. Retire the initial
internal paths without aliases; preserve historical session/source material.
Update imports, stylesheet paths, compiler inputs, generator reads, fixtures,
check-selector inputs, active rule references and the existing README guides.
No runtime predicate, token value, schema meaning, error code or reporting
contract changes: the source reader/generator and their consumers retain their
existing safe outcomes and tests under the chat-scoped diagnostic exception.
No ADR is needed for this unpublished internal navigation-only arrangement.

- [x] N1 Record and dry-run the exact file moves; reject destination collisions.
- [x] N2 Move source files and update all active consumers and guides.
- [x] N3 Prove token output stability, package/preview/browser behaviour and check coverage.
- [x] N4 Record results and any remaining limits in the session log.

Numbering follow-up complete: 40 files moved, with active imports, build/generator
paths, selector inputs, rule references and guides updated. Five generated token
files retain their pre-move SHA-256 values. Package/type/generation checks and
five boundary tests passed; preview production build passed; 24 Chromium tests
passed. Final selected verification passed all 43 local instances (seven executed,
36 matching cached passes), zero findings; 17 later-stage checks remain deferred.
The initial attempt stopped before tests on an npm-version probe timeout. Its
report is retained alongside the passing retry in the session evidence. Human
typography review remains open; this navigation change does not approve visuals.

Statuses: pending, in progress, done, awaiting review. Check only observed results.

| Milestone | Status | Boundary |
| --- | --- | --- |
| T1 Contracts and scope | done | Governed native API, value bounds, list semantics, schema migration and diagnostic inventory agreed for implementation. |
| T2 Configured subsets | done | Both profiles validate and generate complete deterministic scoped artifacts. |
| T3 Native API | done | Public components/styles/types and failure consumers pass close tests. |
| T4 Reusable preview | done | Typography catalogue works through existing layouts and inspection controls. |
| T5 Verification and handoff | awaiting review | All 43 selected local checks passed with no findings; actual review URL and guides are available. Only human typography visual acceptance remains open. |

- [x] T1.1 Record scope, ownership, required roles and bounds before runtime edits.
- [x] T1.2 Define registry migration, native semantics, marker cycles and failure inventory.
- [x] T2.1 Add foundation/default/override files and strict typography schema/resolver.
- [x] T2.2 Migrate registry and emit complete CSS, types/names and resolved docs.
- [x] T2.3 Prove malformed/missing/unsafe/type/unit/alias conditions and deterministic output.
- [x] T3.1 Implement Heading, Text, Code, Quote, List and ListItem with stable native APIs.
- [x] T3.2 Add typed/unchecked negative and native rendering/list-context tests.
- [x] T3.3 Keep generated-only browser dependencies and native semantic boundaries.
- [x] T4.1 Add /typography navigation and catalogue, reusing the grid/inspection consumer.
- [x] T4.2 Show both full marker cycles and narrow/wide/column/RTL/stress inspection.
- [x] T5.1 Update source-backed package/schema/preview guides and check registration.
- [x] T5.2 Run package, preview, browser, census and affected existing integration proof.
- [x] T5.3 Record final governance, links/whitespace, actual URL and remaining limits.
- [ ] T5.4 Obtain human typography visual acceptance (layout acceptance is separate).

## Predicate / consumer inventory

| Boundary | Observations | Owner and proof |
| --- | --- | --- |
| Registry | v2 with complete known layout/typography references vs old schema, missing/unknown subset or version/source | registry schema; source and actual generator tests |
| Typography sources | bad read/JSON vs shape/entry/type/unit/bounds/missing roles | existing readSource plus typography schema; safe closed error and canary tests |
| Aliases | correct same-type foundation/default/override resolution vs missing/cycle/depth/layer mismatch | resolveTypography; unit tests and generated scope assertions |
| Public props | supported native level/role/code/list start vs invalid unchecked values | native components; type and server-rendered tests |
| List nesting | same-kind cycles, mixed-kind reset, adjacent reset, design-independent depth | List context; native rendered consumer and browser tests |
| Browser | preserved DOM/content, resolved font changes, constrained layout, local code overflow vs document overflow | actual preview with Chromium geometry/semantics/capture tests |

## Work and evidence log

- 2026-11-02: Plan and typography standard created before runtime work. Existing
  integration blockers corrected under explicit user authorization; all direct
  previously failing checks passed. Runtime work starts at T2.
- 2026-11-02 T2-T4: implemented registry v2, both complete typography profiles,
  validated independent alias resolution, generated role types/CSS/names/docs,
  native public APIs and /typography as a public-package consumer. No dependency
  was added; layout values and APIs stayed unchanged.
- Direct package check PASS: 18 unit/component tests, 3 boundary tests, library
  compilation and positive/negative type fixtures. Preview production build PASS.
  Browser suite PASS: 24 tests, both designs/all compositions at 320/768/1440,
  repeated native marker styles, switching, scope isolation, RTL, enlargement,
  code scrolling, overlay/navigation and deterministic review captures.
- Correction history: a malformed patch was rejected before applying runtime
  source changes; corrected its formatting. An unchecked-render fixture needed
  an explicitly compatible element type. First browser run 23/24: innerText
  reflected the deliberately changed eyebrow case. Now assert DOM text stability
  and separately assert uppercase-to-none CSS transformation; all 24 pass.
- Reviewed both captured pages. They show the intended two marker cycles and
  distinct sans/serif profiles. These are unapproved typography candidates.
- Actual user-facing port verified with Chromium: http://127.0.0.1:5173/typography,
  HTTP 200, one catalogue, 14 native nested lists and no client errors.
- Census review closed default .mts/.cts config discovery as well as js/ts/mjs/cjs;
  all six are fingerprinted and tested. Extended census regression PASS 28 tests.
- Source-backed READMEs cover all new exports, ownership, usage, rejected inputs,
  list nesting and accessible code scrolling. Existing design-layout-* check IDs
  now cover both subsets through their declared source/test directory inputs.
- 2026-11-03 final review correction: null Heading variants now reject rather
  than default; explicit null/false/number tests pass. An initial affected browser
  attempt ran all 24 tests but was correctly uncertain because its wrapper
  rebuilt compiled JS after input recording. Transitive consumer proof includes
  that emitted dependency, so prebuilding is now an explicit local workflow step.
- Cold-CI integration: the delivery workflow compiles the design package and
  installs matching Chromium/dependencies after npm ci and before proof. The
  census protects exact commands/order; regression suite now passes 29 cases,
  including removal, substitution and premature-order failures. Browser/tooling
  setup is not a provider or publication action. Remote CI was not invoked.
- Earlier broad/affected attempts retained uncertain results after source or
  emitted-input changes; no such receipt was accepted. Rebuilt first, completed
  governed preparation and reran with stable sources/artifacts.
- Final impact-selected local run PASS on 2026-11-03: 43 passed (9 executed,
  34 valid unchanged results reused), zero findings, 17 later-stage checks
  deferred. Elapsed 451.247286s; command execution 370.755757s. Report:
  /tmp/typography-stable-verification.json (ephemeral local observation).
  This includes all three registered design checks, 24 Chromium tests (26.8s),
  29 census cases, selector regression and the formerly failing acceptance/
  infrastructure/client validators. Package proof includes 18 unit/component
  and 3 boundary tests, positive/negative types, build and generation freshness.
- Final governed preparation PASS: 24 artifact headers, no deterministic-process
  or governed-command drift, zero selection findings. Full metadata inventory
  PASS 1,452 artifacts; 84 relative links and whitespace checks PASS. User URL
  http://127.0.0.1:5173/typography remains live (HTTP 200).
- Only status/evidence documentation is updated after that stable runtime run;
  focused governance checks cover those updates. The broad selector regression
  consumes .agentic documentation too, so its earlier receipt is historical
  after tracking edits; normal commit/integration gates retain qualification
  authority. No commit, merge, push, publication or deployment was performed.
- Remaining limits: human typography acceptance pending; no exact typography
  PNG baseline promotion, remote-CI execution, cross-browser/screen-reader
  certification, colour-mode contract or new standalone frontend linter is
  claimed. The available proof is types/schema/unit/boundary/build, Chromium
  behaviour/geometry/capture, repository checks and whitespace validation.
