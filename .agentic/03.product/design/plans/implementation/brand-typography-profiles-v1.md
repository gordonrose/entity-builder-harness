<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.plan.brand-typography-profiles-v1
version: 1
status: active
created_on: "2026-11-04"
updated_on: "2026-11-21"
layer: 03.product
domain: packages.design-system
disciplines: [frontend, architecture]
kind: plan
purpose: Track implementation and verification of sixteen typography profiles and live spectrum inspection.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.implementation
  path: .agentic/03.product/design/workflows/implement-design-system.md
-->

# Brand typography profiles v1

## Preview ordering — 2026-11-12

Move Title and its supporting Subtitle into the heading hierarchy, before H1–H6,
away from the opening Banner. Scope is TypographyWorkbenchPage specimen ordering
only: no shared token, font eligibility, control, provider or product changes;
no diagnostic predicate changes. Retain native labelled specimen regions and
font controls. Proof is one focused DOM-order/browser check, not a font matrix.
Completed: scoped preparation and the single browser order/control check pass;
diff whitespace check passes. Evidence /tmp/typography-title-order-*. Preview
running at http://localhost:5189/typography . No typography values changed.

User authorized implementation and interactive profile/spectrum inspection on
2026-11-04. Continue in this chat's recorded design worktree; no Git publication,
deployment, font downloads or persistence. Typography proposals need visual review.

## Milestones

- [x] B1: Establish source ownership, compatibility and predicate inventory.
- [x] B2: Author catalogue, four presets and all 16 profiles.
- [x] B3: Validate selections/capabilities and generate complete CSS variants.
- [x] B4: Add optional provider selection and synchronized preview controls.
- [x] B5: Prove negative inputs, generation, types and actual browser behaviour.
- [x] B6: Complete guides, preparation and selected verification.
- [ ] B7: User visual acceptance.

## Consumer and predicate inventory

| Boundary / alternatives | Owner and consumer | Planned proof |
| --- | --- | --- |
| Source absent / invalid JSON / valid JSON | Existing readSource -> generator fixed logical locations; no raw exception text | Generator failure-before-write fixtures |
| Catalogue wrong shape/version/keys, duplicate IDs, missing stack, empty/invalid capabilities versus valid | font-catalogue schema -> brand compiler | Unit canary and bounds fixtures |
| Preset missing/duplicate/invalid size/ordering versus four complete presets | typography-presets schema -> compiler | Unit mutation fixtures |
| Registry/profile missing, duplicate ID/combination, invalid binary axis, unknown reference/default, invalid bounds versus complete 16 | brand-profiles schema -> generator | Coverage, references, canary fixtures |
| Pairing missing/unknown, preset forbidden, weight/style unsupported versus approved | brand selection/compiler -> complete typography -> CSS/docs | Unit/type and exact CSS fixtures |
| Design brand omitted versus explicit, wrong source/version, disallowed resolved override/alias | registry + brand compiler -> generated design CSS | Compatibility and alias counterexamples |
| Browser selection absent, exact generated choice, malformed/extra keys/unknown tuple | provider -> fixed LayoutInputError; no content/raw value echo | SSR/type/Chromium tests |
| Select or keyboard range event -> known choice; default reset/original restoration | preview controls -> generated choices -> provider | Browser synchronization, DOM, computed CSS |
| Preview profile changes, nested/adjacent layouts, narrow/RTL/zoom | generated scopes + native typography -> actual browser | All-16 loop and regressions |

Reuse existing objectRecord/exactKeys, font-family and typography literal/bounds
validators. Do not copy CSS syntax safety rules. All profile source selectors are
validated IDs with fixed owned paths, never caller-supplied arbitrary paths.
Generated public metadata is derived only from validated sources.

Approved session diagnostic-adoption exception carries forward; newer records,
ledger and Core APIs remain absent in this worktree. No compliance/adoption claim.
Tests use existing package/browser check identities; add no parallel check system.

## Evidence

The existing designs retain their original typography unless a brand subset is
explicitly adopted; the preview can explore without adopting or saving.

Development evidence (retained history, superseded by final proof below):

