<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.plan.marketing-typography-v1
version: 1
status: active
created_on: "2026-11-04"
updated_on: "2026-11-04"
layer: 03.product
domain: packages.design-system
disciplines: [frontend, architecture]
kind: plan
purpose: Track eighty bundled families and coordinated brand and banner typography.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.implementation
  path: .agentic/03.product/design/workflows/implement-design-system.md
-->

# Marketing typography v1

## Authority and boundaries

The user approved implementation with a target of exactly 80 bundled families:
retain the 23 existing families and add 57 reviewed, exact-version OFL families.
Continue in the recorded design worktree. No commit, deployment, font-binary
modification, runtime CDN loading or persistent user preferences are authorized.
The chat-scoped diagnostic adoption exception remains recorded in the session log;
bounded safe errors and behavior/consumer proof remain required.

## Contract and consumer inventory

- Foundation: reviewed font stacks and catalogue; both variable and static
  normal/italic faces, exact weight membership, original notices and hashes.
- Shared semantic typography: add complete brand and banner roles; migrate the
  unpublished typography subset to v3, catalogue to v3 and preset/recipe/profile
  envelopes explicitly. Existing fourteen roles and unprofiled design values
  remain unchanged. Historical sixteen source records remain v1.
- Recommendations: three coordinated brand/banner/heading/body sets per profile.
  Keep profile/pairing/preset selections and existing pairing IDs. Retained legacy
  pairs use their original heading face for marketing roles rather than introducing
  unrelated web-font requests. Marketing roles never replace sustained reading.
- Generation: existing ten outputs, factored scoped CSS and compact public
  metadata. Keep existing CSS/metadata budgets; no per-tuple full-map copies.
- React: brand is a Text variant; banner is a Heading variant with independent
  native heading level. Do not introduce a logo generator or heading-rank shortcut.
- Preview: actual coordinated marketing specimens, settings and loading state for
  all used faces; searchable/lazy catalogue for eighty families. Existing layout,
  five-stop sliders, neutral reference and original reset remain supported.
- Checks: extend existing package, preview and Chromium checks and their declared
  dependency identities. Source examples and human visual approval remain distinct.

## Diagnostic predicate inventory

| Boundary / owner | Conditions and known effect | Consumers / planned proof |
| --- | --- | --- |
| font-catalogue.schema.ts | absent/unknown format, wrong type, unsafe package/file, duplicate weight/style or unsupported face reject with fixed catalogue errors | builder and generator; static/variable negative and capability tests |
| buildFontAssets.ts | missing dependency/read/parse; identity/hash/licence/declaration/WOFF2 mismatch reject before outputs; static faces require real requested weight, variable faces a bounded supplied range | generated CSS/assets/notices; tampering and failure-before-write tests |
| typography and recipe schemas | missing/unknown roles/versions/cells, unknown fonts or unsupported marketing weight reject safely | direct resolver, compiler and generator; complete role/source rejection tests |
| compiler/provider | factored selections must equal direct resolution; unsupported closed tuples and spoofed scopes reject/reset | public React/CSS consumers; all tuple equivalence, type and nested browser tests |
| preview FontFaceSet | loading, loaded, empty, rejected, unavailable API, obsolete observation remain distinct; no raw browser error messages | live status; delayed/static failure/race tests and same-origin face hashes |

Only logical owned locations and fixed error codes are public. Rejected data,
raw filesystem paths and exceptions are excluded from diagnostics. No HTTP,
database, secrets, tenant configuration or provider boundary is introduced.

## Work tracking

### Preview follow-up — sticky controls and role-local experiments

User requested page-first typography inspection: sticky/minimizable header,
navigation beneath it, no profile search, closed profile/font/layout disclosures,
computed family/size labels and a Switch action beside each style. This is
preview-only composition of existing public providers, not a new token override
contract. Approved recommended pairings from the current profile supply each
isolated specimen; original mode explores neutral alternatives. Code and eyebrow
remain disabled when their shared recipe has no alternate family. Profile,
pairing, scale or design changes clear experiments; refresh never saves them.

Diagnostic inventory: unrecognised/missing alternatives leave the specimen
unchanged; provider tuple validation remains authoritative. Computed DOM labels
report requested primary family and actual CSS size, not installed-face proof.
Role-local FontFaceSet observations distinguish loading/ready/failed/unsupported
and ignore obsolete completions without raw errors. Header/disclosure state must
preserve keyboard access, settings and navigation at narrow/RTL/enlarged sizes.
No new runtime package API, resolver, schema, source font or generated output.

