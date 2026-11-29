<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.plan.brand-art-direction-v1
version: 2
status: active
created_on: "2026-11-04"
updated_on: "2026-11-29"
layer: 03.product
domain: packages.design-system
disciplines: [frontend, architecture]
kind: plan
purpose: Track shared art-direction revisions, nine-axis role constraints, nineteen reference directions and their review consumer.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.implementation
  path: .agentic/03.product/design/workflows/implement-design-system.md
-->
# Shared brand art direction — step 1

The nine-axis migration and collection backfill are complete; its inventory and
evidence appear at the end of this tracker. Revision 3 is the current brief.
A/B/C sections retain earlier implementation and review history, including the
six-axis revision 2. Authored treatments and fit scores are design recommendations,
not measured audience responses or implied user approval.

## Authority and scope

User requested step 1: define the shared brand brief, all five positions on four
spectra, explicit context/invariants, nine proposed reference directions,
machine-readable validation and review material. Continue in the recorded design
worktree. No font reassignment, candidate scoring, recommender, additional fonts,
colour/motion runtime, persistence, commit or deployment. Existing mappings remain
provisional; user review is not implied by technical verification.

The [art-direction standard](../../standards/brand-art-direction.v1.md) owns the
new contract. The existing chat diagnostic-adoption exception remains applicable
to this local design work; no diagnostic compliance is claimed.

## Connected implementation and diagnostic inventory

| Owner | Predicate / effect | Consumer and proof |
| --- | --- | --- |
| art-direction schema | wrong shape/version/status, missing/extra axis/position, unsafe prose, absent/duplicate/mixed anchor rejects with fixed errors | generator; positive/negative and canary-safe tests |
| generator | missing/invalid source; specimen ID or coordinates mismatch; validation before output writes | one generated metadata module, existing ten outputs unchanged; freshness/failure-before-write tests |
| public metadata | proposed state, default assumptions, role guidance and future-domain limits remain explicit | preview reads public export only; type and package-boundary checks |
| review page | nine choices, neutral comparison, unchanged existing samples and no approval/persistence effect | keyboard, scope isolation, narrow/enlarged/RTL and route browser proof |
| standard and docs | creative proposals never presented as validated targets or implemented future subsets | source/link/header/process review and user acceptance |

## Work tracking

- [x] A1: standard, axis definitions, default context and invariants.
- [x] A2: nine proposed briefs, cross-domain guidance and review questions.
- [x] A3: strict schemas, safe validation and deterministic additive generation.
- [x] A4: public metadata and inspectable review page; current-mapping samples labelled.
- [x] A5: focused and registered verification; source-backed guides/session handoff.
- [ ] A6: user review of definitions and visible references.

A1-A5 are implementation tasks; A6 remains open until explicit user decisions.
Review each axis with the others neutral. Record keep/change/reject decisions
and reasons here; no automated score constitutes approval.

## Decisions and assumptions

- Draft default context: general English-language SaaS audience and software
  category, both interface and marketing. This is an explicit assumption, not
  user-supplied research. No culture-independent meaning is claimed.
- Reuse the current nine matching generated typography defaults for visible
  diagnostic samples, not as newly approved references. Explain expected cues
  and failure questions separately from existing font rationale.
- Cross-domain guidance is proposed prose only. No palette, radius, duration
  or new layout values are resolved.
- Canonical axis IDs stay compatible with all existing profile IDs/tuples.
- Recommender and font reclassification are subsequent steps, not hidden work.

## Review decisions

2026-11-05: initial user review does not accept the samples as visual extremes.
Apart from maximalist, the user can barely distinguish the directions. This is
not approval of maximalist, the definitions or any future subset. A6 remains open.

Inspection confirms concrete mapping overlap: rational has exactly neutral's
four families, heading weight/tracking, body leading and balanced scale;
minimalist reuses all four families with weight/scale changes; emotional keeps
neutral's brand/banner families. Most directions retain the balanced scale.
Keep this evidence separate from technical correctness. Do not redefine the
spectra to justify these mappings or silently promote samples to target status.

Recommended next slice, not implemented or separately authorized here: calibrate
eight distinct extreme typography treatments against neutral, using role-sensitive
family, weight, proportions, spacing and hierarchy; review these before using
accepted references to inform broader profile recommendations. No new mapping
or candidate scoring has been introduced by this handoff.

## Manual review checklist

Open the live preview's `/art-direction` route. The checked server is currently
http://127.0.0.1:5174/art-direction; it is only available while that process runs.
If it stops, run `npm run design:dev` from the recorded design worktree and use
the port it actually prints. Stop that terminal's server with Ctrl+C.

1. Expand assumed context and requirements. Confirm the audience, language,
   interface/marketing scope and non-negotiable functional limits are appropriate.
2. Expand all five positions. Review each definition independently of its sample:
   are the extremes strong enough, leaning positions intermediate, and neutral
   intentionally non-dominant rather than absent? Note overlap between axes.
3. Review neutral, then traditional/disruptive, rational/emotional,
   minimalist/maximalist and authoritative/accessible. Other axes stay neutral.
   Read each brief and its encourage/avoid guidance before viewing the sample.
4. Wait for font status ready. Compare the identical brand/banner/heading/body
   copy with neutral. Record definition keep/change/reject separately from
   sample distinct/too subtle/wrong direction, naming the visible cues and roles.
   The user's initial too-similar finding is already recorded; no repeat required.
5. Expand role placement and future-subset guidance. Judge its consistency with
   the brief; colour/shape/layout/motion are prose proposals, not rendered values.
6. For interaction checks, use Tab and Enter/Space on direction buttons and
   disclosures; narrow the window and try 200% browser zoom. Check readable
   wrapping, visible focus and reachable controls. Reload should restore neutral;
   Layout and Typography navigation should still work. These checks are not
   an accessibility certification.

Feedback format: reference / definition decision / sample result / specific cue
or role / desired correction. Share feedback in the conversation; selecting a
board does not save approval. Nine anchors do not validate all 625 combinations.

## Verification evidence

