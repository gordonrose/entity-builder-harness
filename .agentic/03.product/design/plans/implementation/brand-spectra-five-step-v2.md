<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.plan.brand-spectra-five-step-v2
version: 1
status: active
created_on: "2026-11-04"
updated_on: "2026-11-04"
layer: 03.product
domain: packages.design-system
disciplines: [frontend, architecture]
kind: plan
purpose: Track five-position brand spectra, 625 described voices and stronger freely usable font pairings.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.implementation
  path: .agentic/03.product/design/workflows/implement-design-system.md
-->

# Five-position brand typography v2

User authorized two intermediate positions and neutral on each of four spectra,
associated described profiles and at least three appropriate freely usable font
pairings per profile. Continue in the recorded design worktree. Five discrete
positions yield 625 combinations, not continuous font interpolation.

## Milestones

- [x] S1: Govern source ownership, compatibility, diagnostics and scaling.
- [x] S2: Source and inspect pinned OFL font assets and original notices.
- [x] S3: Expand authored recipe tables into 625 validated described profiles.
- [x] S4: Factor generated typography CSS without weakening closed selections.
- [x] S5: Five-position controls, searchable profiles and visible creative intent.
- [x] S6: Unit/types, all-profile browser proof, production assets and guides.
- [x] S7: Frozen impact-selected final verification and handoff.
- [ ] S8: User visual acceptance.

## Decisions and consumers

Source recipe tables share deliberate heading/body choices, axis intent and
bounded metrics. Generated profiles remain individually inspectable. Keep the
sixteen original extreme IDs and existing selections as legacy alternatives;
their recommended defaults change deliberately to stronger voices. Registered
unprofiled designs, layout, native typography APIs and selection object shape
stay unchanged. Neutral is explicit. Original-design restoration remains.

Avoid thousands of duplicated full token maps in CSS/docs or 625 handwritten
source files. Build-time factoring retains complete typography resets and
closed generated choices. The provider sets generated scope selectors, never
resolves raw source JSON. Record the tradeoff in an owning product ADR.

Source consumers: registry/legacy records + new recipe data -> validators ->
expansion -> generated summaries, closed public selection types, CSS and docs.
Runtime consumers: provider -> unchanged native components; preview sliders,
profile search/description/pairing explanation and actual font-loading observer.
Verification consumers: existing package/preview/browser identities, declared
font package closure, actual production dist, README examples and safe receipts.

## Predicate inventory before executable edits

| Alternatives | Owner and consumer | Planned proof |
| --- | --- | --- |
| Explicit v2 source registry versus old/unknown/extra shape, unsafe recipe path, missing/duplicate legacy IDs | brand schema -> builder | Exact-shape, missing/read/parse, version/path/canary tests |
| Five exact positions per axis versus out-of-range/fractional/duplicate/missing; 625 unique versus holes/collisions | recipe schema/expansion -> generated profiles/controls | Complete cartesian coverage and malformed source fixtures |
| Complete authored heading/body cells and font intent versus missing/duplicate cells, unknown fonts, incompatible requested weight/italic | recipe/profile validator -> resolver | Three distinct recommended bundled pairs per profile; capability counterexamples |
| Bounded description/rationale versus empty/wrong type/unsafe text | source schema -> visible preview | Source tests plus actual profile/pairing descriptions |
| Legacy selection retained versus changed recommended defaults; neutral versus original design | expansion/provider -> existing callers | Type/runtime/selection tests; no silent unprofiled design changes |
| Exact pinned OFL metadata/CSS/WOFF2/notice versus absent/mismatched/malformed | existing font asset builder -> generated CSS/licenses | Existing negative fixtures, all new installed bytes/notices, no output on failure |
| Factored CSS equals direct resolution versus missing field or scope leakage | generator -> actual provider/CSS | All permitted resolved combinations, budget/reset fixtures and browser computed roles/nesting |
| Valid discrete slider/search selection versus unmatched search, keyboard transitions, dependent reset | preview -> generated selection/provider | Five keyboard stops on every axis, bidirectional sync, 625 defaults, three recommendations, empty search |
| Active normal/italic loaded versus pending/rejected/empty/obsolete/unsupported | existing loading observer -> status | Extend existing real browser tests for enlarged catalogue and intermediate emotion |

Retain fixed closed errors and logical locations, never native exception values
or rejected source strings. Reuse existing guards, source reader, capability
checker, generator and registered checks. The chat-scoped diagnostic-adoption
exception remains explicit; no unavailable Core/ledger adoption claim.

## Proof and limits

All profiles need meaningful intent and at least three bundled recommendations;
pairing explanations identify display versus reading duties. Font choices are
curated proposals, not an accessibility certification or a scientific brand
classifier. Latin-only face coverage, swap/fallback and notice delivery remain.
No font/CDN fetch at runtime or during generation, no custom variation axes,
new colour system, tenant persistence, deployment or Git publication.

## Development evidence and source review

- Seventeen additional @fontsource-variable families pinned at 5.3.0 (Source
  Sans 3 retains its earlier 5.3.1). Total 23 bundled families, 32 Latin faces,
  33 fallback-stack profiles, 625 voices and 4,706 permitted selections. Each
  voice has three distinct two-family recommendations. Original extreme IDs,
  all former selections and unprofiled registered designs remain supported.
- Reviewed installed package metadata, weight/style ranges, original OFL notices,
  face CSS and binary hashes. New installs report zero audit vulnerabilities.
  Preserved reserved-name notices, including Dancing Script, and the prior
  Source Sans upstream attribution. This is not legal certification.
- /tmp/brand-five-font-install.log and /tmp/brand-five-script-font-install.log
  retain dependency evidence. Official Fontsource variable-font documentation,
  OFL use guidance and upstream Bricolage/Unbounded descriptions informed the
  research; visual/personality assignments remain authored judgments.