Follow-up user request removes the profile dropdown entirely, not just search.
Sliders become the primary selector; retain a compact current-profile readout,
Start at neutral and Restore original actions. Browser consumers must drive the
same four native sliders rather than a removed selector. Selected-font network
proof must account exactly for the approved intermediate profiles genuinely
visited through those controls, while retaining no-eager-download and actual
face/hash assertions. The first frozen verification was deliberately interrupted
with Ctrl+C (exit 130) to incorporate this request; no pass is claimed from it.
The first dropdown-free focused run passed 15 cases and found two exact network
closure failures: 11 supplied faces versus 10 expected. Trace review identified
an unused Source Sans 3 italic request from mounted-but-closed comparison
samples. Made that inspector genuinely lazy on disclosure, rather than loosening
the expected request/hash set. The actual four-slider path remains the network
proof's source of expected approved profiles.
The next full run hit existing 30-second case boundaries during concurrent
compilation in the separate worktree. Observed 3,710MB RAM and 1,023/1,024MB
swap used; the independent compiler used roughly 200% CPU while both browser
workers were active. Interrupt and retain that attempt; use one browser worker
to bound this suite's memory/concurrency instead of increasing timeouts or
removing coverage. The actual 625-profile/80-family proof is still required.

- [x] P1: sticky controls/navigation and closed disclosures; remove profile search.
- [x] P2: bounded role-local switches, computed labels and local loading state.
- [x] P3: focused and frozen browser/consumer checks, guide and visual candidates.
- [ ] P4: user acceptance of the revised preview.

Current preview result: /tmp/typography-ux-final-verification-4.json PASS,
zero findings. Both registered local checks executed and passed; no pass was
reused and no check deferred. Elapsed 1,656.392403s, execution 1,628.674355s.
All 353 Chromium cases passed in 25.4m, including the corrected repeated-render
screenshot fixture. Final input/runtime identity validation passed. Public and
actual production-preview builds, ten-output freshness and strict types passed.
All 1,464 metadata artifacts, six relative links and whitespace across the
21 scoped inputs passed. Normal two-worker configuration and existing timeouts
are retained; earlier interrupted/failed attempts below remain historical.

Reviewed actual desktop/320px expanded and minimized candidates, a keyboard-
selected Grand Storyteller and isolated Gravitas One banner: no page errors,
no profile dropdown, correct 48px narrow computed size, ready face and zero
horizontal overflow. Live preview remains http://127.0.0.1:5174/typography.
Only this tracker/session handoff prose changes after the passing runtime
report. P1-P3 complete; P4 human review remains open. No Git publication or
deployment, shared package API, generated design, asset or dependency change.

Full single-worker attempt /tmp/typography-ux-final-verification-3.json completed:
352 browser cases passed, one screenshot fixture timed out because it still
selected Design system inside the now-closed Layout settings. All 625 profile,
eighty-family, loading/failure, new UI and native/geometry cases passed; preview
build passed. Retained the failed fixture archive at
/tmp/typography-ux-screenshot-fixture-failure.tgz. Correct that consumer to use
the same explicit settings-opening helper, with its screenshot equality
assertions unchanged. Separate compilation has since finished (1,663MB memory
available, no active compiler); restore the existing two-worker configuration,
probe the corrected screenshot and first profile cases, then rerun frozen
registered proof. The earlier single-worker/resource evidence remains history.

Development evidence: public API/generator/source font inputs remain unchanged.
Existing typography tests passed in /tmp/typography-ux-focused-1.log; three new
fixture failures were corrected (wrong inline-code target and unavailable scale).
That run passed 16 cases and failed three. /tmp/typography-ux-focused-2.log passed
36 cases, including all eighty families, real production assets, failures and
six new UI cases. A subsequent broader run found a shadowed test DOM variable,
a keyboard case exceeding its 30-second boundary, and the computed inspector
reading an incidental caption instead of the canonical switched caption. Fixed
the query owners; split keyboard proof by axis and role proof by style without
removing assertions or raising timeouts. Original logs remain development
evidence, not final frozen receipts. The updated preview README documents the
bounded alternatives, original-mode neutral metrics and disabled shared roles.

