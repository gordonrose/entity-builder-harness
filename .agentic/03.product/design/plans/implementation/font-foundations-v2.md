<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.plan.font-foundations-v2
version: 1
status: active
created_on: "2026-11-04"
updated_on: "2026-11-04"
layer: 03.product
domain: packages.design-system
disciplines: [frontend, architecture, agentic]
kind: plan
purpose: Track data-owned font profiles, role typography migration and their real consumer proof.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.readme
  path: .agentic/03.product/design/README.md
-->

# Font foundations v2

## Authority and scope

User authorized the mapped font-foundations implementation on 2026-11-04.
Continue in the recorded design-system chat worktree, preserving its existing
uncommitted layout/typography work and the separate observability worktree.
No commits, merges, pushes, dependency installation or deployment are needed.
Use [typography v2](../../standards/typography-foundations.v2.md) alongside the
existing design workflow. The chat-approved diagnostic-adoption exception remains
explicit; closed safe outcomes and consumer tests remain required, not waived.

## Decisions and consumer inventory

- New font-families.json and font-families.schema.ts own typed ordered stacks;
  remove the old TypeScript stack literals. Generic profiles cover serif,
  sans-serif, system-ui, cursive, fantasy, math and monospace while existing
  system profiles retain their exact stacks. Named faces are local selections,
  not downloaded assets; font files and variable-font axis controls are deferred.
- Add complete family/style/tracking/kerning fields to all 14 roles, retaining
  shared family defaults. Normalize absolute weight aliases, support numeric
  1..1000 and reject relative/reset keywords. Preserve native component APIs.
- Change registry subset selection to typography 2, layout remains 1. Keep the
  registry envelope v2 because its field shape is unchanged and subset versions
  explicitly communicate the changed contract. Migrate both local configurations.
- Build/resolver consumers read the new catalogue and validate references before
  output effects. Emit six artifacts including generated font-profiles.ts for
  public inspection metadata. Public index forwards that generated catalogue.
- Shared CSS applies roles; native lists use paragraph family/style/tracking/
  kerning. No new builder layer, provider, component family or style escape prop.
- Preview reuses /typography and existing grid/design controls, adds profile/
  fallback samples and a computed-role inspector. These are inspection-only native
  elements, not product component configuration or saved preferences.
- Existing package, schema, typography and preview READMEs describe actual files,
  examples and limitations. README skill guides source-backed changes. Existing
  directory-level check registrations cover the sources; review rather than add
  another check engine. No ADR: a versioned extension within the agreed design
  architecture, not a new public renderer or bootstrap surface.

## Diagnostic predicate and delivery inventory

| Boundary / alternatives | Owner / safe context | Consumer and planned proof |
| --- | --- | --- |
| Profile source inaccessible vs malformed JSON vs valid object | buildTokens.readSource; existing source.read-failed/source.parse-failed; fixed font-families logical source | Generator fails before output; file fixtures retain original CSS and exclude raw input/exception text. |
| Missing/wrong envelope or version; empty/oversized profiles | font-families schema; tokens.shape/fonts.schema and fixed fonts location | Actual generator and direct validator negative fixtures; no inferred font availability. |
| Invalid/duplicate ID; missing/empty/oversized stack; wrong entry shape | font-families schema; fonts.id/duplicate/stack, constant profile/entry locations | Direct validator and source generator reject before writes. IDs/strings stay out of errors. |
| Invalid named family vs unknown generic vs missing final generic | Same schema; fonts.family/generic/stack | Unicode/quoted-name success, injection/control/URL canaries rejected; generic/named distinction is tested. |
| Registered family vs unknown/unsafe reference | Typography resolver; fonts.reference at controlled logical location | Real resolution and generated-scope tests reject unknown IDs, preserve scope isolation and safe text. |
| Missing role / wrong type; supported weight/style/tracking/kerning vs invalid/reset/relative values | Typography schema; existing typography.* codes and named allowed fields | Direct and alias tests; exact numeric/keyword normalization; known input requests do not imply available font faces. |
| Typography 2 vs retained unsupported subset versions | Registry validator; existing registry.subset at registry.typography | Both real entries migrate; layout version and design IDs remain fixed. |
| Invalid source vs stale output vs write failure | Existing generator codes and logical locations unchanged | Existing staleness/collision/failure-before-write fixtures extended to catalogue source. No partial output claims. |
| Generated settings vs actual applied CSS | Shared recipe, public package and preview inspection | Browser computed-style assertions, preserved DOM, native semantics, lists, nested scopes and narrow/RTL behaviour. |