- /tmp/brand-five-generation.log rejected compound pairing IDs over the old
  48-character font bound. Reused the existing identifier checker with an
  explicit 102-character compound bound; individual IDs retain 48. The JS
  orchestration attempt using unavailable structuredClone made no edits.
- Generation -3 caught interface string quoting before output writes; -5 caught
  an explicit four-key spectra type lost through Object.fromEntries. Corrected
  quoting and emitted the explicit keys, not an unknown cast or wider selection.
- Initial flat browser metadata yielded a 1.35 MB chunk warning. Factored shared
  explanation, pairing and metric records; current preview JS is about 406 KB,
  CSS about 144 KB. No warning threshold was raised. Brand CSS and generated
  metadata have enforced budgets; docs v5 stores rules once, not full tuple maps.
- /tmp/brand-five-package-development.log: 43 unit/component PASS; old nine-asset
  boundary expectation failed. Corrected to 32 exact unique asset references.
  Development -2 through -5: 43 unit/component + five boundary PASS, strict
  types/freshness/public build. Every permitted tuple equals direct resolution.
- /tmp/brand-five-browser-development.log omitted the recorded isolated browser
  library path. Stopped only its owned Playwright process, reconciled exit and
  retried with the existing process-local libraries. No system installation.
- Browser -2 retained real 25-profile batch timeouts while package/browser proof
  contended. Split all coverage into five-profile, seven-font and four-corner
  groups without dropping assertions or raising limits. Batch proof: four cases
  PASS in 12.8 seconds. Browser -3 progressed through passing batches and was
  intentionally stopped before the script-inclusive final source update; it is
  not final proof. Final browser suite has 317 cases pending selected execution.
- /tmp/brand-five-font-audit.png renders the initial 21 actual loaded families.
  Visual comparison led to two explicit heading-only handwriting/script options.
  Emotional heading cells choose zero tracking where scripts are companions.
  A source review found 146 same-family recommendations; an explicit six-order
  reading preference now prevents those, and all three authored reading fonts
  remain represented. Complete table/order/capability rejection is tested.
- Source/consumer review: registry -> retained records and validated recipe
  tables -> explicit profile expansion -> factored rules/closed types -> public
  provider -> unchanged native components. All catalogue font dependencies and
  actual preview dist remain declared consumed inputs in existing check IDs.
- Metadata development check correctly rejected an incomplete supersession
  header. Restored its previous valid active state, reviewed the owning helper's
  current-date transition plan, then applied the v2 replacement through that
  helper. Reports: /tmp/brand-five-supersession-plan.json and -apply.json.
- README skill supplied source-backed ownership/API/input/output walkthroughs,
  examples, compatibility and bounded update guidance. ADR 0033 records the
  scaling tradeoff. No dormant RAG maintenance, Core/ledger adoption claim,
  colour system, preference persistence, Git publication or deployment.

## Final evidence

- /tmp/brand-five-preparation.log PASS for the full task, including root package
  commands/lockfile, check catalogue, actual consumer dist and product ADR.
  /tmp/brand-five-selection-plan.json: integration plan, zero findings; no
  automatic dormant RAG work or provider execution selected as local effects.
- /tmp/brand-five-final-verification.json: PASS, zero findings; 42 local check
  instances passed, 13 executed and 29 unchanged trusted passes reused. Seventeen
  container/deployment/live-acceptance checks remained deferred. Elapsed
  1687.032453 seconds; execution 1596.375001 seconds. Final input-identity sweep
  passed. No failed/interrupted development log accepted as a receipt.
- Final design checks: 43 unit/component + five boundary tests; strict package,
  tooling and public type fixtures; all ten generated outputs fresh; public
  build; strict actual preview/Vite production build; 317 Chromium tests PASS
  (14.8m). All 625 voices and 1,875 recommendations, old extreme selections/scales,
  all 23 loaded families, five-stop keyboard/search/description behavior, real
  loading/failure/race/API gaps, complete nested reset, both narrow RTL/enlarged
  designs, native lists and actual production font/notice URLs covered.
  All 4,706 permitted tuple maps equal direct resolution. Asset proof retains
  all 32 pinned Latin files and notices; browser responses match approved hashes.
- Final package counterexamples reject non-recommended defaults and malformed,
  duplicate, fractional, out-of-range or wrong-type reading orders. No broad
  type/guard weakening, timeout increase, changed visual baseline acceptance or
  consumed-input exclusion. Browser uses only the recorded isolated libraries.
- Repository selector regression 80 tests PASS. Broader local declarations,
  composition/dependency and source/fixture obligations passed or reused only
  after their current identity matched. This is not container, CI or live proof.
- Full metadata PASS for 1,462 artifacts; 135 relative links across 23 design/ADR
  Markdown files resolve; whitespace PASS. Actual compiled-public README example
  renders; documented Cormorant Garamond/Nunito families, title weight/size and
  1.75 body leading asserted. Source/reader review and guide ownership completed.
- /tmp/brand-five-font-audit-23.png: all 23 actual normal faces loaded and visually
  inspected, including handwriting/script. Actual Technical Vanguard and Grand
  Storyteller catalogue screenshots from the passing suite inspected; review
  captures remain candidates, not human acceptance. Source metrics keep script
  companions at zero tracking and sustain reading text in separate families.
- Final handoff changes only tracker/session prose. No runtime implementation,
  generated output, dependency or check definition changed after passing proof;
  the report precedes these handoff text updates. No commit, merge, push,
  deployment, tenant persistence or changes to the unrelated observability task.

S1-S7 complete; S8 (user visual acceptance) remains open.