Focused schema proof: 5 passed. Strict package types and production preview build
passed. First browser attempt was a launch-only failure (missing libnspr4 in this
shell's default search path), archived at /tmp/art-direction-browser-launch-failure.tgz.
Reused the chat's existing isolated browser libraries via process-local
LD_LIBRARY_PATH; 12 focused Chromium cases then passed in 15.3s, with normal
workers/timeouts retained. Desktop and narrow RTL/enlarged candidates inspected.
Original ten generated-output SHA-256 values remain unchanged; the new metadata
is 26,975 bytes. Final registered verification remains pending.
The freeze build then caught TypeScript losing correlation when projecting an
approved generated tuple into its exact three provider fields. Used the existing
catalog-derived projection pattern; provider runtime validation remains intact.
Retain /tmp/art-direction-final-preview-build.log as the failed-build evidence
until the succeeding build is recorded separately.
The succeeding build passed (/tmp/art-direction-final-preview-build-2.log).
Whole-package development proof found two existing exact-ten-output expectations
(49/51 unit cases passed). Updated those counts/titles for the deliberately added
eleventh metadata output and added an exact filename-set assertion. No asset,
capability, token, deterministic-equivalence or failure-before-write assertion
was removed. Retain /tmp/art-direction-package-development.log as failed evidence.
The first registered run was interrupted (130), not passed, after Technical
Vanguard and Bold Explainer legacy-matrix cases exhausted their 30-second budget.
Traces show deadline exhaustion late in multi-pair/scale loops, not a reported
font-value mismatch. Observed 270MB available RAM and full 1GB swap. Archive:
/tmp/art-direction-matrix-timeout-failures.tgz. Split the existing corner matrix
into one case per pairing, retaining every scale/tuple and every assertion.
Workers remain two; timeouts and functional expectations are unchanged. This is
test-case budgeting, not font remapping or a claim of perceptual correctness.
Parity inventory: 16 extreme profiles, 110 pairing cases, exactly 302 allowed
pairing/scale tuples before and after the split. The first focused retry stopped
at the strict-port guard because the interrupted run left its Vite listener.
Verified PID 11437's exact cwd/command as this task's 5178 test server, stopped
only that owned listener and reran. The user's 5174 preview was left running;
no reuseExistingServer setting or unknown process was changed.
Focused parity proof then passed: all 110 cases / 302 tuples in 3.1m.
The second registered run also hit 30-second deadlines in both wide and narrow
neutral/leans-emotional/minimalist batches. Preserved
/tmp/art-direction-batch-timeout-failures.tgz and interrupted (130), no pass.
Observed 323MB available RAM/full swap. Configure one local worker and retain
two when CI is set; CI is already a declared runtime input. Keep every matrix
case, scale, assertion and timeout. No production app/token change. This bounded
local execution policy replaces the earlier two-worker local attempts; no CI run
or CI resource sufficiency is claimed.
One-worker focused run passed all 21 selected cases in 59.6s: twelve new review
cases, both previously timed-out batches and seven Reference Authority pairings.
The failing wide/narrow batches now took 6.6s/4.7s. Evidence:
/tmp/art-direction-serial-focused.log. This supports the resource diagnosis,
not a claim that full verification or creative review has passed.
Completed one-worker report /tmp/art-direction-final-verification-3.json is GAP:
package and production preview checks passed; browser 458 passed / 1 failed in
32.9m. The only failure is design-one corner-group-1 font stress exhausting its
30-second budget (including teardown), not a reported font/overflow mismatch.
Archive /tmp/art-direction-font-stress-timeout.tgz. Split its four-profile
groups into one profile/design per case, retaining all 156 web pairings in both
designs and the root-enlargement assertion. There are now 32 stress cases instead
of eight; final root enlargement is exercised per profile rather than only the
last profile of each group. No timeout, font request or overflow assertion changed.
All 32 per-profile stress cases / 156 web pairings passed in 1.7m:
/tmp/art-direction-font-stress-focused.log. Package proof in the completed
registered report includes 51 unit/component cases and five boundary cases,
strict types and eleven-output freshness. Production preview also passed.
These individual passes do not clear the failed full browser gate; repeat the
registered final proof on the corrected input set. A5/A6 remain open.

### Final resumed verification — 2026-11-05

The WSL-interrupted fourth report remains empty and is not passing evidence.
Reconciled processes before restarting: no test/selector was still running;
the user's existing 5174 preview remained healthy and was not stopped. Rebuilt
the public package and production preview, then repeated governed preparation.

/tmp/art-direction-final-verification-5.json PASSED with zero findings. All three
selected checks executed, none reused or deferred; final input/runtime identities
were consistent. Elapsed 1967.166517s; execution 1940.984405s. Browser: 483 passed
in 29.5m. Package: strict build/types, eleven-output freshness, 51 unit/component
tests and five boundary tests passed with no skips. Production preview passed.
Retained the local one-worker/two-CI-worker policy and unchanged timeouts/coverage.
This is local Chromium proof, not CI, deployment, creative approval or perceptual
validation of the 625 profiles.

Live smoke /tmp/art-direction-live-smoke.log: HTTP 200 on 5174; neutral,
traditional, disruptive and accessible selections reached actual font-ready
state; narrow RTL/200%-root-text overflow zero; reload restored neutral; no page
errors. Earlier desktop/narrow candidate captures remain review evidence only.
All ten prior generated SHA-256 values remain unchanged, 93 local documentation
links resolve, and scoped whitespace checks passed. A5 is complete; A6 remains
open with the user's visual-fit objection explicitly recorded above.


## Approved six-axis foundation revision — 2026-11-05

User approved clearer definitions, historical/futuristic and serious/playful axes,
role-specific display/reading/interface constraints and thirteen proposed anchors.
This is a versioned unpublished v2 review contract, not 15,625 authored font
profiles or an automatic recommender. Preserve the old four-axis/625 typography
API and all ten existing font/layout outputs. New era/tone anchors explicitly
have no calibrated sample; never project them silently onto neutral typography.
The chat diagnostic-adoption exception continues; no diagnostic compliance claim.

Diagnostic/consumer inventory: schema validates six ordered axes, 30 exact
positions, three fixed role policies, required role-specific observable cues,
13 unique neutral/single-extreme references and explicit sample states. Unknown
versions, unsafe prose, absent constraints, forged/mismatched legacy mappings
fail with existing bounded art-direction codes before output writes. Generator
emits metadata only; preview consumes public generated exports, exposes all
briefs and uncalibrated states, and does not resolve new fonts or persist approval.

- [x] B1: versioned six-axis definitions and three role policies.
- [x] B2: thirteen actionable briefs and explicit sample/compatibility boundaries.
- [x] B3: strict validation, generated metadata and rejection/type coverage.
- [x] B4: public preview, browser proof and source-backed documentation.
- [x] B5: frozen registered verification and handoff.
- [x] B6: user reviewed the working definitions positively; old font fit was not approved. New treatment review is C6.

Revision-2 development evidence: generation updated only art-direction.ts;
strict package build/types passed. First focused unit report
/tmp/art-six-unit.log was 4/5: an unsafe-newline fixture accidentally contained
literal backslash-n, so rejection was correctly not triggered. Corrected that
fixture without broadening validation; rerun and browser proof are pending.
No new fonts, family assignments or six-axis resolver were introduced.

Focused correction proof: all five schema/generation tests passed
(/tmp/art-six-unit-2.log); actual preview build passed. First browser run was
16/17: a genuine 24px enlarged-RTL overflow from the inspector's long Approachable
heading, not a font mismatch. Retained /tmp/art-six-browser-focused.log and
/tmp/art-six-browser-overflow.tgz. Inspected live element/text scroll bounds;
added scoped wrapping to inspector headings/disclosures, no clipping or relaxed
assertion. Extended the same test to open all context/definition/policy disclosures
at 320px RTL/200%-root-text. All 17 cases then passed in 36.5s
(/tmp/art-six-browser-focused-2.log). Nine real comparisons and all four explicit
uncalibrated states, role-specific instructions and keyboard/reset are covered.
All ten earlier generated hashes remain unchanged; review metadata is 61,935 bytes.
B5 registered verification remains pending; B6 creative acceptance remains open.

For current manual review, use the preview guide's Art-direction review section:
read all six axes and three role policies before judging the thirteen briefs.
The four era/tone extremes intentionally have no selected font specimen. Evaluate
the written expectations there, not the neutral baseline as if it were a result.
The earlier visual-fit objection to the nine comparisons is still unresolved.

Final wording/consumer freeze: sharpened the historical/futuristic/playful display
requirements and gave uncalibrated anchors questions about requirements rather
than nonexistent samples. Repeated overview text is collapsed; role instructions
remain prominent. Regenerated metadata is 62,899 bytes. Final focused browser
rerun passed all 17 in 37.1s (/tmp/art-six-browser-final-focused.log); public
package and production preview rebuilt successfully first. The documented public
example executed as proposed / uncalibrated / [display, reading, interface].
Live smoke confirmed six axes, thirty positions, thirteen anchors and no fake
selected Playful sample (/tmp/art-six-live-smoke.log); inspected its actual brief
capture for readability. All 77 scoped local links and whitespace passed.
Registered final verification now runs with frozen runtime/source/test inputs;
B5 and B6 remain open until their separate technical and human outcomes.


### Revision-2 final registered proof — 2026-11-05

/tmp/art-six-final-verification.json PASSED with zero findings. All three
selected checks executed; none reused or deferred. Final input/runtime identity
sweep passed. Elapsed 2338.637363s; execution 2306.964138s. Chromium 488 passed
in 33.6m, including all seventeen revised review cases and the unchanged broad
four-axis profile matrix. Package strict build/types, eleven-output freshness,
51 unit/component tests and five boundary tests passed; production preview built.
No assertions, coverage or timeouts were weakened; local one-worker/CI two-worker
policy was not changed by this revision. This is local proof, not a CI run,
deployment, creative approval or validation of 15,625 combinations.

Only tracker/session handoff prose changes after this runtime proof. All source,
tests, generated outputs, dependencies and preview artifacts remain frozen.
The ten preceding generated artifacts retain their original SHA-256 values;
only the 62,899-byte art-direction metadata differs. Public example, live
six-axis/13-anchor state, actual brief readability and 77 scoped links were checked.
B1-B5 are complete. B6 remains open: review the stronger definitions/role limits;
then authorize and calibrate actual font treatments separately. Old comparisons
remain visually unaccepted and the four new era/tone anchors remain explicitly
uncalibrated. No font recommendations or future visual subsets were installed.


## Typography calibration slice — approved 2026-11-05

User reviewed the six-axis explanations as sounding pretty good; use them as
working definitions, not approval of old fonts. User explicitly authorized
planning and implementing neutral plus twelve proposed extreme typography
treatments with expressive brand/banner and restrained reading/interface text.
Keep the existing 625-profile engine, briefs, assets/licences and old generated
values unchanged. No general six-axis recommender, persistence or Git operation.
The chat-scoped diagnostic-adoption exception continues; no compliance claim.

Implementation: calibration source/schema/compiler, three generated outputs
(small selection IDs, descriptive metadata and fully scoped CSS), additive typed DesignProvider calibration prop,
candidate-first preview with legacy mode, real role samples and rationales.
Exactly thirteen IDs match the brief anchors. No raw CSS/font URL/style escape.
The artDirection sample field retains its meaning only in legacy comparison
mode; proposed calibrations are a separate explicit selection, not approval.

Diagnostic/consumer inventory: malformed/unknown/duplicate/missing records,
wrong brief revision/status, unsupported bundled weight/style, decorative reading
or interface fonts, unsafe prose and absent source fail before writes with
bounded calibration codes. Existing resolver validates all token bounds and
face capabilities. Provider rejects unknown IDs and simultaneous legacy tuple
selection with a closed error. Test actual loaded requests/computed metrics,
reset/isolation, keyboard/legacy mode, loading failure and narrow RTL/enlarged
containment; human fit remains a separate judgement.

- [x] C1: governed contract, thirteen treatments and role rationales.
- [x] C2: strict validation and deterministic resolver-based generation.
- [x] C3: additive public provider/export boundary and package/type tests.
- [x] C4: candidate-first preview and browser proof.
- [ ] C5: source-backed guides, frozen registered verification and handoff.
- [ ] C6: user review of actual treatments; no acceptance inferred.

Existing pinned catalogue supplies all faces, no installation or CDN. Google
Fonts author descriptions for Modak, Orbitron, UnifrakturCook and Syne informed
proposals, not scientific spectrum scores. Installed pins own capabilities.

Development evidence: initial strict types caught an imprecise compiler role-map
type and invalid casts in unchecked-call tests (/tmp/cal-types.log). Corrected
those types, not validation. Unit source/compiler/provider/failure-before-write
cases all five passed (/tmp/cal-unit.log). Preview fixture createElement calls
then needed required children in Text props (/tmp/cal-preview-build.log);
corrected the test fixture. Both 36-case focused browser runs passed (1.2m/1.1m),
covering proposed and legacy modes, actual five-role requests/metrics, matching
same-origin static bytes, italic delivery, fallback/recovery, provider nesting
and narrow RTL/enlarged containment. Evidence /tmp/cal-browser-focused.log and
/tmp/cal-browser-focused-2.log. No timeout or assertion was relaxed.

Split the tiny selection-ID module from descriptive metadata to keep ordinary
app JavaScript at 472.13KB rather than 492.20KB; no budget increased. Three new
outputs make fourteen total, preceding eleven values unchanged. Inspected actual
loaded public-provider contact sheets for all thirteen treatments. Historical
reading was too slight in the first capture; keep blackletter display/Garamond
headings but use steadier Literata reading. Reading measure is capped at 65ch in
the preview only, not added as a design-system token.

Existing 5174 preview returned HTTP 500 for the shared stylesheet; retained
/tmp/cal-live-diagnosis.log and /tmp/cal-live-resource.log. Left that process
untouched and started the governed design:dev command on available 5173. Live
visual proof /tmp/cal-visual-review-3.log loaded all thirteen treatments without
page errors. Initial capture probes against the old server remain failed evidence,
not font passes. Current review URL: http://127.0.0.1:5173/art-direction.

Source-backed README scope covers the new files, five public metadata/ID exports,
provider selection/conflicts, actual data flow and limits. Planned final focused
and frozen registered proof remain separate from C6 human visual acceptance.

Final focused proof /tmp/cal-browser-freeze-focused.log: all 36 passed in 1.1m
with concrete display-role rationale verified too. Source/compiler/provider unit
cases passed five; strict package types and actual preview builds passed.
Final generated additions: 532-byte selection-ID module, 28,343-byte descriptive
metadata and 88,565-byte complete CSS. Existing eleven artifacts remain exactly
unchanged by SHA-256. Main JS 472.13KB; descriptive metadata stays in the lazy
art-direction route. No budgets raised. Scoped 87 local links/whitespace passed.
Final loaded contact captures were inspected after the historical reading change;
/tmp/cal-visual-review-final.log confirms thirteen loaded treatments and zero
page errors on the fresh 5173 preview. These are unapproved candidates only.

Freeze source, tests, generated files, dependencies and build outputs for full
registered verification. Only later tracker/session outcome prose may change.
C5 remains pending until that report passes; C6 remains human review.


First registered calibration run /tmp/cal-final-verification.json did not pass:
all 507 browser cases passed in 39.9m, all 56 unit/component cases passed and the
production preview built, but one boundary case still expected eight stylesheet
files. The new public calibration CSS deliberately makes nine. Replace that stale
count with the exact nine-file resolved import set; retain all 92 asset and
dependency assertions. This is a test expectation correction, not a runtime,
timeout, font or budget change. Four of five boundary cases passed in that run.
Cache invalidation entries describe changed inputs since prior cached evidence,
not edits during execution: no mid-run/final input-change findings occurred.
All runtime sources remain frozen; rerun focused boundaries then the registered
gate with this single test correction. C5 remains pending and C6 remains open.


## Unified typography review — authorized 2026-11-05

User requests one public Typography page combining art direction and actual type,
a collapsible sidebar, thirteen-case dropdown and six spectra sliders, plus brand,
banner, eyebrow, title, subtitle, paragraph, two-column ordered/unordered lists,
quote, code, caption/helper, h1-h6 and inline-formatting samples.
D1-D5 own this preview-only slice. No font/token/provider/generator change, new
mixed/leaning recipes, persistence, dependency, recommender or Git operation.

- [x] D1: record scope, bounded selection model and affected consumers.
- [x] D2: unified public route/sidebar and full public-component specimen.
- [x] D3: compatibility fixtures and focused browser coverage.
- [x] D4: production build, focused verification, guide and live preview.
- [ ] D5: user visual review.

Only thirteen authored calibrations exist. Dropdown lists all thirteen; six
three-stop sliders select left extreme/neutral/right extreme, resetting the
other five axes to neutral. No interpolation or invented mixed combination.
Public /art-direction aliases /typography. Preserve old catalogue/review renderers
under explicit private /__fixtures routes for retained engine/contract tests;
do not expose their navigation in the public workbench. Move old browser entry
paths to those fixtures without dropping their assertions.

Consumer/diagnostic inventory: typed selection is derived from existing generated
IDs and brief coordinates, not runtime tokens. Native bounded controls cannot
request an unsupported combination. Existing provider and loading-status outcomes
remain owners of invalid IDs, conflicts and failed font requests. Responsive
sidebar visibility/focus, keyboard slider/dropdown synchronisation, DOM retention,
actual face families, all sixteen native roles, marker cycles, inline semantics,
narrow/enlarged/RTL containment and route alias are focused browser predicates.
No new runtime diagnostic API or unsafe errors; chat exception remains bounded.

Previous calibration rerun was superseded. Its report remained empty and an
existing wide five-profile/three-pairing batch recorded a 30-second timeout.
Stopped only verified selector PID 66381 in this worktree; it had no children
at that instant. Preserve artifacts and never count that run as passed.
User now requests a focused preview slice; do not repeat the forty-minute legacy
matrix after every edit or claim a full integration pass from focused evidence.


## Forty-family expansion and pairing alternatives — authorized 2026-11-05

User approved growing 80 to 120 bundled families, with visual feature/role/limit/
companion curation, and at least three coordinated pairings for each of thirteen
anchors. Existing defaults and the legacy 625-profile engine remain compatible.
No mixed-axis recipes, persistence, arbitrary runtime font CSS, custom variation
axes, external CDN or Git operation. Retain pinned OFL assets and all notices.

- [x] E1: candidate/source review, exact dependency pins and forty curation records.
- [x] E2: strict source validation and deterministic 39 complete pairing scopes.
- [x] E3: thirteen-case workbench with a separate three-choice pairing selector.
- [x] E4: focused source/provider/assets/browser/build proof and live review URL.
- [ ] E5: user review; no font acceptance inferred.

Keep each existing anchor ID/default face request. Add two explicit alternatives
per anchor; compile alternate provider IDs as anchor--<pairing-id>. Metadata keeps
thirteen anchors, each exposing its three coordinated choices. Default provider
IDs keep working and are not reinterpreted. Default selects the original recipe;
new choices expose stronger/different visual interpretations with per-role reasons.
Every choice resolves all sixteen roles via the existing compiler/resolver.
New reading companions enter explicit curated eligibility sets; ornamental faces
cannot enter paragraph/interface roles. Complete scopes must reset when changed.

Forty new entries have observable features, intended roles, limits, suggested
companions and primary-source references. These are human-authored proposals,
not universal personality scores or automatic recommendation rules. Validate
catalogue references and bounded prose. Standard pinned package/metadata/CSS/
WOFF2/licence/copyright checks run before any generator writes.

Predicate/consumer inventory: calibration v2 alternatives require exactly two
distinct bounded IDs, valid preset and complete five-role capabilities/reasons;
reject malformed/extra/duplicate/missing/unsupported fields with existing closed
calibration/source codes. Curation rejects unknown/repeated IDs, unsupported roles,
unsafe prose/URLs and absent companions. Generated IDs guard provider selections.
Workbench case/pairing changes, keyboard synchronisation, failed-font recovery,
real loaded face requests, static-byte integrity, nested resets and responsive
containment receive focused proof. Keep preceding failed/interrupted full-gate
evidence; do not claim E4 is a full legacy integration pass. Resolve the previous
workbench keyboard-test and failure-route issues in the same changed consumer.


Development evidence: installed forty exact 5.3.0 Fontsource dependencies (all
OFL-1.1); four Apache candidates were replaced before catalogue admission.
Preserved complete distributor notices; IM Fell English SC and Spectral also
retain reviewed immutable upstream copyright references. Added eight variable
and 32 static families: 120 total, 150 declared Latin faces, 130 fallback stacks.
Curations describe all forty additions. Default thirteen recipes remain intact.

First generation correctly rejected incomplete legacy fontIntent/marketingWeights
inventory (/tmp/font-expansion-generation.log); extended those inventories without
changing any selection table. Generation then passed with nine deliberate output
changes. SHA-256 of resolved designs, all 625 profile objects and their variants
matches the preceding token-docs data exactly. First package/preview compiles ran
before new generated/emitted exports existed and failed on missing fontCurations;
retained their logs, rebuilt in correct order. No assertion/budget was weakened.

Focused units /tmp/font-expansion-unit.log: sixteen passed in 380.3s, including
all asset/notice integrity checks, curation rejection, all 39 provider choices,
complete scopes and failure-before-write. Preview build 2 passed; ordinary main
JS 477.31KB, descriptive recipes lazy. No main budget increase.
Before final browser proof, changed Manrope reading companions to real
italic-capable DM Sans for the inline-emphasis specimen; identity/heading/interface
may still use Manrope normal. Regenerated owned artifacts; final ordered builds,
public/asset browsers, manual screenshots and handoff remain E4.


Final focused build/boundary sequence passed; main JS remains 477.31KB.
First browser run /tmp/font-expansion-browser.log: 70 passed, five failed (2.9m).
All 39 actual pairing requests and five delivery batches covering forty additions
passed; six keyboard slider cases also passed, resolving the preceding incomplete
workbench keyboard evidence. Five 320px RTL/200%-root cases exposed 42px overflow.
Measured offending node was the specimen-heading flex child (329.67px minimum),
not font glyphs or the locally scrolling code region. Added only shrink/wrap
constraints at that heading owner; no clipping, font change, timeout or weakened
expectation. Archived /tmp/font-expansion-overflow-failures.tgz and retained the
failed log. Actual live repro now shows zero overflow for all four new extreme
alternatives. Wrap production build passed; final focused browser rerun pending.



Second focused browser run /tmp/font-expansion-browser-2.log: 74 passed and one
keyboard case reached the existing 30-second deadline (3.5m). All font selection,
new asset delivery and enlarged/narrow geometry cases passed. That keyboard case
passed on the first run; its timeout coincided with a separate strict compilation,
not a demonstrated wrong selection. Archived /tmp/font-expansion-browser-second-run.tgz.
Repeat the same 75 cases serially, without a competing compiler or weaker limits.
Strict compilation also exposed a new test-helper readonly tuple inference issue;
replace flatMap with a numeric reduce, preserving the 150-face assertion. Corrected
strict typecheck and three curation/provider tests passed, with logs retained at
/tmp/font-expansion-typecheck-2.log and /tmp/font-expansion-curation-unit-2.log.



Final serial focused browser run /tmp/font-expansion-browser-3.log: **75 passed
in 3.1m**, zero skips/failures/retries. Includes all 39 coordinated face requests,
all forty new-family WOFF2/FontFaceSet checks, six keyboard axes, preserved nodes,
collapse/reset/reload, route alias, failure/recovery and narrow RTL/enlarged cases.
These browsers use the declared Vite development server; the separate production
preview build passed. This is focused local Chromium evidence, not a production
hosting, CI or full legacy-matrix result. Earlier failures remain archived.

Manual agent inspection: Playful/Cartoon confection, Historical/Manuscript lineage
and Futuristic/Tubular future-world actually loaded their intended distinct faces;
no page errors in the captured live runs. The header/list/code overflow fix was
also exercised at 320px with RTL and 200% root text. These are proposed visuals,
not human creative approval. About these fonts exposes authored feature/role/
limit/companion descriptions; the READMEs explain their sources and boundaries.

Live review: http://localhost:5173/typography (normal design:dev process retained).
Select a Reference direction, then Font pairing to compare its original and two
alternatives. Case/slider/reset changes restore the original pairing; collapse
preserves it; reload returns neutral. E1-E4 and D1-D4 complete; E5, D5 and the
historical C5/C6 integration/review items remain distinct and open. No commit,
push, deployment or font acceptance is inferred.


Final freshness check: zero generated updates. Handoff preparation and scoped
metadata/process checks passed; selector planning is not full verification. All
81 relative documentation links resolve, unchanged-file and semantic hashes match,
and git diff whitespace checks pass. Logs remain in /tmp/font-expansion-*.



## Repeatable font assessments — authorized 2026-11-05

User requested an agentic-harness addition for consistent current/future font
assessment, then specified a collection of percentage matches to spectrum
extremes. Scope here is the workflow/rubric/template and connected discovery.
No runtime scoring, backfill, package/schema, generated output or preview change.

- [x] F1: one endpoint-match rubric, evidence/uncertainty/role/freshness rules.
- [x] F2: ordered assessment/admission/reassessment workflow and report template.
- [x] F3: integrate design discovery and owning implementation/art-direction guidance.
- [x] F4: scoped metadata/process/link/source consistency proof and handoff.
- [x] F5: future authorized pilot/calibration with actual individual-font specimens.
- [ ] F6: future authorized 120-family backfill; no completed assessments claimed.
- [x] F7a: structured collection/schema and individual inspection implemented by P1-P4.
- [ ] F7b: general profile-matching implementation remains future work.

The standard owns score semantics: twelve independent endpoint scores per
inspected face/context, initially 0/25/50/75/100%, or null for unscored; separate
qualitative confidence and five role decisions. No complementary percentages,
neutral defaults or fabricated precision. Both poles may be weak; strong
opposing scores need explained context or more evidence. Brief five-position
coordinates remain unchanged. Role/capability restrictions precede matching.

Prospective machine-readable source: packages/design-system/01.tokens/01.foundation/font-personality.json.
It is not created/loaded by this documentation slice. Durable human assessment
reports may use the workflow's prospective docs/03.product/design/font-personality/
home in an authorized batch. Template placeholders are not reviewed records.
Forty curation descriptions, the other eighty families and manual anchor recipes
remain inputs to future assessment, not completed ratings. Existing current
coverage for this new method: 0/120 bundled families reviewed; three device-local
fallback entries are not assessable as known installed families.

Affected consumers: design README, implementation workflow, art-direction
standard and future font assessors via the new workflow/template. No runtime
predicates or diagnostic branches change, so runtime diagnostic adoption and
browser/build suites are not applicable to this prose-only addition. Existing
chat exception and earlier C5 pending evidence remain untouched. AGENTS.md stays
small; no vendor-specific adapter, RAG maintenance, Git or deployment change.


Assessment-method proof: full artifact headers passed for 1,469 files; scoped
preparation passed seven artifact headers and process/command drift. In-memory
source checks confirm six canonical axes/twelve exact endpoint rows, five role
rows, 120 bundled catalogue families and no fictitious score collection. All
67 relative links across the eight task documents resolve; whitespace checks
pass. No runtime/browser matrix was run for prose-only changes. Repeat normal
preparation after the final editorial/evidence update; retained logs are
/tmp/font-assessment-{preparation,headers,consistency}.log. Definition/readability
review found no implemented scorer or per-font acceptance claim.


## Percentage collection and calibration pilot — authorized 2026-11-05

User said go after the assessment method/collection proposal. Implement a bounded
nine-family pilot and inspectable structured collection, not the 120-family
backfill or general profile matcher. Pilot IDs: kablammo, uncial-antiqua, zen-dots,
dm-sans, quantico, bodoni-moda, megrim, oi, caveat. Existing recipes/defaults stay
unchanged. Other 111 bundled IDs have explicit unassessed/null entries.

- [x] P1: versioned 120-ID collection, strict validator, safe source outcomes.
- [x] P2: deterministic generated metadata/public types and lazy inspection view.
- [x] P3: actual pinned-face specimens, primary author sources and repeated visual calibration.
- [x] P4: nine explained twelve-endpoint records, role restrictions and review evidence.
- [x] P5: focused units/types/browser/build/freshness and local handoff.
- [ ] P6: human feedback; later backfill and matcher remain separate.

Predicate/consumer inventory: malformed/unknown/duplicate/missing collection IDs;
version/brief/rubric mismatch; malformed endpoints/extra keys; unsupported score/
confidence/null or role decisions; missing/effectively stale face hash/version;
invalid provenance/evidence/review claims reject with closed personality codes
without payload echo before output writes. Build binds assessments to installed
asset manifest. Unassessed/null is not zero or eligible for matching. Browser
uses generated readonly metadata only, shows score reasons/state/coverage and
actual selected-face loading/failure. One selected specimen mounts at a time;
case/face switches cannot retain another font's rating or stale loading status.
Prove keyboard selection, all pilot faces, one pending case, RTL/narrow/enlarged
containment, no eager catalogue downloads and unchanged pairing behaviour.
No new diagnostic-record adoption claim; existing chat exception applies.


Pilot implementation evidence: nine actual normal-400 specimens inspected at
48/64/32/16/14px references, 1280px viewport, then repeated in a different order.
All eighteen captures show actual requested faces, zero document overflow and no
page errors. Nine dated reports and PNG hashes retained under the documented
review home. Same-assistant review is explicit; no human or independent approval.
Megrim's era entries remain null. Other 111 families have assessment null.

Generation adds exactly one font-personality.ts module (fifteen total), without
changing the preceding fourteen artifacts. Data is not folded into token-docs or
the legacy engine. Shared readonly public types contain no build imports. The
inspector is lazy, selected-face only; a Typography view control preserves the
existing pairing selection. Reference sizes use rem for root-text enlargement.

Focused initial proof: six personality units passed in 8.0s, including evidence
integrity and failure-before-write across fifteen outputs. Five boundaries
passed; strict package typecheck, package and production preview builds passed.
Initial schema metadata header missed the nested comment indentation; retained
/tmp/personality-schema-headers.log, corrected the comment wrapper only, and the
three scoped schema/guide/index headers passed. No runtime assertion changed.
New public type and external report/PNG inputs registered in all three existing
design checks, including a repository-input route for evidence changes.


Preparation initially included PNGs in the lifecycle updater's explicit file
list; that UTF-8-only step rejected them before applying changes. Retain
/tmp/personality-preparation.log. The metadata standard excludes binary artifacts
from lifecycle/header discovery. Prepare the text files only; the eighteen PNGs
remain declared, hashed runtime evidence inputs in all three design checks and
are verified by the evidence reader. Full header discovery already passed 1,481
artifacts. No evidence hash or runtime assertion is excluded or weakened.


First focused browser run /tmp/personality-browser.log: 42 passed in 1.7m.
Production smoke checked Kablammo, Megrim, Inter and DM Sans against actual
same-origin WOFF2 bytes/hashes, with no errors. Visual inspection then exposed
an unassessed-preview default selecting first available weight (Inter 100)
instead of the intended reference 400. Correct that fallback to declared 400
normal when available; otherwise use supplied first weight/style. Add the exact
400-pending assertion. Nine reviewed records/evidence and original pairings are
unchanged. Rebuild, re-prepare and rerun affected inspector/production proof;
retain initial evidence rather than call it the corrected result.



Final pilot proof: corrected inspector browser suite passed all sixteen cases in
41.5s (/tmp/personality-browser-reference-fix.log), including the explicit Inter
400-normal assertion. The unchanged workbench's 26 cases passed in the preceding
42-case run; no combined registered/full-matrix receipt is claimed. Four corrected
production cases (Kablammo, Megrim, Inter, DM Sans) passed actual same-origin
WOFF2 status/hash, 400-normal requests, selected metadata and no-page-error checks
(/tmp/personality-production-reference-fix.log). Inspected final production
inspector and plain Inter reference. Temporary owned 5180 preview was stopped;
the existing 5173 design:dev process stays running.

Freshness passed with zero output updates; one focused deterministic-generation
case passed (13.3s), in addition to six personality units, five boundary cases,
strict package types and package/preview builds. Fourteen pre-existing generated
hashes match exactly. All 193 task Markdown links resolve and whitespace passes.
Full header discovery passed 1,481 artifacts; scoped preparation passed nineteen
headers/process checks and planned checks without executing the legacy matrix.
Final docs-only evidence updates repeat normal preparation; no runtime rerun is
needed for those records. Runtime lint has no separate configured design command;
no broader lint/CI/deployment claim is made.

Review at http://localhost:5173/typography?view=fonts. Choose Kablammo to compare
the 100% Playful proposal with unsuitable reading/interface, Megrim to see the
two unscored era entries, and Inter for a wholly unassessed normal-400 baseline.
Inspect reasons beneath the specimen and return to Coordinated pairings to
confirm existing choices. Feedback should name font, endpoint/role, visible cue
and requested correction. P1-P5 complete; P6 human review, F6 111-family backfill
and F7b profile matcher remain open. No font acceptance, commit or deployment.

## Reviewed spectrum coverage correction — 2026-11-05

User feedback identifies Megrim's two unscored era endpoints despite reviewed
status. Reinspect retained Megrim specimens against Uncial Antiqua and Zen Dots;
resolve independent fit judgments with explicit confidence, not forced complements.
Preserve the original decision in review history. No new fonts, pairing changes,
matcher or uninspected 111-family backfill is authorized by this correction.

Predicate inventory: all nine reviewed records must have twelve numeric anchored
judgments (108 total); genuinely incomplete records remain draft with explicit
null, and 111 unassessed families remain null. Validator rejects reviewed gaps
without echoing payloads; tests retain independent-end and unknown-versus-zero
coverage. Update source, generated export, Megrim report and narrow guide rules.
Verify focused units/types, generation freshness, preview build and affected
inspector browser cases; do not repeat the unchanged legacy matrix.

- [x] Reassessment and complete-review rule/source/tests.
- [x] Focused verification and guide/source consistency proof.

Coverage correction proof: seven focused personality unit cases passed, including
null rejection for each reviewed endpoint and null preservation in drafts.
Strict types, package build, preview build and zero-update generation freshness
passed. The two affected browser cases passed in 15.7s: Megrim's actual face and
twelve displayed judgments, plus honest unassessed Inter/switching/keyboard state.
Live 5173 smoke confirmed both Megrim era rows at 50%, low confidence, twelve
meters, loaded font and no page errors. Logs: /tmp/personality-complete-{unit,
types,package,preview,freshness,browser,live}.log. Retained captures were reinspected,
not recaptured or represented as a new independent review.

Source/generated review and a small in-memory projection confirmed nine reviewed
families, 108 numeric judgments, zero reviewed gaps, 111 pending families and all
fourteen prior generated outputs byte-identical. All 131 checked relative links
in the scoped guides/reports/tracker resolve; whitespace passes. README skill
review kept changes limited to coverage/status explanations, linked source rules
and the historical-versus-current distinction. No new ranking, font admission,
full legacy gate, human acceptance, commit, deployment or CI receipt is claimed.

Manual review: http://localhost:5173/typography?view=fonts&font=megrim. Both era
rows now have independent explanations and low confidence; they are supporting
fit, not a forced complementary or neutral result. The earlier null decision
is retained in the Megrim report, not silently erased. Overall pilot human
review and the 111-family backfill remain open.

## Evidence and calibration method — authorized 2026-11-05

User authorized the proposed evidence/calibration method, explicitly not relying
on their personal typography expertise for validation. This bounded slice owns a
calibration standard, assessment procedure/template integration, primary-source
research and dataset-readiness audit, discovery guides and truthful preview
labels. Do not claim a trained predictor, empirical six-axis validation or new
font ratings from this work. Dataset reuse needs explicit terms and construct/
instance coverage before adoption; no paid study or external messages authorized.

Predicate/consumer inventory: score values, source schema, assets and generated
outputs remain unchanged. Preview labels fit as /100 and confidence as assessor
judgment, with explicit uncalibrated status for the current pilot. Retain null
for 111 pending families and all twelve values for nine reviewed families.
Browser assertions must cover reviewed and pending states and original meters.
No new diagnostics/error paths are introduced; the recorded session exception
continues, not a diagnostic-compliance claim. Existing actor, context and role
boundaries remain mandatory.

- [x] E1: evidence standard and six-axis operational criteria.
- [x] E2: source and dataset suitability audit with reproducible findings.
- [x] E3: workflow/template/discovery and honest preview labels.
- [x] E4: focused proof and exact empirical-validation limits.

Evidence-method slice complete: calibration standard, twelve-endpoint evidence
record, independent-evaluation/data-admission requirements and current-source
research audit are linked from the owning workflow and guides. All 54 family/
spectrum source-coverage cells were considered, distinguishing documented intent
from inferred perception. No owner expert confirmation is required as ground truth.
No scores/confidence labels or font assets were changed; source equality check
retains nine reviewed records, 108 numeric judgments and 111 unassessed families.
The new method is procedure, not an implemented measurement/prediction engine.

Actual candidate-data audit: archived attribute.zip has SHA-256
9f6d852feb46fdc37f12f788f654abca4c885a6f4d73805eccec5c7a834ddece;
200 rows/images, 37 attributes, Megrim-only pilot name overlap and playful-only
exact endpoint name overlap. README specifies Attribution-NonCommercial; no
intended commercial adoption clearance or exact-instance/construct fit was
established. Nothing was vendored, trained, installed or externally messaged.
The report's read-only reproduction example ran successfully; archive remains
in /tmp/font-calibration-audit.PBS6Rk. Initial unavailable-unzip and CSV newline
failures were retained/explained; standard-library in-memory inspection resolved
the tooling/format issues without adding dependencies or printing response IDs.

Focused proof: package build and preview type-check/build passed; generation
freshness passed with zero output updates. All sixteen inspector browser cases
passed in 53.0s, covering /100 notation, assessor-confidence header, explicit
uncalibrated notice, nine actual faces, pending state, loading/failure, switching,
keyboard, 320/768/1440 widths and enlarged RTL containment. Existing localhost
5173 smoke passed reviewed Megrim and pending Inter with no page errors; inspected
the actual notice/header capture. Logs: /tmp/font-method-{package,preview,
freshness,browser,live,audit-reproduction,source-review,headers,preparation}.log.
No full legacy runtime matrix, registered full-pass receipt, empirical accuracy,
CI/deploy, human acceptance or commit is claimed.

Source/reader review and narrow README skill changes preserve current/future
boundaries and link the method rather than duplicate it in guides. All 186
relative Markdown links checked in scoped files resolve; fourteen prior output
hashes remain identical and the personality export remains generation-fresh.
Full artifact metadata passed 1,483 artifacts, scoped preparation passed twelve
headers/process/command checks and planned selected checks; whitespace passes.
RAG recognition/index maintenance remains dormant under AGENTS.md; no corpus
roots, rulesets, rule packs or source-material namespace changed. Final
records-only preparation does not require rerunning unchanged browser inputs.

Next implementation remains explicit, not represented as completed calibration:
- [ ] E5: intended-use-cleared, construct/instance-relevant independent data.
- [ ] E6: actual reproducible feature extractor and versioned measurement contracts.
- [ ] E7: frozen endpoint/use-specific benchmark, baseline and family-held-out proof.
- [ ] E8: evidence-linked machine-readable validity/confidence contract and consumers.

Current pilot preview: http://localhost:5173/typography?view=fonts. User review
can assess clarity and product direction; it is not required to certify font
personality. All 108 fit judgments remain authored, not empirically evaluated.

## Google tag audit and 108-rating evidence gaps — authorized 2026-11-05

User approved auditing Google Fonts tags against the nine pilot fonts and creating
an evidence-gap record for every rating. This is report/data analysis only: source
scores, confidence labels, assets, generated outputs and preview remain unchanged.
Record candidate terms/provenance, family/weight/construct coverage, contradictions
and specific missing evidence before any promotion. No paid study, author contact,
model training, dataset admission or automatic score conversion is authorized.

The user's target is at least 70% high confidence: 76 of the fixed current 108
ratings. Keep assessor-confidence and empirical-validation counts separate; the
five current high labels are not five independently validated judgments. Do not
change the denominator, drop difficult endpoints or treat absent tags as zero.

- [x] G1: pin and audit the Google tag snapshot/terms/provenance for all nine families.
- [x] G2: complete 108 unique endpoint gap records with correspondence and next evidence.
- [x] G3: summary/discovery links and focused data/metadata/source-integrity checks.

Artifact inventory: a human Google-tag audit report and its ancillary UTF-8 CSV
snapshot under docs/03.product/design/font-personality, linked from existing
review/design indexes and initial research report. CSV is report evidence, not a
runtime schema, source of truth for ratings, importer or recommender. Its report
owns field explanations. No runtime diagnostic predicates change, so no new
runtime checks or full browser matrix are required for this report-only slice.

G1-G3 completed: Google snapshot pinned to
88940e69fabb54bbd160fb9a87fca464a65a612c, families.csv SHA-256
d9879904d18e825a6c5e5b43e838c2c87bf44e40308ebd572c69b45c1e57097a.
All nine family names occur, with 166 tag rows. The 108-record gap snapshot
has ten same-name candidates, 85 proxy-only, eleven no-candidate, one same-label
other-weight-only and one proxy other-weight-only result. Same-name does not
establish construct, exact instance or independent perception agreement.

The field-level queue is four reassess-first (Megrim/Quantico era), two scope-first
(DM Sans Playful/Maximalist), eight direct-review and 94 mapping-first records.
All decisions remain hold. Report covers reuse notices actually inspected,
unknown per-row assessor/protocol independence, explicit versus unspecified
weights, scale mismatch and endpoint-specific next evidence. Tag reuse clearance
was not established from reviewed notices; no dataset was admitted or vendored.
Only our dated judgments/analysis and pinned reference locators are in the gap
CSV. No training, external contact, paid study or automatic mapping occurred.

Bounded verification passed /tmp/google-tag-gap-verification.log: exact 108 unique
family/endpoint keys, twelve endpoints across six axes per family; CSV parse and
source score/confidence/reason/caveat equality; candidate source reference and
weight-scope classification checks; reconciled priority counts; 61 relative
Markdown links. Nine negative cases were detected: missing/duplicate records,
changed fit/confidence, unsupported promotion, wrong reference, empty gap,
false direct weight scope and unestablished data clearance. Source/15 generated
fingerprints and eighteen retained captures remain identical. Confidence is still
101 medium, five high and two low; none is newly empirically evaluated.

Full artifact headers passed 1,484 artifacts. Scoped preparation passed metadata,
process and command checks and planned selected checks; whitespace passed.
README skill review kept discovery prose source-backed, report-only and limited
to the new audit/gap pointers. No runtime code/config/consumer changed, so no
build, token regeneration or browser matrix was repeated. Source and report
reading review distinguishes factual annotations, proxy hypotheses and validated
perception. No subjective high-confidence promotion is mechanically certified.
RAG/index maintenance remains dormant under AGENTS.md; no corpus root/rule pack
or source-material namespace was changed. Final records-only preparation follows.

Next safe work is the four targeted era reassessments and the two exact-weight
observations, plus data-rights/construct/provenance resolution before adopting
any external numeric mapping. Reaching 76/108 high labels is not claimed and
would require evidence beyond this tag audit. E5-E8 remain open; the owner's
personal expert confirmation is not an empirical prerequisite.

## Targeted font reassessment — authorized 2026-11-05

User authorized the substantive next step: reassess the ten same-name candidates
and disputed Megrim/Quantico era judgments, update justified source judgments,
and deliver actual before/after outcomes. Scope is twelve family/endpoint keys
(the two sets overlap), eight assessed families. Retain all other judgments,
111 pending families, assets, recipes and rubric semantics. No 70% quota-driven
promotion, dataset numeric import, paid study, new source licence assumption or
independent audience-validation claim is authorized.

Review the actual loaded normal-400 specimens, neutral alternative copy and
same-copy contrasts, with DM Sans and installed Limelight as comparison-only
faces. Limelight is a documented Art Deco comparator, not a newly rated family.
Existing captures/source hashes remain; new evidence gets distinct filenames and
recorded hashes, not replacements for old passes. All reassessments are authored
assessor judgments. Source tags frame questions but are not a numerical mapping
or cleared input dataset. Do not copy their percentages into our fit scores.

Predicate/consumer inventory: edit the existing font-personality source and its
normal generated public export, report evidence/history, outdated current guide
examples and focused tests. No schema/API/error-path or capability/role changes.
Existing closed-error checks and the recorded diagnostic exception continue;
this is not proof of newer diagnostic adoption. The preview consumes regenerated
metadata; verify changed rows/actual faces and preserve unassessed state. Use
focused units/types/builds and affected inspector cases, not the full legacy matrix.

- [x] R1: actual specimens/alternative-copy contrasts and primary sources.
- [x] R2: twelve explicit retain/revise decisions, source updates and history.
- [x] R3: generation, focused proof, live preview and before/after handoff.


R1–R2 result, completed across midnight 2026-11-05–06 in the same recorded
worktree/session: inspected actual baseline and neutral alternative copy against
same-copy tone/era sheets, including comparison-only Art Deco Limelight. All ten
400-normal faces loaded, responses were 200 and matched pinned WOFF2 hashes,
with no page errors or document overflow. Six new retained PNGs and source/asset
identities are in docs/03.product/design/font-personality/targeted-reassessment-2026-11-06.md.
First attempt's conditional 304 response failed the required 200 check; retried
in a fresh context with cache disabled. Two ambiguous first-attempt images were
moved recoverably to explicit /tmp/font-reassessment-first-{quantico,megrim}.png;
no original evidence overwritten and no weakened assertion.

Substantive outcome: six fit changes (Caveat Playful 50→25; Oi Playful 75→100;
Quantico Historical 25→50/Futuristic 50→75; Megrim Historical 50→25/Futuristic
50→75). Seven assessor-high promotions; Megrim Historical low→medium. Three
keys retain fit/confidence with explicit reasons. Current totals 12 high, 96
medium, zero low across the same 108 judgments; 111 families still unassessed.
Other 96 judgments, role restrictions, capabilities, original captures, recipes,
rubric and approval state are unchanged. No independent perception accuracy,
70% target, human approval or external tag-scale adoption is claimed.

Normal generator completed with exactly one changed artifact: font-personality.ts.
Per-font reports preserve original tables/intermediate Megrim decisions and link
the current follow-up. Older audit/CSV remain frozen before snapshots, clearly
labelled with the later review pointer. README skill keeps current example
corrections narrow and source-backed. R3 remains pending actual focused checks.

R3 completed, 2026-11-06: package build, strict type checking, preview build,
zero-update freshness, eight personality units and sixteen inspector browser
cases passed (38.7s). Integrity proof confirms exactly six fit changes/nine
fit-or-confidence changes across twelve targeted keys, unchanged other 96
judgments, 111 pending families, identical role/capability/basis/approval state,
eighteen original and six supplementary capture hashes, fourteen unchanged
generated outputs and 230 relative Markdown links. Existing localhost:5173 smoke
checked actual faces/bytes/hashes and new Megrim/Oi/Caveat values plus wholly
unassessed Inter; four font responses, no page errors. Final Megrim inspector
screenshot /tmp/font-reassessment-live.png was visually reviewed.

Logs: /tmp/font-reassessment-{generation,package,types,preview,freshness,unit,
browser,integrity,live,preparation,whitespace}.log. Scoped preparation passed
seventeen artifact headers, process and command checks; selected checks were
planned, not a claimed registered full-pass receipt. Initial whitespace wrapper
mistook clean no-index difference status 1 for an error; corrected interpretation
then detected actual extra blank EOF lines in four scoped guides/records, which
were removed with apply_patch. No runtime verification was rerun for prose-only
EOF fixes. Records-only final preparation and whitespace recheck follow.

Manual review: http://localhost:5173/typography?view=fonts&font=megrim.
Inspect Historical 25/100 medium and Futuristic 75/100 high, then select Oi
(Playful 100/high) and Caveat (Playful 25/high). Inter remains unscored.
The new batch report records every retain/revise decision, countercue, capture
and before/after total; per-font reports preserve history. README skill kept
current examples/discovery links aligned without implying new matcher behaviour.

Scope closed for this targeted reassessment. High assessor confidence is now
12/108 (11.1%), not 70%; empirical accuracy is still unevaluated. Remaining
E5–E8/data-rights, independent construct evaluation and 111-family backfill are
not completed by this work. No commit, staging, deployment, independent human
approval, external numeric import or unrelated deploy change was performed.

## Anonymous comparison workbench — authorized 2026-11-06

User approved the next bounded implementation: an anonymous comparison workbench
for the existing nine assessed normal-400 fonts, with a frozen protocol and
result storage. This is collection/feasibility tooling, not a completed study,
font-feature extractor, calibrated predictor or automatic rating/profile update.

- [x] W1: freeze v1 questions, copy, exact faces, family split and comparison rules.
- [x] W2: anonymous A/B specimen view with actual font-loading gates and keyboard controls.
- [x] W3: browser-local save/resume, bounded validated import/export and explicit discard.
- [x] W4: focused protocol/state/storage/browser proof, discovery and live preview.

Owner inventory: apps/design-system-preview/src/calibration/ owns the app-local
protocol, deterministic trials and response format; pages/ owns the participant
UI. Shared package exports supply actual asset identity, not source token JSON.
No shared API/schema, foundation ratings, profile recipes, font dependencies,
platform persistence or deployment changes. Add a root/workspace focused unit
command and connect it to the existing registered preview check, including its
new unit-input folder; existing browser registration already covers tests/src.

Protocol decisions fixed before collecting responses: English/Latin general-SaaS
context (category baseline remains a provisional assumption); twelve independent
endpoint questions; banner and product-passage channels with two fixed neutral
copy variants; normal 400 only; no role-eligibility endorsement. Six families for
calibration, three separately reserved for later evaluation. Within each set,
complete unordered pairs are shuffled and A/B orientation balanced by a recorded
random seed. Add two mirrored repeats after originals; repeat disagreement is
flagged, never silently discarded. A six-family block has 17 trials, a reserved
three-family block five. One endpoint/channel/set per session limits burden.
No model fitting, holdout accuracy, audience sample adequacy or numeric 0–100
conversion is inferred. Future evaluation must separately freeze metric/baseline,
power/uncertainty requirements and genuinely independent response collection.

Responses: A, B, similar or uncertain, with no guessed opposite scores.
Font names, authored scores and reasons are absent from comparison UI and
accessible labels; developer tools/export can reveal identities, so this is
presentation blinding, not a secrecy/security guarantee. No names, contact info,
free text, cookies, uploads or analytics. Store one bounded session locally;
explicit export includes protocol/face bindings and recorded rendering context.
Import validates closed shape, exact protocol hash, deterministic trial sequence,
ordered response prefix and rendering scope before replacement. Tool-generated
sessions are explicitly labelled test data; local sessions do not establish
unique or independent participants. Do not recruit/contact/pay anyone.

Diagnostic predicate/consumer inventory under the existing chat-scoped design
exception: stale/missing protocol face binding blocks collection (fixed safe
message); unsupported/failed/incomplete actual font loading blocks voting;
stale load completions cannot enable a new pair. Missing storage starts empty,
read failure is distinct from absent, malformed/stale data is retained and
reported rather than silently discarded, and failed writes leave an explicit
unsaved state with in-memory export available. Import oversize/parse/shape/
binding/order errors reject before overwrite, with fixed messages and no raw
payload/exception echo. Export failure and clear failure remain explicit;
discard requires user confirmation and targets only the owned localStorage key.
No diagnostic logging/replay, external storage or unrelated worktree changes.
The newer Core diagnostic contracts/gate remain absent from the recorded
worktree; no adoption claim or import of the observability work is made.

Checks are planned until actually executed. Use focused app units and comparison
browser cases plus affected mode-switch/assessment regressions, not the full
legacy 625-profile matrix. Keep all fifteen generated outputs unchanged and
record preview/proof limits. No staging/commit/Git/provider authority inferred.

W1–W3 implementation and consolidated review: protocol canonical SHA-256
ebe5f5d250d3267f86b6b8f2fd32c1b435b1d0ec15fcc4335ba8d4c46a5e5506.
The draft was finalised before collecting any participant responses: repeats
are explicitly consistency observations, not extra independent pair evidence.
Only synthetic in-memory unit fixtures have run. The frozen JSON and nested
objects are read-only at runtime; the hash unit guards future accidental drift.

Source inventory: calibration/protocol.v1.json, protocol.ts, session.ts and
README.md; FontComparisonWorkbench.tsx/font-comparison.css; parent view wiring;
existing FontLoadingStatus.tsx refactored to expose/reuse its original loading
hook without changing status messages. Root/workspace comparison command,
registered preview wrapper and unit input registration are connected. Seven
focused units pass in the development pass; eleven browser scenarios are
written but not yet executed. Preview build passed before the final tight
validation/storage corrections; final consumer rebuild/proof follows.

Consolidated source review corrected two subtle boundaries before freezing:
sparse answer/width arrays reject rather than being skipped by array iteration;
failed initial storage reads now prevent all writes in that mounted view,
preserving unknown earlier evidence. Actual computed family/weight/style,
size, kerning/tracking/optical/variation settings and equal widths are checked
before recording. Protocol source remains app-local, public asset exports are
consumed, ratings/recipes/generated artifacts stay unchanged. No font binary
analysis, independent participant collection, sample adequacy or held-out model
evaluation is represented as implemented. README skill documented module exports,
worked response projection, failure semantics, privacy and current/future limits.

W4 complete — 2026-11-06. Seven focused protocol/session/storage units pass,
including 200 seeded set schedules, exact asset/canonical-question binding,
closed/sparse/stale/render rejection, ordered prefix limits, import/export,
repeat identity semantics, corrupt/missing/inaccessible reads and failed
write/remove preservation. Package preparation build and final strict preview
type-check/production build pass. Generated freshness reports zero writes;
integrity confirms all fifteen generated artifacts and the font-personality
source unchanged, canonical protocol hash correct and 86 relative links valid.
Twenty scoped text files pass whitespace review.

The corrected Chromium run passed all 27 cases in 59.5s: eleven comparison
flows and sixteen affected existing font-assessment/loading regressions.
Actual controls, real fonts, hidden identities/ratings, identical copy, load
failure/recovery, old-load races, response-prefix storage, confirmed import/
discard, corruption/inaccessible reads, write/delete/export failures, actual
rendering rejection, keyboard/narrow/enlarged RTL and retained pairing/pending
states were exercised. No assertion weakened, skipped or changed into a snapshot.

Failures preserved: the initial browser discovery rejected a native Node JSON
import without an explicit type attribute. Corrected the source import under
Node 22.22.1; unit, build and 27-case discovery passed. The next run exposed a
shared test locator mismatch: nested select labels rendered with correct
accessible names, but exact getByLabel locators did not resolve. Corrected the
tests to use actual accessible combobox roles/names. Stopped only the identified
owned test runner (PID 90700) gracefully; that run recorded two failed cases,
one interrupted and 24 not run. Subsequent full bounded run passed all 27.
Earlier log files retain those outcomes. Current tests were type-checked again;
no unchanged legacy 625-profile matrix was run.

Logs: /tmp/font-comparison-{unit,json-unit,final-unit,verified-build,freshness,
integrity,whitespace,preparation,correction-preparation,test-preparation,
browser,browser-final,browser-corrected,live,production}.log.
Scoped lifecycle preparation passed seven headers/process/command checks and
planned the selected checks; import/locator corrections had narrow refreshed
preparation. This is not a registered whole-impact pass, dedicated frontend lint,
remote CI, deployment, assistive-technology certification or commit receipt.
The root package change also plans other repo checks; no unrelated runtime/
provider work was executed or silently claimed complete.

Both live localhost:5173 and an isolated built-bundle Vite preview on 5183 passed
actual WOFF2 200/hash, test-origin answer, local persistence/reload, no overflow
and no page-error checks. Each used a fresh isolated browser context and one
synthetic agent-test response, not independent participant data. Setup/active
screenshots /tmp/font-comparison-{setup,active,production-active}.png were
visually inspected. The temporary owned 5183 process was stopped; existing
5173 (and unrelated preview processes) remain untouched. No user browser storage
was accessed, participant recruited, data uploaded or real responses added to
repository files.

Manual review: http://localhost:5173/typography?view=compare.
Select an impression and Banner or Product/reading context, acknowledge local
storage, start and choose A/B/Similar/Uncertain. Reloading this comparison URL
resumes the saved prefix; returning to this view also resumes it. Export JSON
before discarding to start another block. Seventeen calibration trials or five
reserved trials are available per endpoint/channel. Preserve reserved responses
for future evaluation rather than tuning against them.

README skill kept explanations source-backed: frozen JSON/manifest, exact
response/export fields, example geometry, public imports, save/recovery/privacy
limits and future study requirements. Existing authored ratings remain 12 high,
96 medium and zero low; 111 families remain pending. No independent audience
validation, font-feature extractor, fitted matcher or confidence promotion was
implemented. E5–E8 remain open beyond this collection-tool portion. No staging,
commit, provider change or modification to the separate observability worktree.

## Automated font evidence pipeline — 2026-11-06

User explicitly authorized implementation after rejecting owner-as-judge validation.
Scope: the nine existing assessed normal-400 Latin faces; preserve all authored
scores, confidence labels, recipes, roles and the other 111 pending assessments.
Do not expand the comparison/survey tool or require owner/expert confirmation.

- [x] M1: Pin MIT fontkit 2.0.4 as a build-only dependency. Its documented WOFF2,
  variation, glyph bounds/advance and vector paths avoid a new Python/Rust stack.
  Node 22.22.1 is installed. Fontquant's current alpha requires an unavailable
  Rust toolchain; no attempted installation or hidden tool substitution occurred.
- [x] M2: Extract deterministic per-instance facts from the existing hash-pinned
  npm assets: declared metadata separately from outline x/H bounds, lowercase/
  uppercase widths, width dispersion and vector segment/contour counts. Record
  actual variation defaults plus weight 400 and sample strings; unavailable
  glyph metrics remain null. No guessed stroke contrast or serif classification.
- [x] M3: Version primary-source intent evidence and explicit endpoint rules.
  Every endpoint gets documented-intent/context-only/unsupported status, reasons
  and limits; structural checks separately expose corroborated/conflicting/
  unmeasured claims. Geometry corroboration is structural, not
  psychological proof. No invented regression weights or automatic fit percentages.
- [x] M4: Connect the existing generator, public export and Font assessments
  consumer; display measured facts and inspectable rule/source results, not a
  new voting UI. Unsupported claims must stay visible.
- [x] M5: Focused synthetic formula/scale/missing-glyph tests plus real-nine
  deterministic/hash/version/instance/source/axis binding tests; package types,
  generation freshness and affected preview/browser checks. Freeze built inputs
  before lifecycle preparation. Record actual results and live URL.

Affected owners: design-system build dependency/lock, evidence source and types,
extractor/rules/generator, public index, FontPersonalityInspector, focused tests,
existing package/preview check registration, this tracker/session and assessment
workflow/calibration standard. Generated output adds one evidence module; the
existing fifteen outputs and canonical ratings must remain byte-identical.

Diagnostic predicate/consumer inventory (existing chat exception retained):
asset package/version/hash/face capability -> reject before extraction;
parser/variation failure -> bounded configuration error, never raw font/parser
payload; absent glyph -> explicit unknown metric, never .notdef/zero;
nonfinite/invalid metrics -> reject; invalid/missing/duplicate source or rule,
wrong endpoints/coverage -> reject before any generated writes; stale generated
output -> existing output.stale; preview missing evidence -> explicit unmeasured
state. Consumers are generator/CI and public preview. No diagnostic transport,
external writes, storage, participant recruitment, Git operations or newer Core
diagnostic adoption. Tests cover closed failures and supported alternatives.

Tooling finding: fontkit 2.0.4 default instance only; getVariation on compressed WOFF2 failed cmap tables; no parser patch/substitution. Nine actual default400 faces verified available. Future nondefault unsupported hard failure.

M1–M4 implementation connected. Pinned build-only fontkit 2.0.4 installed with
npm --ignore-scripts (12 packages added, audit reported zero vulnerabilities).
No Python/Rust/global dependency or font binary added. Nine actual default-400
faces yield reproducible geometry; normal generation adds font-evidence.ts.
All twelve intent statuses are emitted per face: currently six documented-intent,
13 context-only and 89 unsupported. These are support classes, not score changes
or new confidence labels. Quantico's 52-glyph straight-line predicate is
corroborated; DM Sans stroke contrast remains explicitly unmeasured.

Source facts now include short exact quote anchors and reviewed-response hashes.
The opt-in design:font-sources:check fetched all nine primary descriptions and
verified every response hash and quote. Normal offline generation does not fetch.
Facts/kinds and rule mappings remain authored, reviewable evidence policy, not
automatically discovered semantics or empirically learned coefficients.

Public fontEvidence/FontEvidence/FontEvidenceEntry/FontGeometry are consumed by
FontPersonalityInspector beneath its actual loaded specimen. Measured geometry,
declared OS/2 metadata, intent support, structural conflict/unknown and old /100
judgments are visibly separated. No voting or owner confirmation gate. New
source/metric/instance/parser failures are fixed safe code/location errors;
no parser payload, raw exception or network content is logged. Sparse source
arrays were closed during consolidated review. Existing matcher/recipes/roles
remain unchanged. README skill kept added public/export/command/unknown examples
linked to actual source; detailed unrelated modules remain out of scope.

Development checks: focused seven-test geometry/evidence batch passed; later
source verifier adds an eighth test. One early generated-module formatting fault
and strict nullable/readonly type issues were corrected at their owners; final
build/type/browser checks follow below. No weakened assertions or copied
observability contracts. Registered package tests include the new offline tests;
selector inputs add the public type owner. The online command is deliberately
opt-in rather than an automatic network-dependent CI gate.

Continuation verification — 2026-11-06: all eighteen scoped Chromium cases pass,
as do five package boundaries and live/built-preview WOFF2 hash, endpoint,
switching, evidence-basis, containment and page-error smoke checks. Source,
runtime and generated values have not changed. Full package discovery revealed
two stale test assumptions: the 80-to-120 expansion incorrectly extended the
legacy recommendation census to new separately curated fonts; the isolated
dependency fixture lacks reviewed reports/captures and the build-only parser.
Correction scope: preserve all original eighty recommendation assertions and
all forty explicit curation identities; supply real pinned evidence and a
read-only parser symlink in the disposable fixture. Keep missing font-asset
rejection and no-partial-write assertions intact. No recipes, scores, role
policies or production validation will change. Retain the original failed run;
rerun corrected tests and strict types without repeating unchanged browser proof
or the heavyweight 625-tuple case.

The completed serial run covers 75 package cases: 72 pass and three stale
tests fail. The third still treats 129 font-stack profiles as beyond capacity,
although the reviewed catalogue expansion raised the actual contract to 160
and current source already contains 130. Correct this boundary fixture to
accept exactly 160 and reject 161; retain its existing shape/duplicate/unsafe
input assertions. No validator limit or runtime value changes.

M1–M5 local measurement/evidence slice complete — 2026-11-06.

Resumed the interrupted verification in the recorded Oct31 design worktree, not
the IDE's Oct27 observability tree. The abandoned broad run had no completion
receipt and no remaining owned test process. Ran the package suite serially to
bound concurrent memory, retaining all 75 cases. It finished in 468.0s with 72
passes and the three stale fixture failures preserved in
/tmp/font-evidence-package-serial.log. Corrected the exact test owners, not
production validators: preserve original 80 legacy recommendations and exact
40 separate curation identities; supply real reports/captures and a read-only
fontkit link in an isolated dependency repository; test acceptance at the actual
160-stack bound and rejection at 161. Original missing-asset/error/no-partial-
write assertions remain. Strict typing caught an overly narrow inferred Set
element type; explicit Set<string> fixes only compile-time membership checking.

All three corrected cases passed together, then passed again after narrow
preparation (14.3s, /tmp/font-evidence-corrected-post-preparation.log). The other
72 cases' runtime inputs/assertions were unchanged. This is combined regression
evidence, not a claim that a subsequent single all-75 run or registered whole-
impact CI gate was executed. No unchanged full browser profile matrix repeated.

Final strict package typecheck passed; generated freshness reports zero writes.
All eight new geometry/evidence tests passed in the package run. Five package
boundaries pass. Eighteen Chromium cases pass in 1.3m: two new evidence flows
and sixteen affected font-assessment/loading/keyboard/narrow/enlarged RTL cases.
Both actual localhost development and built-bundle previews passed exact WOFF2
200/SHA, twelve endpoint rows, selected-font switching, structural support,
evidence-basis identity, containment and no page-error smoke checks. Production
capture /tmp/font-evidence-production.png was visually inspected. Each smoke
used an isolated browser context; no user browser data or voting responses were
read or written. Temporary production port 5183 was stopped gracefully.

The live Vite server is retained on http://localhost:5173.
Review: http://localhost:5173/typography?view=fonts&font=zen-dots.
Scroll below the isolated specimen to Measured facts & evidence-backed
directions. Zen Dots has documented futuristic intent; Quantico has corroborated
straight-line construction but unsupported futuristic intent; Inter is outside
this nine-font batch and stays explicitly unmeasured. These are evidence checks,
not a request for the owner's expert validation. Stop a foreground local server
with Ctrl+C; restart from this worktree using npm run design:dev.

Integrity: all fifteen pre-existing generated files and canonical ratings source
remain byte-identical; only the sixteenth font-evidence module is added.
Current evidence basis is
17d28a9ee4398bb04dc78a00018719d72ed9060822c2be17547d3f5e9a1ccfa7.
Nine measurements / 108 endpoint results: six documented-intent, thirteen
context-only and 89 unsupported. Assessor confidence remains 12 high, 96 medium,
zero low; 111 families remain unassessed. No 70%-high claim, exact psychological
percentage, calibrated matcher, role override or automatic profile change.
The current pipeline documents and measures evidence; source facts/rule
interpretations remain authored policy, not empirical perception validation.

Preparation passed eight scoped headers plus process/command checks and produced
a selector plan. Correction preparation covered only changed test owners.
Whitespace and 151 relative documentation links passed across the original 31
scoped files; final scoped review also includes the corrected brand-profile test.
README skill kept the handoff's exact commands, actual input/result examples and
unknowns distinct from future work. No dormant RAG, provider, remote CI,
deployment, staging, commit, push or observability adoption was performed.
The previously recorded chat diagnostic exception remains bounded.

Additional logs: /tmp/font-evidence-{browser-resume,boundaries-resume,
preview-smoke,freshness-final,typecheck-corrections-final,correction-preparation,
resume-preparation}.log. Initial failed outcomes remain available separately;
none was relabelled as a pass.

## Keep automated evidence behind the scenes — 2026-11-06

User requests an explanation of unsupported/context-only and removal of that
section from the typography preview. Scope: remove the entire automated
measurement/intent/provenance panel and its browser import, not merely collapse
or CSS-hide it. Preserve specimens, existing authored ratings, role suitability,
all generated evidence, extraction/rules/source checks and data contracts.
Update only the affected preview tests and current UI descriptions.

No new diagnostic predicate, failure path, storage or transport is introduced.
The existing chat diagnostic exception remains bounded. Browser proof must show
the panel and provenance absent from the DOM for assessed and unassessed fonts,
while actual font loading, old ratings and switching remain intact. Build the
preview, then use scoped preparation and the changed browser scenarios; no full
package or legacy matrix rerun. Verification is pending until recorded below.

Completed: the automated measurement/intent/provenance section is removed from
the preview DOM and its fontEvidence import is gone from the component. The
build pipeline, source records, public evidence export, rules and backend tests
remain unchanged. Existing specimens, authored ratings, role suitability and
original review disclosure are retained.

Strict preview typecheck/production build passed. Five focused Chromium cases
passed in 14.9s: absent internal panel/provenance, actual selected fonts and old
ratings, assessed/unassessed switching, Caveat's retained assessment, keyboard
behaviour and 320px enlarged RTL containment. No full package/legacy matrix
rerun. Eight scoped files and 137 relative links pass whitespace/link review.
README skill kept only current preview descriptions in sync; historical evidence
records remain historical. Logs: /tmp/font-evidence-hide-{preview-build,
preparation,browser}.log. Live review still returns HTTP 200:
http://localhost:5173/typography?view=fonts&font=caveat.
No rating/confidence, recipe, dependency, storage, diagnostic, Git or provider
change; no empirical accuracy claim or owner-as-judge gate introduced.

## Bounded semantic matcher prototype — 2026-11-06

User approves a local FontCLIP-versus-feature-baseline experiment for era and
tone, not a rewrite of production ratings. Owner: scripts/03.product/design/
font-matcher-prototype; durable protocol/results under docs/03.product/design/.
Runtime/model/renders live only in ignored .cache/font-matcher-prototype in this
recorded worktree, not RAM-backed /tmp. No production package/API/generated
export/preview or existing score changes until the predeclared gate passes.

Before model outputs: freeze neutral specimen copy, prompts, family identities,
source-backed reference pairs, feature equations and per-endpoint gates. Use
existing bundled normal faces only. Fonts not covered by an independent reference
stay evaluation-unknown, not negative or neutral. Designer intent agreement is
not audience perception accuracy; serious cannot be inferred from non-playful.
No fitting on these cases: first run is an untouched feasibility test. Reuse after
inspection counts as development, not a fresh holdout. Unknown training-family
overlap prevents an unseen-to-pretraining claim. Scores are similarities, not
percentages/probabilities. Preserve role restrictions and no owner-as-judge gate.

Bootstrap choice (before executable edits): verified uv 0.13.7 standalone
Linux binary (release SHA c5221ff41b7892bfc223543883600125f6a47fe845093e0f5bdff4f359196d83),
managed supported Python 3.11 and pinned CPU-only PyTorch/NumPy/Pillow/tokenizer
requirements, with exact resolved versions/hash lock recorded. No system install,
shell profile changes, setup_data.py, training dataset, VPT, vector optimizer,
unsafe pickle/JIT load, Gradio/public server or remote publication. FontCLIP
source pin 3d4c6af01f668800d8e4f9f4f753d29c74dad252; author confirms the linked
checkpoint MIT in upstream issue 13 (2026-09-20). Use MIT OpenAI CLIP inference
with mathematically folded text LoRA, not the mixed-licence ExCLIP/VPT class.
Checkpoint SHA and exact loading-key/shape validation required before inference.

Diagnostic inventory: closed safe error codes for malformed/frozen inputs,
asset/source/checkpoint hash mismatch, unavailable tools, invalid tensor keys/
shape/nonfinite values, incomplete predictions and output confinement. Consumers
are local CLI and offline tests only; fail before output on invalid input; never
emit raw exception/source/model contents as diagnostics. Local bootstrap network
errors stay command evidence. The chat's explicit diagnostic-adoption exception
continues; no observability-tree copying or claim of the missing diagnostic gate.

Proof: isolated protocol/ranking/integrity/error tests and actual pinned CPU
inference comparison. Register the offline test command; do not make a model
network download part of normal CI. No unchanged full design browser/package
matrix. Results, including no-go/incomplete endpoints, are required before
handoff. README skill applies to the scoped command guide.

## Semantic matcher first run completed — 2026-11-06

Completed the frozen local CPU experiment and an exact deterministic repeat.
Durable evidence: docs/03.product/design/font-personality/
font-matcher-first-run.v1.json includes all 96 per-copy similarities, 48 aggregate
scores, specimen/asset hashes, geometry features, source/checkpoint identities,
runtime versions and the unmodified evaluator result. The frozen protocol,
reference answers and gates were not changed after inspecting predictions.

| Endpoint | Reference/comparator agreement | Outline baseline | Top-three known-reference hits | Copy top-three Jaccard |
| --- | --- | --- | --- | --- |
| Historical | 5/9 (55.6%) | 8/9 (88.9%) | 1/3 | 1.0 |
| Futuristic | 5/9 (55.6%) | 8/9 (88.9%) | 1/3 | 1.0 |
| Playful | 9/9 (100%) | 3/9 (33.3%) | 0/3 | 0.5 |
| Serious | Not evaluated: zero references | Not evaluated | Not evaluated | 1.0 |

These percentages count the nine fixed reference/comparator ordering checks;
the pairs share families and are not nine independent participants or trials.
They are not font-fit percentages, calibrated confidence or audience accuracy.
Unlabelled candidates are not negatives, so top-three reference hits are not
a complete judgment of all other candidates' actual personalities.

The playful pairwise screening condition technically passes, but none of its
top-three retrievals is a known playful reference: Zen Dots, Uncial Antiqua and
Audiowide rank highest. This reveals an insufficient screening criterion, not
permission to claim a good playful recommender. Both era directions are worse
than the simple baseline. Serious and broader family generalisation remain
uncovered. Decision: NO-GO for production integration; no existing ratings,
confidence, recipes, role restrictions, generated design exports or preview
surfaces changed. No owner-as-judge prerequisite.

Recovery evidence: the earlier renderer accidentally wrapped a fixed specimen
line, so explicit nonwrapping rows corrected the renderer while retaining its
clipping check. Checkpoint storage contains 291 fp16 and 107 fp32 finite tensors;
the CPU adapter now explicitly converts those admitted formats to fp32 before
strict key/shape loading and LoRA folding. No weight/source/prompt substitution,
unsafe loading or fitting. The successful resumed inference and separate repeat
both finish with zero numerical difference. Logs are retained under ignored
.cache/font-matcher-prototype, not ephemeral /tmp. Earlier /tmp logs did not
survive the environment interruption and are not claimed as current files.

Eleven offline tests plus two CPU adapter-equivalence tests pass on the resumed
implementation. The algebra tests do not establish complete end-to-end parity
with upstream inference; that is the next diagnostic prerequisite before tuning
prompts or enlarging the batch. A new evaluation protocol should also gate actual
retrieval quality and admit positive Serious references before any broader claim.
Do not retrospectively tighten the frozen gates or treat inspected cases as a
new untouched holdout. No broad unchanged design/browser/provider matrix run.

Final proof: all 12 offline tests (including saved-result replay) and both CPU
adapter tests pass. Scoped preparation passes 11 artifact headers and the process/
command checks, with no selector findings. Preparation is planning, not execution
of the broad legacy/provider checks; no full-impact CI receipt is claimed.
Whitespace and JSON parsing pass after final record cleanup. Inference source
bytes still match the hash captured with the first predictions. The existing
chat diagnostic exception remains bounded; no Git or provider action occurred.

## Simplify font assessment to informed design judgment — 2026-11-06

User authorizes removing unnecessary experimental/classification logic and using
repeatable agent typographic assessment, not audience-probability prediction.
This is a cleanup/method change, not font backfill or a new runtime ranker.
Preserve all 120 assets, nine assessments and captures, twelve score anchors,
five role decisions, 13 treatments/39 pairings, provider APIs and current preview.
No changes to existing scores/confidence, recipes or stored comparison responses.

Remove the uncommitted FontCLIP runnable prototype/check registration and the
automatic endpoint-intent classifier/source-hash gate from normal generation.
Retain the negative run result and frozen research inputs as archived data.
Remove the unpublished fontEvidence export/schema/types/generated module and its
dedicated commands; preserve the other fifteen generated outputs byte-for-byte.
Keep outline measurements as an optional private utility, without semantic
classification, normal token-build dependency or public generated export.
Preserve primary source facts as archived research; author/source URLs and actual
specimens remain part of normal qualitative assessment. Exact HTTP response hashes,
model inference, empirical benchmarks, owner voting and percentage confidence
targets are not prerequisites for a design recommendation.

Affected owners: assessment workflow, existing calibration-method path (retained
as practical recommendation guidance), template and narrowly related guides;
generator/entry point, removed checks/commands and geometry-only tests. Existing
font validity, capability, role, source/capture identity and missing-versus-zero
checks remain. The current collection/source schema, brief/rubric interpretation
and existing evidence hashes are unchanged. Diagnostic inventory removes unused
font-evidence codes and retains a bounded font-geometry.metric for optional
measurement failures. No newer observability adoption; recorded exception remains.

Safety: all executable deletion targets are this chat's untracked additions,
not committed migration surfaces. Back up exact targets under ignored
.cache/design-simplification-2026-11-06 before apply_patch removal; historical
session/tracker entries stay intact and this note supersedes their active advice.
Do not remove model/runtime cache recursively or erase unrelated work/user data.
Archived experiment code remains recoverable in the local backup; raw result
and frozen protocol/references/admission remain durable repo research.

Proof plan: strict package/preview builds, freshness plus protected-output hashes,
targeted font-personality, art-direction, asset, geometry and boundary checks;
affected assessment browser flows only if browser runtime permits. No unchanged
whole profile matrix, provider/CI, staging, commit or push. README skill keeps
changed public surfaces/commands and the non-implemented matcher boundary honest.

Cleanup complete — 2026-11-06.

Removed the runnable FontCLIP prototype, its check definition/impact mapping,
automatic endpoint-intent rules, evidence source/hash validator, coupled build
pipeline, unpublished fontEvidence API/types/generated module, two dedicated
commands and their classification tests. Removed four stale compiled research
files after backing them up. The package manager removed the unused fontkit
dependency and its eleven now-unused transitive packages; no font family was
removed. Model/runtime caches and existing browser-local comparison data were
not deleted.

Frozen source facts, model protocol/references/admission and the existing failed
run result remain under docs/03.product/design/font-personality as explicitly
retired research. The removed source and compiled files are recoverable under
.cache/design-simplification-2026-11-06. This local backup is ignored, not a new
runtime/code owner.

The assessment workflow/practical method/template now directly guide agent
typographic judgment from knowledge, actual specimens, primary descriptions and
named contrasts. All twelve extremes still need independent explained ratings,
with five separate role decisions and explicit conflicts. Source adjectives for
every axis, exact HTTP-byte hashes, a trained model, an independent audience study,
owner voting and a high-confidence quota are no longer ordinary assessment gates.
Scientific-probability claims remain prohibited without appropriate evidence.
The existing historical calibration-method filename is retained to preserve
links; no committed namespace migration or historical-log rewrite occurred.

Optional geometry is now a parser-independent private utility with pure tests.
It has no classifier, public export or normal-generation dependency. A new test
guards that separation. Existing collection coverage, anchored/unknown scores,
asset/context identity, real report/capture checks, capabilities and safe errors
remain enforced. The anonymous comparison tool is retained only as optional
legacy functionality; it is not a recommendation prerequisite.

Verification: strict package compilation and all source/test types pass; actual
preview typecheck/production build passes. Sixteen affected tests pass serially
in 77.1s, including all eight collection tests, geometry/isolation, preserved
generation, capability/asset safety and no-partial-write cases. Five rebuilt
package boundaries pass. Two affected Chromium/dev-preview cases pass in 14.0s,
with actual fonts, prior scores, assessed/unassessed switching and no technical
panel. Chromium's three missing distro prerequisites were unpacked only in
the task cache (libnspr4 2:4.38.2-1ubuntu1, libnss3 2:3.120-1ubuntu2.2,
libasound2t64 1.2.15.3-1ubuntu1.1); no system installation or global config.

All fifteen retained generated artifacts match their pre-cleanup SHA values;
the authored assessment JSON is byte-identical. No font/score/confidence/recipe
backfill or new profile ranker is claimed. Generated freshness reports zero
writes. Two hundred scoped relative links pass. Scoped preparation passes twelve
artifact headers and process/command checks with zero findings; it produces
a plan, not a full-impact execution receipt. Post-preparation geometry, freshness
and boundary logs are retained beside the other local logs. No unchanged full
profile matrix, provider/CI checks, dormant RAG, staging, commit or push was run.
The chat's diagnostic exception remains bounded.

README skill kept the changed public exports/commands and current/future limits
aligned with source; source/reader review was performed as well as link checks.
Logs and recoverable files: .cache/design-simplification-2026-11-06.

## Full 120-family assessment backfill authorized — 2026-11-06

User explicitly authorizes assessing all 120 existing bundled families using
the practical method: typographic knowledge, actual specimens, primary sources,
twelve independent fit judgments and five separate role decisions. Work through
twelve bounded ten-family batches, with visual comparison sheets and a changed-copy
second inspection. Review the existing nine for consistency; preserve all prior
decisions/captures in history before updating their canonical records.

No new font installation, profile ranker, pairing rewrite, model/classifier,
confidence quota, audience study or owner-expert approval. Existing assets, six
axis definitions, rubric anchors, global context/specimen and 39 treatments stay
unchanged. Use actual supported normal weight (400 where available; otherwise
the registered native weight, including UnifrakturCook 700). Do not synthesize
missing styles or transfer a default-instance rating to other variations.

Outputs: all 120 canonical records, source/capture/report evidence, dated
per-family reports and discoverable batch summary. Preserve the existing
evidence contract, validate before generation and keep old snapshots. Browser
automation is a bounded capture helper in ignored task cache, not a new runtime
classification system. Source downloads support reading primary descriptions,
not an exact-response-hash recommendation gate.

Scope/diagnostic inventory before writes: data/report backfill; safe existing
personality coverage/capability/stale/evidence checks remain. Capture/source
failures block that font only and stay explicit, never fabricated evidence.
No new runtime diagnostics or transport; the recorded diagnostic exception
remains bounded. Likely connected test/docs changes replace nine-reviewed/111-
pending assumptions with complete coverage while preserving synthetic unknown/
draft rejection tests. Any small preview wording update must retain authored-
judgment limits and role behavior.

Verification: actual font loading/capture hashes, all 1,440 endpoint and 600 role
entries, role/capability/source integrity, current source tests and generated
freshness; strict package/preview build and focused browser assessment switching.
Do not repeat the full legacy profile matrix per batch. Record actual batch
progress and final coverage here; the task is not complete until all 120 are
reviewed or a concrete per-font blocker is disclosed. No commit/push authority.

## Full collection connected to preview — 2026-11-06

- [x] Review actual baseline and changed-copy specimens for all 120 bundled families.
- [x] Publish the 111 explicitly authored drafts; retain all twelve scores/confidences
  and five role decisions for the existing nine. Preserve the pre-backfill collection
  and 18 old PNGs. The duplicate in-tree archive was removed on 2026-11-29;
  Git history retains the original bytes.
- [x] Store 120 dated reports and 240 current verified captures; index all twelve
  ten-family batches in collection-review-2026-11-06.md.
- [x] Keep actual normal 400 requests except native UnifrakturCook 700. No asset,
  variation, brief, shared specimen, pairing recipe or automatic matcher changes.
- [x] Support the assessed family's official Google METADATA.pb when its usual
  description is absent (five families); reject other family folders, arbitrary
  paths/domains and query suffixes. Reports name separate author-project sources.
- [x] Generate the complete public fontPersonality value, compile the package and
  update preview coverage/copy without exposing retired technical internals.
- [x] Package compile/typecheck, preview production build, ten focused collection
  tests, five package boundaries and 129 Chromium assessment/interaction cases pass.
  All 120 actual loaded faces and displayed twelve-row judgments were checked.
  Browser run: 2.5 minutes; no unchanged legacy profile matrix was run.
- [x] Final scoped lifecycle/header/link/freshness review and handoff.

Current coverage: 120 reviewed, zero pending; 1,440 endpoint judgments and 600
separate role decisions. Dated confidence inventory: 578 high, 862 medium, zero
low. This is assessor confidence, not calibrated accuracy or a quota result.
Normal generation updated only font-personality.ts of the fifteen artifacts.
The production build passes with a chunk-size warning for the lazy assessment
module (~906kB uncompressed, ~90kB gzip); font files still load on demand.
Readonly source/generated boundaries and synthetic null/draft/unsafe/stale tests
are retained. Earlier pilot audit counts remain historical rather than overwritten.
README skill aligned the public example, coverage, reports and future-ranker limits
with source. Preview is running at http://localhost:5185/typography?view=fonts.

Closeout: scoped preparation passes 130 artifact headers and process/command
checks; selector reports planned with zero findings, not a whole-CI execution
receipt. The first directory-form preparation attempt was rejected because that
mode requires file paths; the corrected explicit-file run passes. All 838 scoped
relative links resolve; whitespace checks pass. Generated freshness passes with
zero writes. Live review server confirms 120/0 coverage, Orbitron Futuristic
100/100 and native UnifrakturCook 700. All requested assessment wiring is ready
for review; this does not implement profile ranking. No commit or push occurred.

## Catalogue expansion from 120 to 240 — authorized 2026-11-06

User requests 120 additional freely usable families and the same complete
assessment exercise. Preserve all 120 existing font records, scores, evidence
and 39 treatment recipes. No automatic profile ranker or recipe reassignment.

- [x] Research 120 distinct additional families spanning historical, engineered,
  playful, handwritten/formal script and readable product/editorial directions.
  Check primary descriptions, exact installed OFL notices and native capabilities.
- [x] Extend the existing bounded catalogue/stack/assessment contracts to 256
  entries (243 catalogue records, 250 stacks), with overflow rejection tests.
  Retain versioned unpublished source formats and safe errors; no unbounded lists.
- [x] Install exact pinned Fontsource dependencies; register original Latin
  normal faces, fallback stacks and required discovery metadata. Do not synthesize
  missing weights/styles. Prefer variable packages where compatible; admit static
  faces at actual supported weights otherwise. No CDN/font repair during builds.
- [x] Capture and inspect each new face twice with baseline and changed neutral
  copy at the existing five role sizes. Assess all twelve independent endpoints
  and five role limits with font-specific reasoning, sources and dated reports.
- [x] Generate and wire the complete 240-family collection into the existing
  inspector. Keep unknown states valid for future additions, and preserve old data.
- [x] Verify affected validators, assets/licences, deterministic generation,
  package/preview compilation, actual loading and displayed assessments. Do not
  rerun the unchanged full legacy profile matrix after every batch.
- [x] Update counts, report indexes, session and preview review instructions.

Scope/diagnostic inventory: existing dependency/asset/capability/coverage/source/
evidence/overflow predicates remain owners, with capacity constants extended and
tested. New data and assessments use the same error families; no transport or
new diagnostic runtime is introduced. The chat's approved diagnostic exception
continues. Catalogue admission and practical assessment workflows govern this
extension; missing native assets/licence/source/loaded evidence block that family.
New files stay under the established design source and report homes. No staging,
commit, push, provider or system-package installation authorization is inferred.

Completion evidence: the [240-family expansion report](../../../../../docs/03.product/design/font-personality/collection-expansion-240-2026-11-06.md#completed-verification--2026-11-06) records the 249 confirmed assessment/evidence cases, 49 confirmed delivery cases, unit/type/build/freshness proof and retained failure/recovery history. All 240 families are selectable in Font assessments view; original 120 records and 39 coordinated recipes remain unchanged. No automatic profile ranking is implemented.

## Genre and setting spectra — definition-first slice, 2026-11-06

User approves defining Fantasy / Sci-fi, Horror / Romantic and Rural / Urban
before applying them across the collection. This slice authors precise proposed
definitions, five positions per axis, six distinct endpoint briefs, contrasting
actual font specimens and counterexamples. It does not migrate the live six-axis
contract or backfill 1,440 new judgments yet. Definition approval is product
direction, not a required owner-expert assessment or scientific validation.

- [x] Draft the three questions, fifteen positions, positive endpoint cues,
  overlap limits and role/future-subset guidance in the owning draft standard.
- [x] Reinspect actual baseline/changed-copy specimens for two candidates per
  endpoint; read primary descriptions, name contrasts and record weak references.
- [x] Publish the six-endpoint reference review with real evidence links and
  current preview links, without inventing new fit scores or approved pairings.
- [x] Record the later migration's affected sources, contracts, evidence binding,
  preview/recipe coverage and checks; preserve all current runtime/data values.
- [x] Verify metadata/process/navigation, specimen integrity/loading and unchanged
  runtime fingerprints; update the existing discovery links and session record.

Scope and diagnostics: prose, reports and current-font inspection only. No new
runtime predicates, diagnostics, public exports, dependency installation, source
schema, generator output or canonical assessment values change. The existing
assessment and change-harness workflows govern this bounded definition slice.
No full browser/profile regression, new statistical gate, owner vote, FontCLIP,
ranking, automatic theme generation, commit or push is implied.

Definition owner: [genre and setting draft](../../standards/genre-and-setting-spectra.v1.md).
Evidence: [six-endpoint reference review](../../../../../docs/03.product/design/font-personality/genre-and-setting-reference-review-2026-11-06.md).

Definition slice complete: all 36 cited capture hashes and eighteen current
loaded instances verified; both copy passes visually inspected. Seven scoped
metadata/process/command checks pass, full metadata passes 1,721 artifacts,
119 relative links and whitespace pass. All 130 runtime/config/generated inputs
retain their pre-slice fingerprint. No canonical assessment or preview control
changed. These checks establish documentation/evidence integrity, not audience
validation or an implemented nine-axis system.

### Nine-axis implementation inventory — authorized after definition review

- [x] Migrate the art-direction axes/references JSON and art-direction schema/
  generated/public types to an explicit nine-axis revision. Keep the old twelve
  endpoints and IDs stable; added world/atmosphere/setting references must not
  pretend to resolve through the four-axis legacy comparison bridge.
- [x] Preserve the current v1 assessment collection, report/capture identities
  and scores. Introduce the eighteen-endpoint contract with explicit brief and
  rubric handling, applicability review of retained era/other judgments and
  complete draft/unknown states; no basis-hash substitution to bypass review.
- [x] Assess six new endpoints per actual instance across all 240 families:
  1,440 new explained judgments. Keep existing role restrictions independent;
  resolve counterevidence and named regional limits without confidence quotas.
- [x] Add six single-extreme reference treatments beside the existing thirteen.
  Retaining three options per direction means eighteen new coordinated recipes,
  each separately inspected with reading/interface companions and native faces.
- [x] Update calibration schema/compiler, generator, closed provider IDs/CSS,
  preview controls and inspector from the public generated metadata. Preserve
  existing 39 provider selections, ordinary design resets and the legacy engine.
- [x] Update guides and affected focused units/browser cases for 9 axes,
  45 positions, 19 references, 18 endpoints and 240 records. Prove safe rejection,
  version/freshness/evidence boundaries, actual loading, display and containment.

The completion record below establishes these connected migration tasks.
Definition feedback sets intended product direction, not a required
expert-voting process.

### Nine-axis implementation authorized — 2026-11-06

User approves executing the migration inventory above. Preserve the v2 brief,
v1 collection and prior reports before editing. The new source versions are
art-direction v3 / brief 3, calibration v3 and personality v2 / rubric 1.
Keeping rubric 1 preserves the existing independent 0/25/50/75/100 fit anchors;
it does not declare the new endpoints previously assessed.

Predicate/consumer inventory before code: art-direction.schema owns exact source
versions, nine ordered axes, 45 positions, 19 unique single-extreme references
and the four-axis bridge boundary. calibration.schema owns 19 complete records,
57 native-capability-checked treatments and the separate reading/interface limits.
font-personality.schema owns eighteen exact independent endpoints, 240-family
coverage, unknown/draft/reviewed states and instance/brief/context/specimen
freshness; verifyPersonalityEvidence retains hash/path/report checks. Generator
validation still precedes all fifteen output writes. Generated metadata feeds
closed provider IDs and the preview's dropdown, sliders and inspector. Existing
safe error families and the chat's recorded diagnostic exception remain in use;
no new transport or diagnostic framework is introduced.

Applicability review must inspect the actual two copy passes for each unchanged
face, keep all old twelve judgments and five role decisions byte-for-byte in
their fields, and explain new narrative/environmental associations separately.
Archive and preservation tests make that retention inspectable. The old six
axis definitions and all 39 old treatment records remain unchanged. Focused
schema/type/build/evidence/browser checks cover this migration; unchanged font
assets, grid and full legacy 625-profile matrix are not rerun per assessment batch.

README inventory is limited to current counts, schema/field guides, assessment
and preview instructions and discovery links. No automatic ranking, mixed-axis
recipes, new families, commits, staging, push or owner-expert voting is authorized.

### Nine-axis implementation complete — 2026-11-06

The [migration report](../../../../../docs/03.product/design/font-personality/nine-axis-migration-2026-11-06.md)
records the v3/brief3 and v2-personality migration, all 1,440 new judgments,
240 applicability reviews and eighteen new paired treatments. All old twelve
match objects, five role decisions, face/capture identities and 39 recipes are
preserved. Nine axes, 45 definitions, nineteen directions and 57 selections are
implemented; mixed/leaning recipe generation and automatic ranking are not.

Focused proof: 44 unit cases, five package-boundary cases, package/preview types
and production build pass; generated freshness changes zero outputs. The four
affected browser files have 378 unique expected cases with individual recorded
passes, reconciled against current test discovery (96 unchanged-file cases plus
282 continuation cases). The continuation was terminated after its final case
but before its runner summary; its exit 143 is not a successful full-run receipt.
The terminal recovery case was separately rerun and exited cleanly, 1/1 passing.
An initial occupied-port retry and its log are retained. No interrupted or failed
case is counted as a pass and no whole legacy 625-profile run is claimed.

All eighteen new paired compositions were visually inspected, with actual
native-role delivery and narrow/RTL/enlarged containment recorded in the
[capture manifest](../../../../../docs/03.product/design/font-personality/nine-axis-pairing-captures-2026-11-06.json).
Full metadata checks pass 1,722 artifacts; the scoped document check passes
2,726 relative links across 254 files. README guidance keeps current counts,
legacy limits and manual review steps aligned with source. The large lazy
assessment-chunk warning remains future performance work. The existing chat
diagnostic exception remains explicit; no compliance claim, Git operation,
installation or deployment is implied.

### Assessment-based candidates and pairing breadth — authorized 2026-11-06

User approves connecting the assessed catalogue to suggestions, expanding
functional eligibility where supported and adding genuinely different pairings.
Baseline: 240 assessed families, 57 recipes, 75 used families / 165 unused.
Keep all existing choices, scores, assets, legacy profiles and grid unchanged.

- [x] Add a pure public single-endpoint candidate query over the validated
  collection and actual assets. Require reviewed, supported, exact native role
  instances; exclude restricted/unknown/stale/unsupported faces by default.
  An explicit short-large display mode may include restricted brand/banner
  faces with their observed conditions, never restricted functional roles. Sort authored
  fit descending then stable font ID, with no confidence multiplier, invented
  percentage, mixed-axis distance or automatic pairing claim. Show all other
  endpoint judgments and cross-axis caveats, not a hidden neutrality assumption.
- [x] Migrate calibration to explicit v4 with 2..7 complete alternatives per
  direction. Preserve old 57 choices with legacy curated capability checks;
  newly named alternatives require assessed-instance support for every role;
  restricted display requires an explicit short-large-display usage declaration
  and paired review, never an implicit permission for prose or controls.
  New functional families enter through reviewed exact-face evidence rather
  than adding names to another hand-maintained allowlist.
- [x] Author two additional coordinated choices per direction (95 total),
  varying display construction and functional companions, with specific
  rationale/watch-outs. Capture and inspect all 38 additions together; individual
  font ratings do not establish pairing compatibility.
- [x] Add a lazy candidate-browser view, endpoint/role/minimum-fit controls,
  visible reasons/confidence/secondary signals, actual-specimen links and
  catalogue/recipe coverage. Remove the preview's fixed three-choice index.
- [x] Add focused query, eligibility, preservation, compiler/provider and
  browser checks; update source-backed guides, tracker and live review URL.

Predicate inventory before executable edits: query shape/endpoint/role/fit
anchors return a fixed safe candidates.query result without echoing input.
Eligibility checks review/evaluated role/state/version/weight/style/asset SHA;
unknown fit never becomes zero. Existing calibration shape/reference/capability
errors own schema version, alternative bounds, native support and role limits.
Generator validation precedes all output writes. Public consumers use generated
metadata/closed IDs, never raw JSON or arbitrary inline token overrides. Affected
surfaces are types/eligibility/query, calibration validator/build/compiler,
generated calibration IDs/metadata/CSS, workbench/candidate view and their tests.
The session's diagnostic exception remains explicit; no core dependency, commit,
push or deployment is authorized. The user subsequently permits additional font
families if genuine gaps require them; no installation is needed for this slice.

The assessment standard owns query semantics. Focused proof covers this change,
not the unchanged 625-profile matrix or a repeated 240-font assessment exercise.

Completion: the [candidate/pairing review](../../../../../docs/03.product/design/font-personality/candidate-pairing-review-2026-11-06.md)
records 95 recipes / 160 used families, 34 focused units, five boundaries,
package/preview types/builds, zero-update freshness and 78 focused browser cases
in clean runs (77+1). All 38 actual paired display/functional captures were
inspected; native role metrics, 101 delivered face hashes and narrow/RTL/enlarged
containment are bound in its linked manifest. The previous 57 choices are exactly
preserved. Existing scores, collection, assets and legacy engine remain unchanged;
no new families, mixed-profile matcher, automatic pairing or owner-expert gate.
README guidance supplies the source-backed API and manual review walkthrough.
Preview: http://localhost:5185/typography?view=candidates.

### Local font experiments and collapsible spectra — authorized 2026-11-06

User requests a collapsible slider panel and top-right chevron menus to try
eligible fonts starting from an existing pairing. Interpret main as paragraph/
body text, including its lists and inline-style specimen. Keep other semantic
roles independent, and leave code fixed to the existing monospace recipe.

- [x] Collapse Brand spectra by default using a native disclosure; preserve
  values and keyboard behavior when reopened or the sidebar is hidden.
- [x] Add lazy per-role font menus for brand/banner, title, eyebrow, subtitle,
  paragraph, quote, caption/helper and h1..h6. Use the existing assessed query,
  native instances and explicit conditioned display, not another font allowlist.
- [x] Apply local preview-only semantic CSS-variable experiments inside the
  existing provider. Keep other roles, sizes, content and source pairing intact;
  expose computed labels, actual loading, per-role/all restore and honest
  unsaved/unreviewed state. Pairing/direction changes clear experiments.
- [x] Prove role filtering, independent combined changes, restoration, failure
  handling, keyboard disclosures and narrow/RTL/enlarged containment; update
  the preview guide and return a verified live URL.

Predicate/consumer inventory: semantic role mapping is closed to generated
typography roles except code; title/h1..h6 use heading eligibility, eyebrow/
caption/helper use interface, body/subtitle/quote use reading. Menu selections
must be present in the current eligible result before a change is accepted;
unknown/forged options cannot introduce raw CSS or unsupported faces. Neutral
has no invented fit score: show eligible fonts alphabetically. Other directions
sort existing authored fit without excluding quieter functional companions.
Restricted brand/banner remains opt-in with conditions. Public provider API,
token generator, assets, assessments and all 95 saved recipes stay unchanged.
Inspector-only styles are allowed by the typography standard, not product APIs.
Affected consumers are workbench state/metrics/loading, lazy role menu, preview
CSS and focused browser tests. Existing diagnostic exception remains explicit;
no new dependency, font install, core mutation, commit or deployment.

Completion: package compile and preview TypeScript/production build pass.
Scoped verification preparation passes, then all45 browser cases pass in one
clean serial run: ten new menu/disclosure cases plus35 existing workbench cases.
Proof includes exact query options/native faces, combined isolated edits, shared
body/list treatment, restricted opt-in/reopen/removal, forged-option rejection,
restore/reset/view retention, actual font failure/recovery and keyboard behavior.
Desktop and320px open-menu captures plus200% RTL captures were visually inspected;
no horizontal document overflow. Existing768px specimen containment also passes.
The current Playwright config serves isolated Vite development on5178; production
build success is separate, not production-bundle browser execution or full CI.
Existing large lazy assessment-data chunk warning remains unchanged.

The preview README now explains use, eligibility, restoration, local-only state
and deliberate limits. All30 relative file links resolve; scoped metadata,
source/prose review and whitespace checks pass. Cache evidence is under
.cache/font-role-menus-2026-11-06. Live5185 probe returns HTTP200, collapsed spectra,
Brand Modak40px/400 with unchanged Banner Inter64px/500, ready native fonts and
zero page errors in Chromium156.0.8078.4. The server remains running at
http://localhost:5185/typography. No saved recipe, assessment, asset or public
provider API changed; no commit, install or deployment. Human visual approval
of newly tried combinations is not claimed.

Follow-up authorized 2026-11-06: restrict menu alternatives to the registered
direction's spectra, hide explanation/conditions behind a closed Details
disclosure, and make Heading1 the single font control inherited by H1..H6.
Title remains independent; H2..H6 keep labels but no chevrons. Predicate change:
derive the active endpoint from the registered reference's coordinates and use
the existing strong-match75/100 default plus role eligibility. Keep empty sets
empty and preserve Starting pairing. Neutral has no measured endpoint; constrain
its choices to role fonts in its five registered recipes rather than fabricate
a neutral score or show the full catalogue. Unsupported mixed references do not
fall back to an arbitrary endpoint. Restoring H1 clears all six heading overrides;
other roles and heading sizes/spacing stay intact. Compact notice remains honest
about unsaved/unreviewed state. Update focused proof/docs; no shared contract,
assessment, asset or recipe changes. The preceding45-pass receipt is historical
for the first UI version, not proof of this follow-up.

Follow-up complete: preview TypeScript/production build passes after correcting
the local heading-array literal inference (initial failed build log retained).
Scoped preparation passes. All15 affected browser cases pass in a clean1.4minute
serial run:11 font-menu/disclosure cases plus core specimen and three responsive
cases. Exact direction/role filtering, neutral registry-only options, no-match
emptiness, rejection of an otherwise reading-eligible but unregistered neutral
font, collapsed descriptive text, restricted opt-in, H1-to-H6 inheritance with
unchanged level sizes/leading and group restoration are covered. This smaller
rerun supersedes the first menu behavior; unchanged catalogue/recipe/matrix
suites were not repeated. Four new compact-menu desktop/narrow/200%RTL captures
and the actual live direction-matched preview were visually inspected.

Live5185 probe selects Audiowide for Futuristic Brand and Anta for Heading1;
all six heading labels report Anta at52/40/32/24/20/18px, H2..H6 menus are absent,
Details is closed, native fonts are ready and page errors are zero. All19
registered references have the expected18 single-extreme /1 neutral coordinate
shape;30 README relative file links resolve. Follow-up receipts/captures remain
in the same task cache with followup suffixes; original evidence is preserved.
Provider API, assessments, fonts and authored recipes remain unchanged.

### Retire identity typography and expose compact font navigation — 2026-11-06

Latest user refinement supersedes the dropdown request: use a compact Previous/
Next chevron pair on the existing category/name line, without a dropdown, text
or Details row. Cycle only current eligible different-family alternatives plus
the starting font; wrap both ways and disable both controls for empty sets.
Keep native button keyboard/focus behavior and expose current computed metrics.
Move restricted-Banner opt-in and role conditions into the existing collapsed
sidebar rationale; no extra specimen height. H1–H6 inheritance remains. Prior
direct-dropdown wording below records the intermediate request, not the final UI.

User approves full active Brand-role removal and corresponding harness changes,
then requests a visible font dropdown instead of each specimen chevron. The
marketing standard now owns the explicit unpublished scope-reduction migration.
No artifact paths are moved/deleted; historical brand-profile names still mean
the retained visual-direction configuration engine. No identity assets created.

- [x] Archive pre-migration source/baseline choices with hashes, including all
  removed identity decisions; preserve existing reports/captures/history.
- [x] Migrate strict source/type/schema/resolver/compiler/provider contracts to
  fifteen typography roles and four assessed roles. Preserve remaining metrics,
  IDs, all240 fonts and all4320 endpoint judgments. Regenerate owned outputs.
- [x] Remove identity from every active preview, candidate and comparison path;
  expose previous/next font buttons on the existing row-header line, without
  dropdowns or inline descriptions. Preserve filtering, loading and H1–H6 inheritance.
- [ ] Add migration preservation/rejection/type tests, update current tests and
  source-backed guides, run affected package/consumer proof and leave live preview.

Pre-edit predicate inventory: exact version/role-key rejection belongs to the
existing typography/registry/preset/profile/recipe/art-direction/calibration/
curation/personality schemas. Candidate query rejects retired role requests;
Text/Heading reject retired variants, provider emits no identity scope. Source
basis rebind is allowed only for this unchanged-evidence role projection; pinned
asset/capture checks remain mandatory. Preserve all remaining compiled variables
and recipe IDs rather than relabel old identity fonts as banner. Comparison
protocol/storage review must prevent mixing incompatible sessions. Inspection
confirmed that the frozen protocol uses only Banner/Reading, never Brand, so its
version and stored sessions remain compatible without migration. Arrow controls
accept only current eligible generated choices;
neutral and empty-match behavior remain strict. Affected owners include token
sources, public types/eligibility, schemas/resolvers/generator, provider, all
preview inspectors/protocols and their tests/guides. Existing diagnostic exception
continues; no Core, unrelated deployment, install, staging, commit or push.

Resumed verification exposed a stale comparison-unit assertion: frozen v1 has
twelve endpoint questions, not the later eighteen-endpoint catalogue. Preserve
its exact protocol/hash/storage; assert its explicit twelve IDs and their
continued membership in current axes, rather than widening the frozen protocol.
This is a test-consumer correction, not a new comparison scope or rating change.
The Banner metrics assertion also needs the existing non-normal style suffix:
Emotional uses a real italic face, and its visible metrics correctly include
italic. Assert the complete computed label, not a Brand-era normal-only label.
The candidate link test also assumed Monoton's first appearance was Urban. The
registered first Banner appearance is Maximalist; assert the real registered
target and actual Monoton face, without changing the Urban candidate query.

### Remove the anonymous-comparison page — 2026-11-06

User requests removal of the unused comparison page during verification. Scope:
remove its menu option, lazy import, view branch, page component and private CSS.
Old view=compare links fall back to coordinated pairings while retaining valid
direction/pairing parameters. Do not read, overwrite or delete browser responses.
Frozen protocol/session helpers and their unit coverage remain for legacy data,
not as a public page or assessment prerequisite. No fonts/ratings/tokens change.

Pre-edit consumer inventory: TypographyWorkbenchPage owns the exact view union,
URL fallback and rendered selection. Replace retired UI browser cases with
absence/fallback and storage-preservation assertions; update current guides.
The page/CSS/test files are untracked chat-owned additions, not committed path
migrations. Keep local recovery copies before removing the two UI source files.
Existing package verification continues against unchanged package inputs; only
the final preview build and changed consumer browser proof need refreshing.

- [x] Remove the page and menu, preserving unrelated views and saved responses.
- [ ] Update current guides and prove fallback, storage preservation and the
  affected preview consumers; leave the live preview running.