- /tmp/brand-development-package-4.log: 34 unit/component and 5 boundary tests
  PASS, plus generated freshness/build/public type fixtures. Subsequently added
  a shared-token/capability counterexample; final package proof remains required.
- /tmp/brand-development-preview-3.log: strict preview TS + Vite build PASS.
- /tmp/brand-development-browser.log: 26 passed, 6 failed. Exact nested label
  matching failed for the new selects; enlarged-root intrinsic grid sizing
  overflowed. Browser inspection identified actual labels and overflowing spans.
  Added explicit accessible select labels and minmax(0,1fr)/wrapping tracks;
  no timeouts/assertions were weakened.
- /tmp/brand-development-browser-2.log: all 32 Chromium tests PASS, 39.9s.
  Covers every profile, all 82 approved variants, DOM/layout retention, sliders,
  default resets, original restoration, computed inspector and narrow/RTL/zoom.
  Later source review retained common support metrics in existing semantic tokens
  and added final resolved catalogue checks; final proof must include those changes.
- New negative type fixture exposed non-distributive Omit widening profile/preset
  membership. Corrected generated type distribution and preserved correlated
  selections in the preview; wrong tuples now fail types and runtime checks.
- Initial optional-prop TS and correlated-selection extraction errors are retained
  in /tmp/brand-development-preview.log and -2.log. Corrected, not suppressed.
- Reviewed control screenshot for Warm Heritage; captures remain review candidates,
  not user visual acceptance. No remote fonts/assets were installed.
- README skill used for bounded public-name, source-format and preview walkthroughs;
  skill sources read from the original worktree because this older worktree lacks
  them. No changes were made to that other worktree.

## Final verification and handoff

- /tmp/brand-preparation.log PASS: lifecycle metadata, deterministic process and
  governed-command checks pass; exactly the three existing design checks selected.
- /tmp/brand-final-verification.json PASS: zero findings, all three checks executed,
  none reused/deferred. Elapsed 110.16477s, execution 94.070743s.
  design-layout-browser 52.168712s, design-layout-package 21.651521s,
  design-layout-preview 20.25051s. Old receipts correctly invalidated for changed
  verified inputs; no uncertain receipt was accepted.
- Package: 35 unit/component tests and 5 boundary tests pass, plus token freshness,
  strict public/build-tool types (including forbidden tuples) and public build.
  [Profile fixtures](../../../../../packages/design-system/tests/brand-profiles.test.tsx)
  prove all combinations, catalogue/preset/selection failures, source safety,
  alias constraints, actual optional design adoption, new-font data extension,
  semantic-token reuse and failure-before-write capability validation.
  [Type fixtures](../../../../../packages/design-system/tests/brand-types.test.tsx)
  reject unsupported profile/pairing/preset combinations.
- Browser: all 32 Chromium tests pass (40.3s), including
  [five profile scenarios](../../../../../apps/design-system-preview/tests/brand-profiles.spec.ts).
  Actual computed CSS, all 82 choices, native keyboard operation, DOM/layout
  retention, nested reset, original restoration, inspector and narrow RTL/enlarged
  text pass. Existing 27 layout/typography tests remain intact.
  Used the previously recorded process-local isolated distro-library path; no
  browser dependency or system installation in this slice.
- Preview: strict TS and actual Vite production build pass, 41 modules.
  Precompiled CSS is 481.61kB / 13.80kB gzip; no runtime source-token loader.
- /tmp/brand-metadata.log PASS for 1,457 artifacts. All 106 relative links across
  16 design Markdown files resolve; the exact public README example was rendered
  through compiled exports and its documented token values asserted. Whitespace
  checks pass. Read/source review confirms the new public names are documented.
- Live localhost browser smoke: /typography HTTP 200, no page errors, Warm Heritage
  requests serif/400, keyboard change to disruptive selects Human Challenger.
  Existing preview process serves http://127.0.0.1:5173/typography.
- Reviewed Warm Heritage control and Cultural Manifesto specimen screenshots;
  candidates remain in ignored test-results, not accepted golden baselines.
- B7 remains open: user visual acceptance, local physical font availability and
  assistive-technology certification are not proved by these checks. No fonts
  downloaded, preference persistence, commit, merge, push or deployment.
- Only tracker/session handoff documentation changed after final runtime proof.