- [x] M1: source research, contract addendum and exact source inventory.
- [x] M2: install/pin 57 additions; static-face validation and eighty-family notices.
- [x] M3: complete roles, coordinated recipes, factored generation and public API.
- [x] M4: preview marketing content, readable settings and catalogue inspection.
- [x] M5: negative, type, deterministic, all-selection and actual browser proof.
- [x] M6: source/consumer review, README examples, frozen selected local verification.
- [ ] M7: user visual acceptance; candidates are not approved baselines.

## Evidence

- Source acquisition: npm registry exact pins and installed Fontsource metadata,
  CSS, OFL notices and asset hashes reviewed. Five initial Apache-licensed
  candidates were replaced with OFL alternatives before installation. All 57
  additions use 5.3.0; the retained Source Sans 3 remains 5.3.1. Installation
  added 57 packages and reported zero audit vulnerabilities.
- Exactly 80 bundled families (24 variable/56 static), 92 Latin faces and 90
  fallback stacks. Each family occurs in at least one recommended four-role set.
  New marketing cell tables are explicitly authored, not inferred from font tags.
- Initial generation rejected static CSS matching because of an over-escaped
  extension regex. Corrected its exact source comparison; repeated generation
  passed. Strict tooling then found an unknown-property narrowing issue; captured
  the validated metadata weights locally and package verification passed.
- Development package proof: 46 unit/component tests and five package-boundary
  tests passed, including all 4,706 tuples against direct 136-variable resolution,
  tampered static faces, all source families and unchanged original role values.
- Initial production bundle warned at 554.78 KB. Generated a compact public
  bundledFontFamilies summary and lazy-loaded the typography route: main bundle
  471.09 KB, route 36.36 KB, no chunk warning. Did not raise existing budgets.
- Focused Chromium development run: 19 passed, one failed solely on an obsolete
  production assertion expecting three rather than five used faces. All eighty
  families loaded through real approved selections; static failure, nested reset,
  complete marketing role probes, searchable inspector and keyboard tests passed.
  Corrected the production count to derive from the selected four-role set.
  Logs: /tmp/font80-install.log, /tmp/font80-generation-development*.log,
  /tmp/font80-package-development*.log, /tmp/font80-preview-development*.log and
  /tmp/font80-browser-development.log. These are development evidence, not frozen
  final verification receipts. Broader delivery/container/live stages remain
  separate from local acceptance.

## Final verification and handoff

- /tmp/font80-final-verification.json: PASS, zero findings, 41 local instances
  passed (12 executed, 29 reused only after matching identities). Seventeen later
  container/deployment/live checks deferred. Elapsed 1796.340764s, execution
  1693.44589s. Final input/runtime identity sweep passed.
- Final package: 46 unit/component tests plus five boundary tests; strict public,
  tooling and negative type fixtures; all ten generated outputs current.
- Final Chromium: 328 passed in 15.6m, including all 625 defaults and 1,875
  recommendations, all four role family/weight/tag probes, preserved ordinary
  headings/reading, all eighty bundled families, narrow RTL/enlarged cases,
  loading/failed/obsolete/empty/unsupported/wrong-weight outcomes and actual
  production notice/font URLs with matching hashes. No timeout was raised.
- Source/consumer review: all original 120 semantic entries and 33 stacks compare
  unchanged. Public README example renders real brand p and banner h1 with its
  documented four families/weights. Compact summaries exactly project full asset
  metadata. Eighty unique family names and 92 unique face hashes checked.
- Additional live browser proof loaded all 92 faces from localhost, including
  Courier Prime italic and Kalam's second weight, with 92 matching same-origin
  responses. All eighty original licence notices share the reviewed OFL 1.1
  body; individual copyright/RFN lines and complete notices remain preserved.
  Twelve disposable negative preset probes and typography-v2 migration rejection
  passed without changing source inputs.
- Final Vite output: main JS 471.09KB (94.04KB gzip), typography route 36.46KB
  (9.56KB gzip), CSS 189.44KB (14.64KB gzip), notices 374.07KB (10.36KB gzip).
  No chunk warning; existing generated CSS/profile-metadata budgets retained.
- Full metadata PASS 1,464 artifacts. All 149 relative links across 22 design
  Markdown files resolve; whitespace PASS. Reviewed all eighty actual normal
  faces in four disposable contact sheets and four actual profile specimens.
  Screenshots are candidates, not approved golden baselines.
- Live preview: http://127.0.0.1:5174/typography. The existing local server is
  retained; refresh restores original configuration. M1-M6 complete, M7 open.
  Only tracker/session handoff prose changes after the passing runtime report.
  No runtime, generated, dependency or check definition change follows that proof.
  No Git publication or deployment.