All boundaries are local build/configuration/UI operations. No workload, route,
database, provider or external reporter context applies. Closed error code plus
logical source identifies the safe next source check; no raw values or native
exceptions are copied. Core structured-record adoption remains outside this
approved exception; do not mark it adopted or import unfinished Core code.

## Tracked work

- [x] F1 Record scope, versioning, ownership, safe predicates and acceptance limits.
- [x] F2 Implement profile schema/data and complete typography v2 resolution.
- [x] F3 Migrate sources, generator and shared CSS; retain public native APIs.
- [x] F4 Extend profile/role preview, generated public metadata and documentation.
- [x] F5 Add schema/generator/type/browser counterexamples and consolidate source review.
- [x] F6 Prepare and run impact-selected local verification; record actual evidence.
- [ ] F7 User visual review of the extended font specimen.

F7 is independent human acceptance, not a condition that automated tests can
check on the user's behalf. Implementation handoff must distinguish it from
completed local proof. Existing typography review remains pending.

## Consolidated development review

- Profile data, validator, reference checks, generator, compiled public metadata,
  CSS and actual preview consumer were reviewed together. Layout and native React
  APIs remain unchanged; both registry entries explicitly select typography 2.
  Existing design override files need no copied defaults: their sparse overrides
  inherit the new complete semantic fields. Named-face quoting changes CSS text,
  not family order or selected identity. Six generated artifacts are now maintained;
  documentation output explicitly migrates to kanbien.resolved-design/v2.
- Profile envelope/ID/entry/name/generic/reference predicates and normalization
  cases map to direct fixtures, the actual generator and browser CSS probes.
  All six outputs remain unchanged on malformed/missing/invalid profile source.
  The public metadata export is generated, not a parallel manual registry.
- Initial development package run retained at /tmp/font-foundations-development-check.log:
  one negative fixture still declared typography 1 while testing a bad source path.
  Corrected that fixture's version to 2, leaving its source rejection assertion.
  /tmp/font-foundations-development-check-2.log PASS: 25 unit/component tests,
  five boundary tests, strict compilation/type fixtures and token freshness.
- /tmp/font-foundations-preview-build.log PASS: actual app typecheck/Vite build.
  /tmp/font-foundations-browser-development.log PASS: 27 Chromium tests in 27.0s,
  using the previously approved isolated Linux browser libraries. Existing native,
  layout, marker, scope, RTL, containment and deterministic-capture checks remain.
  New cases prove all role variables, generated profile stacks, computed inspection
  and bounded comparison requests. A controlled CSS-variable probe establishes
  recipe use; generator fixtures separately establish validated data production.
- README source review covers the new direct schema file/exports, generated public
  names, data examples, migration and unsupported font-loading/availability claims.
  No dedicated lint runner or assistive-technology certification was introduced.
  Final preparation and impact-selected proof remain F6; these direct runs are
  development evidence, not a substitute for the final selected checks.

## Final implementation proof

/tmp/font-foundations-preparation.log PASS; prepared frontend/configuration paths
select the three existing design checks with no coverage findings. Other dirty
paths belong to the earlier already-verified slices and were not changed by this
font extension. /tmp/font-foundations-verification.json PASS: all three executed,
zero findings, no deferred checks in this task's selection. Elapsed 101.650183s,
execution 83.018167s. Package proof includes 25 unit/component tests, five boundary
tests, compilation/type fixtures and generated freshness; preview typecheck/build
and all 27 Chromium tests pass. No check contract or assertion was weakened.

Metadata PASS for 1,454 artifacts; 88 relative documentation links resolve and
staged/unstaged whitespace checks pass. The README's appended profile/override
example is checked through the actual validator/resolver. Live user preview:
http://127.0.0.1:5173/typography, HTTP 200 and ten profile cards with no page errors
in Chromium. A localhost URL remains valid only while its process runs.

Implementation is complete; F7 remains user visual acceptance. No font files were
downloaded, no dependencies added, no production preferences or new React style
props introduced, and no Git/publication/deployment operation performed. The
diagnostic-adoption exception remains explicit rather than claimed compliance.
