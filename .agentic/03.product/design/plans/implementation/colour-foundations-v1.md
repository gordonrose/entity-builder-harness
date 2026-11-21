<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.plan.colour-foundations-v1
version: 1
status: active
created_on: "2026-11-08"
updated_on: "2026-11-21"
layer: 03.product
domain: design-colour
disciplines: [frontend, architecture, agentic]
kind: implementation-plan
purpose: Track the approved seed-based colour engine, catalogue, live workbench and product consumption.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.implementation
  path: .agentic/03.product/design/workflows/implement-design-system.md
-->
# Colour foundations v1

## Composer grouping and Neutral — 2026-11-19

Active scope: organise all28 existing roles exactly once into Primary, Secondary,
Accent, Neutral, Backgrounds, Surfaces, Statuses and Text. First four groups expose
their source editor; Neutral additionally appears in sidebar settings. Neutral
is optional: omission retains existing palette bytes. Explicit neutral derives
low-chroma page/raised/text/control values within existing theme/contrast bounds;
section keeps Secondary, accents/statuses keep their sources, Desert keeps warm
reading surfaces. Save/Reset/session/ZIP carry optional HEX plus existing offsets;
no repository-default or Spacing & Surfaces mutation. Add closed tone-only edits
for roles without existing named recipes. Resolve paired backgrounds before
explicit foreground edits, irrespective of input key order. Keep all26 existing
contrast checks; unavailable tones stay visible. Existing chat frontend diagnostic
exception covers new colour.invalid/closed settings predicates, not Core changes.
Proof: exact28-role grouping, legacy output preservation, Neutral and all-role
tone admission, explicit foreground precedence, session/ZIP and real browser
save/reload/theme/RTL/narrow/keyboard/axe. README scope is the additive Neutral
parameter and expanded tone roles; no unrelated documentation sweep.

Completed. Composer groups cover each of28 roles once and expose source editors
for the four families, including optional Neutral in settings. Existing palettes
retain their bytes when Neutral is omitted. New roles use default-base tone
adjustments; paired backgrounds resolve before explicit foreground adjustments.
Neutral Save/Reset/reload/Showcase and ZIP preserve its source and role offsets.
No product-default or Spacing & Surfaces source changes. Public build/preview
types,32 connected math/legacy/group/session/ZIP tests and9 ownership fixtures
pass. Five final browser flows pass, including source/role edits, invalid Neutral,
save/reload/reset/Showcase, keyboard,320px/200% RTL and all three themes. Final
raw axe reports have0 violations and0 incomplete groups in each checked theme;
manual AT/actual zoom/other browsers and prior unrelated reviews remain open.
Initial Neutral label/name failure retained; native visible-content naming fixes
the cause without weakening/excluding rules. README skill guided the focused
Neutral parameter/derivation/compatibility walkthrough; source/readability/link
review and scoped preparation/whitespace checks pass. Evidence:
/tmp/composer-groups-*; final-results.json contains raw scans/screenshots.
Live5189/colour remains available. No dependency changes, font/profile matrices,
Git action or deployment.

## Applied-role tone scales — 2026-11-19

Active scope: visual light-to-dark scales for the composer's eight Applied
colours, exact assigned/base marker, live discrete lightness steps, existing
explicit session Save/Reset and portable authoring retention. Shared generic
math lives in design-system, app owns presentation. No Surface/divider migration,
product default changes, role additions or catalogue-data rewrite in this slice.
Preserve existing string recipes and their outputs; an additive closed tone
treatment retains its base recipe/default plus integer offset, not a fixed HEX.
Resolve the theme/base first, then offset OKLCH L by .04 per step, clamp0..1 and
reuse chroma-reducing sRGB mapping. Zero preserves exact source bytes. Existing
theme bounds and26 contrast pairs determine availability, never silent repair.
Keep unavailable tones visible/labelled; paired foreground follows its background.
Offsets are per-theme. Existing frontend diagnostic exception covers the new
closed colour.invalid inputs; no Core/platform predicates or durable waiver.
Required scoped evidence: tone math/invalid and boundary cases, unchanged recipe
outputs, session/ZIP retention, preview types and actual selection/save/reset,
source/theme updates, keyboard focus, RTL/narrow growth and whole-page axe.
README scope: new tone exports, additive composer treatment shape and consumers;
other colour documentation stays unchanged. Manual AT/zoom/other-browser and
prior contrast-review items remain outstanding; no conformance claim.

Completed this composer-only slice. Shared tones.ts and the public colour entry
provide deterministic0.04 lightness steps and a compact full-range overview.
Applied colours shows eight role cards with original/applied HEX, available and
unavailable tones, fine-step controls and the existing source editor. Session
and named ZIP retain base+offset; old string recipes retain outputs. Source
changes that invalidate another offset reject visibly without mutating state.
No Spacing & Surfaces or product-default changes.

Shared build, preview types,27 focused tone/legacy-composer/session/ZIP tests and
9 ownership fixtures pass. Four final browser flows pass, including source/theme
changes, save/reset/reload/Showcase, keyboard and320px/200% RTL reflow. Raw final
three-theme axe reports have0 violations and0 incomplete groups; manual evaluation
and earlier unrelated review items remain open. Initial failures retained:
near-black8-bit quantisation exposed an invalid uniform-error test assumption;
now tested explicitly, with precise normal-range assertions retained. Also
corrected disabled-swatch test activation and a legacy test that selected the
product's already-active Pale default. Replaced ambiguous unicode-only markers
with decorative SVG plus labelled buttons, retaining earlier scan reports.
README skill guided the scoped public-export/base-offset walkthrough; source
and reading review, exact worked HEX and relative links checked. Evidence:
/tmp/composer-tones-* (reviewed-results.json includes raw scans/screenshots).
Scoped preparation and whitespace checks pass. Live5189/colour remains available.
No new dependencies, unchanged catalogue/font matrices, Git actions or deployment.

## Interactive colour composer — 2026-11-14

Banner/link follow-up: composer-only word “space” uses exact surface.page as
its text colour. When contrast against the hero is insufficient, add a small
contrast-safe backing, retaining the requested foreground rather than hiding
the word. Resolver returns actual word foreground/background/ratio metadata.
Expose existing text.link as the eighth editable role, derived from Primary
with theme-appropriate readable tones; retain underlines and existing26 role
checks. New proof covers word backing/no-backing, all themes, editable links and
source updates. Shared specimen defaults and unrelated lab pages stay unchanged.

Implemented: nine composer unit tests, colour package build, app typecheck and
whitespace checks pass. Focused browser check passed9.3s: actual banner word
matches the rendered page colour, link edits paint immediately, underlines remain,
and all three themes update correctly. Live5189 responds200. Evidence retained
under /tmp/colour-composer-word-link-*. No full regression or conformance claim.

Applied-role variants follow-up: seven Applied colours become editor buttons.
Colour-catalogue owns a closed role/source map and named source-relative tone/
chroma recipes; app stores recipe IDs separately per theme, never fixed HEX
overrides. Reset removes only the active role/theme recipe. Re-resolve from live
anchors and validate shared theme bounds plus all26 pairs. Preserve unrelated
roles; adapt only the edited background's paired ink. Default neutral surfaces
remain neutral until explicitly customised. Candidate uniqueness, reset, source
changes, theme retention and focus are scoped proof; existing frontend diagnostic
exception covers the new selection/validation predicates. No product migration.

Implemented. Eight focused engine tests, colour package build, preview app
typecheck and whitespace checks pass. The new browser flow passes (7.5s): open
role swatch, apply variant, retain independent Light/Dark edits, update Secondary
and observe the section follow its stored recipe, reset, restore focus and320px
reflow. Server5189 responds200. Evidence: /tmp/colour-composer-variants-*.
Initial Desert gamut-bound failure is retained; corrected the recipe lightness
headroom without weakening shared bounds. Prior broader axe/browser timeouts
remain separate and are not relabelled as passes. No commit.

Current follow-up: make selected colour swatches native editor buttons (including
primary HEX), retaining keyboard access and focus restoration. Add light/dark/
desert selection to the experimental composer resolver only; retain selected
anchors and relationship controls. Dark large surfaces obey shared near-black
bounds, Desert reading surfaces obey shared warm-light bounds. Theme-derived
surfaces remain visible in Applied colours. Choose the stronger black/white ink
and validate all26 role pairs. No migration of existing recipes or products.
Frontend exception covers theme validation/editor predicates. Scope proof to
composer unit tests, package/app types and the affected browser flow.

Implemented swatch editors/themes. Six composer unit tests pass, including60
theme/seed combinations and black/white crossover examples. Colour package build,
app typecheck and scoped whitespace check pass. The live server returns200 and
browser snapshots show the new swatch buttons/theme selector. Both focused
browser cases timed out (first waiting for a stable swatch click, second during
the accessibility scan); do not claim completed browser/reflow/axe proof.
Evidence: /tmp/colour-composer-theme-{unit,build,types,browser}.log and browser
traces. No full catalogue matrix or product migration. Manual preview remains
http://localhost:5189/colour/composer.

Build a separate /colour/composer host page, retaining /colour and all authored
directions/themes unchanged. Reuse the live specimen with a smaller presentation
contract. Independent colour-catalogue machinery owns deterministic candidate
generation and a validated theme-aware experimental role mapping. App owns draft
controls, selections, panel focus and candidate invalidation. No product migration,
persisted settings, catalogue changes, new third-party dependencies or aesthetic fit claim.

Secondary candidates use primary-relative hue/lightness/chroma controls. Accent
candidates must satisfy hue windows and contrast filters relative to BOTH current
primary and secondary, plus explicit OKLab separation. Apply filters after HEX
quantisation; deduplicate and return at most24, never fill failed constraints with
unqualified colours. Neutral anchors have an explicit fallback hue; near-neutral
candidates cannot claim a meaningful hue relationship. Expose gamut/clamping and
no-results. Changing seeds/controls invalidates stale candidates, never applies
them silently. Existing selected companions remain visible with a review notice.

Default and Desert preserve exact selected hero/action/secondary-action/accent
colours. Dark derives near-black hero/reading surfaces and uses raised for its
secondary action, retaining exact primary action and accent. Default reading
surfaces use pale secondary tints and neutral white; Desert uses warm sand.
All28 semantic roles pass existing26 contrast pairs before application. Unknown
themes reject. New UI predicates: HEX/range/theme validation, empty results,
stale candidate clearing, selection and panel lifecycle. Existing frontend
diagnostic exception applies; no backend predicates. Keyboard/focus restoration,
native labels, visible status/errors, 320px/text growth and focused axe are scoped
accessibility proof, not conformance. Unit checks cover deterministic/bounded
generation, dual-anchor constraints, neutral/invalid cases and role validation;
browser checks cover the actual flow and existing lab compatibility.

Implemented the separate composer and shared navigation entry. The preview uses
the existing colour-catalogue workspace directly; layout/fixture routes load
lazily to avoid loading unrelated catalogue work on composer startup. Follow-up:
replace numeric hue inputs with named relationship dropdowns (same, nearby,
complementary, split-complementary and triadic), plus focused/balanced/broad/any
hue flexibility. Accent has independent primary and secondary relationship
choices. No user-entered hue or fallback-hue angle remains in the panel.

Follow-up: numeric controls are collapsed under Advanced settings. Candidate
results derive from current anchors and controls, refreshing on panel open,
relationship changes, valid applied primary changes and secondary selection.
Removed Generate buttons; invalid numeric input clears candidates and reports
validation without changing selected preview colours. Swatch application remains
explicit. Focused browser coverage updated for automatic refresh.

Four engine tests, colour package build and initial app typecheck pass. A real
live browser generated and selected 24 secondary and 24 accent candidates with
no page errors or Vite overlay; screenshot inspected. The focused interaction
test passed before the dropdown refinement. Axe exposed a swatch accessible-name
mismatch, now fixed by including all visible button text. Subsequent browser
runs timed out in the slow local environment, so accessibility/reflow proof is
still pending, not a passed gate. Scoped preparation passed metadata/drift but
stopped on npm --version timing out during runtime identity collection. Evidence:
/tmp/colour-composer-*. Preview: http://localhost:5189/colour/composer. No commit.

## Reference primary HEX — 2026-11-14

Scope: manual primary HEX applied to selected reference cards (all selected by
default), reusing each original relationship template. Keep random eligible
substitution, exact originals, copy and per-card reset. Show unrestricted-input
and gamut limits; accept 3/6 digit HEX with optional hash, reject invalid values
without changing cards. Selection and validation are inspection-only UI predicates
covered by the existing frontend exception; no catalogue, classifier or resolver
change. Focused proof: all and subset application, original-derived companions,
invalid/no-selection safety, reset and narrow layout. No full colour matrix.

Implemented. Focused browser test passes (3.6s): all/subset application, exact
existing resolver outputs, invalid input leaves values unchanged, shorthand
normalisation, reset and 320px reflow. First test read the shuffle icon as part
of HEX; corrected its extraction and retained failure evidence. App typecheck,
scoped preparation and diff check pass. Live5189 applied #0088CC to all13 cards
with no page errors or Vite overlay; screenshot inspected. Evidence:
/tmp/reference-primary-input-*. No classifier, relationship maths or data edits.

## Colour navigation — 2026-11-14

Follow-up: persist the same dropdown on all four hosted colour views, with the
current route selected, including a collapsible reference-page sidebar. Share
the component through the colour app's public navigation export; the host supplies
the laboratory URL through context. Standalone colour tools retain their three
actual destinations, without a misleading laboratory option. No palette logic,
data or new diagnostic predicates. Extend the focused check to navigate a complete
loop using only the dropdown, test settings toggles and 320px reflow on each page.

Follow-up complete: shared dropdown and reference settings sidebar implemented.
The full dropdown-only round trip, selected values, hide/show and 320px reflow
pass in the focused browser test (23.5s). Both app type checks, scoped preparation
and diff check pass. Evidence: /tmp/colour-navigation-shared-*. No palette matrix
or full standalone suite rerun; existing standalone navigation assertions were
updated to use the dropdown. Preview remains localhost:5189/colour.

Scope: move named-colour and palette links from the design preview header into
a labelled Colour view dropdown in the colour settings sidebar, including the
reference palettes route. Preserve the Colour top-level link and existing routes.
Inspection chrome only: no new diagnostic predicates, data, resolver or token
changes; the existing chat frontend diagnostic exception applies. Verify the
header links, sidebar visibility and all three destinations with one focused
browser test. Independent colour-app navigation remains unchanged.

Implemented. Scoped preparation and the single navigation browser test pass
(all three destination pages render; settings toggle preserves the dropdown).
Scoped diff whitespace check passes. Evidence: /tmp/colour-navigation-prepare.log,
/tmp/colour-navigation-browser.log. Preview remains available on localhost:5189.
No full colour regression run or Git commit for this navigation-only change.

## All reference templates — 2026-11-11

Scope: extend random primary substitution to all13 cards, each retaining its own
original triple and reset. Original warm/vivid pool unchanged. Other pools use
dominant source temperature and selected tone/style traits: exact1 remains exact1;
other scores match within0.05, disclosed in details. Existing classifications,
no category restriction or classifier changes. Near-neutral primaries below
shared meaningfulChroma .015 retain companion hue/chroma instead of amplifying
unstable hue/chroma ratios; preserve source lightness offsets. Bound oversized
chroma before converter and report reductions. Load/validate catalogue once
off-thread, share compact pools across cards, retry without changing palettes.
Existing frontend diagnostic exception applies. Scope proof to source triples,
eligible mappings, matching pools, independent clicks/reset, load/retry and reflow.

Implemented all13 independent cards, shared lazy worker/pool cache, per-card reset
and explicit matching/neutral policies. Source triples reproduce exactly. Preview
types pass. Exhaustive5233 candidate/template mappings pass finite/replay/source
relationship checks. Pool sizes in card order:1074,154,56,18,339,1074,136,51,371,
162,1745,16,37. No quota widening. Original first-card retry/keyboard/reflow/scanner
and exact-reference gallery browser checks pass. Live5189 cards1,4,12 randomise
with no errors/overlay; screenshot inspected. Source catalogue bytes unchanged.

Proof limits: full all-card browser interaction sweep remains incomplete. First
draft incorrectly assumed all user HEXes existed in the named catalogue; corrected
to classify source HEXes directly. Fetch counter initially included Vite's URL
module; corrected to count actual fetches. Later isolated runs hit30s limits even
during initial page loading/before clicks. Did not increase timeouts, weaken
assertions or keep retrying. No definitive cause assigned; local resource/timing
instability suspected. Preserve /tmp/all-reference-* evidence. Re-run the two
'all reference cards' cases when local browser timing is stable. No Git commit.

## Reference-primary substitution — 2026-11-11

Approved preview experiment: first reference card only. Clicking its primary HEX
randomly chooses another catalogue colour restricted to stored warm===1 and
vivid===1 (user clarified no selector). Exclude the current HEX. Load and
validate the full asset off-thread on demand; retain closed load/retry errors
under the frontend diagnostic exception. Derive full-precision hue offsets,
lightness differences and chroma ratios from the original triple, never from
previous substitutions. Use public colour conversion/gamut mapping; expose any
lightness clamp or chroma reduction. Companions are calculated HEXes, not named
catalogue matches. Other12 references, generator, classifiers and products stay
unchanged. Prove replay/reset, eligibility, source reproduction, boundary mapping,
load failure/retry, keyboard and narrow layout in focused preview tests.

Delivered: first HEX randomly chooses an eligible alternative, excludes the
current HEX, lazily validates the source catalogue in a worker, and updates both
companions. No selector. Calculations retain exact original offsets; bounded
lightness/chroma adjustments are announced, with requested/realised metrics and
contrast in collapsed details. Reset and primary copy live in those details.
Preview types and three focused checks pass; initial browser test captured
unchanged cards before lazy loading completed, corrected by awaiting13 cards.
No production-code fix or assertion weakening was required. Retry, keyboard,
unchanged other cards, reset,320px/200% reflow and scanner0 violations pass.
All1074 inputs checked:29 need no adjustment;1045 need lightness and/or chroma
adjustment, including270 lightness clamps. Equal warm/vivid scores do not prove
displayable exact relationships or aesthetic suitability. Live5189 inspected,
no errors/overlay. Evidence /tmp/reference-shuffle-*; no package/index changes.

## Exact palette reference preview — 2026-11-11

Scope: preview-only route /colour/palettes/references, all twelve user HEX triples
and the orange/pale-blue/navy generated example, unchanged and in supplied order.
No generator, classification, catalogue index or product changes. Preview data,
route, styles and focused browser case own this slice. Toggle the optional accent
without changing the base pair; keyboard-accessible HEX copying has an announced
failure fallback under the existing frontend diagnostic exception. Check exact
painted colours, source-fixture fidelity, narrow reflow and no worker/index fetch.
Seven-digit white in example11 remains explicitly interpreted as #FFFFFF.

Delivered: dedicated lazy route and generator sidebar link,13 large reference
cards, optional-accent toggle and copy controls. No worker/index load on this
route. Preview types and focused browser case pass: exact computed RGB-to-HEX
matches every fixture, base pairs remain unchanged, clipboard success/failure,
keyboard,320px/200% reflow and scanner0 violations. Initial Node JSON-import
failure retained; fixture now reads through Node fs. Scoped preparation passes.
Live5189 route shows13 cards with no errors/overlay; screenshot inspected.
Evidence /tmp/palette-references-*; aesthetic judgment remains with visual review.

## Pair-first experiment — 2026-11-11

Approved scope: separate versioned six-recipe pair engine, category eligibility
before composition gates, descriptor ranking after gates, optional independently
qualified accent, perceptually separated alternatives and current-engine compare.
Preserve current scoring/source catalogue/product tokens. Owners: catalogue
palette rules/API, preview worker/page and existing focused palette tests/checks.
User references supply development/regression examples, not objective beauty
labels; reserve last four from development assertions. Correct seven-digit white
to #FFFFFF explicitly. No classifier retraining or new dependencies.
Existing frontend diagnostic exception applies: closed request/config failures,
bounded no-match/exhaustion without relaxing gates. Native controls, retained
focus, optional-accent state, copy,320px enlarged reflow and scanner are in scope.
Implemented: pair-recipes.v1.json and public pair-first.ts API retain six recipe
gates, stratified catalogue sampling, four separated alternatives, category/pin
constraints and bounded no-match/exhaustion. Accent selection separately ranks its
own feeling/era fit so intensity alone cannot win. Base pair must qualify first.
The current generator remains unchanged; its seed42 regression still passes.
Preview ?mode=pair-first has recipe choice, pair-only generation, an immediate
hide-accent view, collapsed provenance and same-input current-engine comparison.
Occasion scoring/comparison require three colours, explicitly disabled in pair-only
mode rather than ignored. README skill documents the API, thresholds and limits.

Proof: catalogue builds, preview types,14 palette contracts and6 palette browser
cases pass. All eight development and four reserved base references are accepted;
reserved references are not a blind accuracy study. Negative pairs/accents,
category/pin/replay/exclusions/sparse pools and alternative separation pass.
Initial test assumed an arbitrary pinned blue could always pair with white; fixed
the fixture to a known recipe-eligible blue, preserving all eligibility gates.
Accent ranking refinement was rebuilt; index freshness reports changed:false.
Final scoped preparation passes. Both old/new narrow scanner states have zero
violations/incomplete; no full accessibility conformance claim. Screenshots inspected.
Evidence /tmp/pair-first-*.log and /tmp/pair-first-browser-artifacts/.
Live http://localhost:5189/colour/palettes?mode=pair-first renders four palettes,
no page errors/overlay; hide-accent control works. /tmp/pair-first-live.png retained.
No catalogue reclassification, product changes, dependency installs or commits.
Visual approval remains separate; these recipe thresholds are experimental.

## Catalogue-backed palette generation — 2026-11-11

Follow-up complete: optional secondaryCategory/tertiaryCategory constrain the
supporting/accent pools before nearest retrieval. Omission means Auto; repeat
categories permit distinct HEXes only. Owners: generate.ts, preview sidebar,
focused engine/browser tests and API guide. Existing safe request error rejects
unknown categories; no-match/exhausted never relax filters. Preserve classifiers,
source data and product outputs; regenerate index implementation identity only.
Prove old Auto results, each slot/category, pins, replay/exclusions, scarce pools,
native labels/keyboard and narrow reflow. Existing diagnostic exception applies.

Evidence: catalogue build, index freshness and 11 palette contracts pass; preview
types pass after correcting a JSX closing delimiter (initial failure retained).
Four scoped browser cases pass, including new filters, pin/history/replay and
320px/200% reflow; scanner reports zero violations/incomplete for that state.
Scoped preparation passes. Live5189 generates Blue/Orange/White with no page
errors or Vite overlay. Logs/screenshots are /tmp/palette-categories-*; no full
historical suite, dependencies, source classification or product changes.
README skill documented optional-field semantics and bounded no-match behaviour.

Active approved slice: attachment45051da6. P1 registry/rules and pure scores;
P2 deterministic alias-preserving numeric index; P3 bounded seeded retrieval and
CLI; P4 additive palette preview/comparison; P5 real-catalogue measurements and
focused verification. P1–P4 complete; new-feature proof and measurements complete
in P5, with existing cold-development browser timing instability recorded below.
Preserve existing catalogue bytes,
classifiers, harmony callers, products and colour/theme picker semantics.

Owners: catalogue `01.tokens/06.colour/palettes`, `colour/palettes`, index builder;
preview `/colour/palettes`. No backend or production token application. Closed
`colour.palette.invalid` errors cover malformed config/index/request, unknown IDs
and alias conflicts; exhausted/no-match are typed non-error outcomes. Existing
chat frontend diagnostic exception applies. User-supplied cultural references and
numerical calibration remain explicitly unvalidated, not psychological evidence.
Accessibility scope: labelled native controls, status/error announcements, named
swatches, keyboard, narrow reflow; no text/background conformance inferred from
three decorative swatches. Heavy generation belongs in a worker, not React render.

Delivered: registry0.3.0 (84 directions/24 groups/86 memberships/24 starters,
10 feelings/8 occasions), rules0.1.0, public catalogue `/palettes` API, atomic
index build/check, CLI/report and `/colour/palettes` worker-backed preview.
Canonical alias IDs use the existing ID when supplied, otherwise encoded exact
name; primary buckets, distinct HEXes, pinning, seed/exclusions, contrast pairs
and bounded sparse retry remain explicit. No new dependency or production change.

Real catalogue: 32,004 records/unique HEXes retained; original full JSON checksum
unchanged. Index27,402,629 bytes (gzip7,098,903), with source/MIT notice preserved.
Observed write-build15.1s; fresh checks varied with WSL contention. Warm40 pinned
requests: median25.6ms/p9537.8ms; ten unpinned requests:614.4ms/724.4ms. Separate
live browser startup measured11–13s, not included in warm engine timings.
Nearest orange is named:Glazed%20Carrot (#e9692c). Across seeds0–19, Mod/psychedelic
partner mean chroma .013803/.192958 and19 unique triples each. Exact seed replay
passes; UI Generate another excludes prior triples. Conflicting Red/Ming/Hanukkah
retains red and exposes .391816 era fit rather than disguising the conflict.

Proof: shared/catalogue builds, preview types, scoped preparation, nine new
contract cases and26 existing harmony/metrics/classifier/catalogue cases pass.
All three new browser cases pass on final markup: real60/30/10 rendering,
pin/exclusions/replay, optional selectors, keyboard,320px/200% text-spacing.
axe4.14.0 reports0 violations/0 incomplete in the tested state; not a conformance
certificate. The swatch composite uses an image role rather than naming a generic
div. The long native era selector's min-width overflow was corrected. Reproduction
assertions now compare DOM text consistently, without CSS-capitalisation mismatch.

All seven existing named-colour cases passed across scoped runs. A full five-case
rerun passed before the semantic-only change; the latest rerun passes all three
new cases and tone filtering but the old return-to-colour-lab assertion again
misses its5s visibility limit. Isolated cold starts also sometimes exceed30s.
These failures remain in evidence; no timeouts, assertions or scanner rules were
weakened. Follow-up: reduce cold Vite/index startup variability on constrained WSL;
do not describe the entire browser gate as consistently green. Real screen-reader,
forced-colour, actual zoom and cultural/aesthetic calibration remain unproved.

Evidence: .cache/catalogue-palettes-2026-11-11/ (report.json, build/freshness logs,
all failed/passing browser artifacts and live.json/live-comparison.png). Actual
http://localhost:5189/colour/palettes shows two cards, correct names, two accessible
composites, no page errors or Vite overlay. Guide: packages/design-catalogue/colour/
palettes/README.md. README skill used for file/API ownership, exact formulas,
reproduction commands and limits. No Git commit.

## Clipboard and standalone harmony generation — 2026-11-11

Approved attached brief: ten pure deterministic strategies, separate hue geometry,
optional common-chroma balancing and existing sRGB mapping; no new harmony UI,
catalogue data edits or production palette changes. Separate explicit request
adds click/keyboard-to-copy to named-colour HEX text with safe success/failure
feedback. No clipboard read, dependencies or remote service.

Inventory: shared colour/index.ts forwards the new typed API; harmony config,
geometry, balancing, tonal strategies and orchestration live under02.resolvers/
colour/. Reuse convertColourMetrics/toSrgbHex/maximumSrgbChroma. Code owns existing
OKLab conversion (no runtime colour library). Reuse the shared direction selector's
.015 neutrality cutoff via a shared constant; preserve its output. Catalogue RYB
anchors are authored membership weights, not a defensible invertible transform;
RYB explicitly returns unsupported, with the wheel interface isolated for later.
Existing frontend diagnostic exception covers closed invalid-option errors and
discriminated undefined-hue/unsupported/insufficient-distinct-colours results.
Never log rejected values. No Core/backend diagnostic or catalogue imports.

- [x] H1 HEX copy buttons, keyboard/status/failure proof.
- [x] H2 Typed pure generator,10 strategies, fixed defaults and metadata.
- [x] H3 Focused math/edge/config/public API tests; existing colour tests and
  closure/type checks; unchanged catalogue/product hashes.
- [x] H4 Document formulas, three actual examples, RYB/quantisation/visual limits;
  leave the named-colour preview available. No Git commit authorised.

Output planning: exact six-digit source spelling retained; generated HEX follows
existing uppercase formatting. Default balance none. Perceptual mode caps generated
wheel members to the smallest constant-L/h gamut capacity, never rotates hues;
an exact source member is exempt. Tonal operations own their L/C changes instead.
Monochromatic/source ranges extend default endpoints for extreme sources; explicit
incompatible ranges reject. Quantised duplicate candidates are deduplicated;
impossible counts return an explicit failure, never fabricated hue or padding.
Near-neutral tonal generation remains neutral while retaining the exact source.
Accessibility proof is limited to copy interaction/status, keyboard/reflow and
existing focused page tests; numeric harmony does not establish visual approval
or WCAG-compliant foreground/background combinations.

Completion evidence: shared/catalogue builds and preview TypeScript pass. Scoped
preparation passes. Existing registered design:colour:check now includes harmony
types/tests and conversion fixtures:36 tests pass (including9 harmony cases),
plus6 boundary cases. Existing colour freshness checks2280 default,1596 Dark and
1596 Desert combinations with changed:false. No new palette output writes.
All7 named-colour browser cases pass, including real isolated Chromium clipboard
readback, keyboard copy, rejected/missing API feedback, lazy batches, sorting,
retry, download and320px/200% reflow. axe4.14.0:0 violations/0 incomplete in
that state; not full AT or visual conformance. Live5188 copy verified with no
overlay/page errors and screenshot inspected. All146 saved catalogue-token and
product-design hashes unchanged.161 local guide links resolve. No configured
TS lint command exists; whitespace diff check passes. No dependencies or commit.
Draft syntax/test typing failures retained and corrected without weakened tests.
Evidence and all30 generated example results (three sources x ten strategies):
.cache/colour-harmony-2026-11-11/. README skill guided source-backed API/formula
and ownership documentation. RYB intentionally unsupported pending validated
inverse mapping; narrow quantised ranges can fail explicitly; geometric harmony
does not certify aesthetic quality, design intent or accessible contrast.

## Named-colour browsing refinements — 2026-11-11

Approved scope: pastel/neon/jewel/earth filters, lightest/darkest sorting and
cumulative lazy rendering in batches of96. No classifier, category, palette,
source or complete-download changes. The compact index moves to v2 with stored
tone memberships and OKLCH lightness; its existing export remains the same.
The page filters membership >=.5 (heuristic strength, not confidence), combines
query/category/tone and sorts stably by lightness. Original order remains default.
Owners: named-colours.ts validator, buildNamedColours.ts projection, generated
index, NamedColoursPage/CSS, existing contract/browser tests and package guide.
Existing frontend diagnostic exception applies; colour.invalid/output.stale
remain the closed errors. No new runtime diagnostic predicate or backend work.
Accessibility: labelled native selects, polite count, unchanged swatch-independent
text, observer batching plus keyboard Load more fallback, no focus transfer.

- [x] B1 Extend/validate index projection without changing complete JSON.
- [x] B2 Implement combined filters, stable sort and cumulative96-card loading.
- [x] B3 Focused contract/browser proof, inspect live preview, document controls.

Evidence: catalogue build, preview typecheck,17 focused contract cases and6
browser cases pass. Browser proof includes96/192/288 scrolling, retained prior
cards, all four tone filters, combined search/category, both sort orders and
source-order ties, no-observer keyboard fallback and147-record final partial
batch, retry, complete download and320px/200% reflow. Desktop/mobile inspected;
axe scan passes in the tested state, not full accessibility conformance.
Full JSON SHA remains3eb7a1f7f71134077156afedc09cd5b660e1f92b052924753ec842f90227621f.
v2 index4,597,893 bytes (846,484 gzip). Tone counts at.5: pastel6888, neon1887,
jewel4779, earth6438. Initial build exposed a union-narrowing type error in the
shared validator; corrected after validating the branch-specific fields, with
negative tests retained. Logs: .cache/named-colour-browsing-2026-11-11/.
Live5188 browser confirms96 pastel cards, both new controls, no overlay/errors.
No dependency changes, classifier changes, unrelated full suite or Git commit.

## Scored category migration — 2026-11-10

User explicitly extends enrichment: replace the old eleven buckets using scored
OKLCH/relative-chroma memberships, retaining exact IDs/labels. Preserve name/HEX,
record order, licence/provenance and unrelated measured metadata. No harmonies or
unrelated UI. Category counts must derive from final records, not old assignments.

- [x] C1 Pure independent category config/classifier; 56 labelled references,
  smoothness, greyscale, finite membership and stable tie-order tests.
- [x] C2 Read-only before/after report, migration matrix, ambiguity and visual
  samples. Report presented before writes: 8,411 changes; 2,488 close margins.
- [x] C3 Apply scores/margins/categories, retain legacy asset reader compatibility;
  generate a compact card index to avoid loading measurement data into the UI.
- [x] C4 Focused tests, index/download browser compatibility and final preservation
  evidence. No Git commit is authorised or made by this task.

Proposal: .cache/colour-category-review/8056be777d62/ (JSON, Markdown, HTML and
inspected screenshots). Reference matches56/56; cornsilk informed a refinement,
so these are regression checks, not an independent accuracy estimate. 3,668
winning memberships below.25; 2,488 top-two margins below.05. This explicitly
retains uncertainty in beige/brown, pale cream/white/yellow and teal/blue/green.

## Named-colour enrichment — 2026-11-10

Approved attached brief: pure shared conversion, independent configured catalogue
classification and additive generated metadata. Preserve original CSV/licence,
32,004 record order/name/HEX and unrelated metadata. Categories were initially
preserved; the later explicit C1–C4 request above authorises their recalculation. No harmony,
UI, database, API or product selection changes. Existing frontend diagnostic
exception applies: closed colour.invalid and colour.reference/output.stale;
report failing row index through a safe source path, never raw rejected input.

- [x] E1 Shared conversion metrics and independent reference tests pass first.
- [x] E2 Versioned traditional-wheel mapping, continuous tone/temperature/style
  membership and configuration/transition tests pass before enrichment.
- [x] E3 Existing generator enriches every row, validates before writing, proves
  preservation, finite bounds, deterministic/idempotent output and consumer use.
- [x] E4 Focused registered checks, size/time and ten-colour results; document
  heuristic limits and exact regeneration command.

Planned owners: shared convertColour.ts reuses matrices/luminance plus additive
colourMetrics.ts; catalogue colour/classification-config.ts owns authored curves
and taxonomy, classify-colour.ts owns pure scoring/validation; buildNamedColours.ts
owns cache-by-HEX enrichment. named-colours.ts admits versioned metadata without
recalculating classifications in React. Existing named-colour tests/check selector
extend to cover new modules. Numeric precision: six decimals for coordinates,
percentages and scores, four for hue; runtime conversion retains full precision.
Traditional RYB wheel uses explicit nonuniform HSL anchors (not equal-angle RGB).
No existing measured style taxonomy was found; muted/vivid/soft/deep/light/dark
are property descriptions, independent of brand directions and tone names.
Accessibility: no UI semantics or colour application changes; existing browser
consumer/reflow test confirms compatibility with the larger downloaded asset.

Stage evidence: E1 shared build and three tests pass (24 independent Color.js
0.5.2 fixtures with source SHA, all256 greys, fixed-L/h gamut edges). Initial
literal-inference type error fixed by explicitly widening the bisection bound.
E2 four scoring/configuration tests pass. Initial optional-key schema misuse was
fixed; earth relative-chroma suppression wrongly excluded ochre/olive and was
replaced by the declared absolute-chroma/hue/lightness gates. A final pastel HWB
white-admixture gate excludes pure cyan while preserving pale pink/mint/lavender.
Assertions retained and strengthened. These are authored models, not calibrated
perceptual accuracy. No numerical definitions or legacy palette outputs changed.

E3 generation complete:32,004 before/after; stripping per-record classification
gives exact equality with the saved previous JSON, including all other metadata.
Final size23,812,677 bytes; gzip4,163,797 bytes. Current generated version1.0.0;
six-decimal values/four-decimal hue, compact record lines. All twelve focused
data/conversion/classifier tests passed on the preceding draft; final frozen
checks and existing browser consumer proof pending. Cache:
.cache/colour-enrichment-2026-11-10/ (retains draft failures and before snapshot).

Final evidence, completed 2026-11-11 in the same session: shared/catalogue/preview
builds pass; scoped preparation passes; all17 conversion/classification/catalogue
tests pass, plus6 ownership and6 shared-boundary cases. Four focused browser
scenarios pass unchanged on an isolated rerun after resource contention cleared:
cards/filter/paging/navigation, complete JSON download, retry/filter retention,
keyboard and320px/200% text-spacing reflow. Earlier four loading/download timeouts
are preserved under browser-index-contention-failure; no timeout/assertion was
weakened. Original full-asset-loading failures also retained. Final desktop/mobile
captures inspected; axe4.14.0:0 violations,0 incomplete in the tested state,
not a claim of full accessibility conformance or human visual acceptance.

Exact comparison preserves every name/HEX/order/source/licence and all existing
per-record measurements. Six product output and five brochure source hashes
remain unchanged. Final full JSON:29,285,918 bytes (gzip4,962,933); card index:
2,036,888 bytes (gzip386,939). Generation check repeats identically, changed:false,
11,983ms on the final run; first write52,874ms during memory pressure. Timings
are local observations, not performance guarantees. SHA-256:
3eb7a1f7f71134077156afedc09cd5b660e1f92b052924753ec842f90227621f.
All150 local guide links resolve. Migration table and13 worked tone examples in
catalogue README. No dependency/harmony/unrelated UI/backend/Git actions.
Review: http://localhost:5187/colour/named-colours; brochure5186 remains available.

## Named-colour reference collection — 2026-11-10

- [x] N1 Pin the approved MIT Color Names source and licence; retain every name
  and HEX, generate complete classified JSON deterministically with integrity checks.
- [x] N2 Add a lazy /colour/named-colours reference page: cards, search, eleven
  categories, bounded pagination, download, source/method explanation and retry.
- [x] N3 Focused data/browser/accessibility proof, live review and source-backed
  ownership guide; preserve colour lab, generators and production design output.

Inventory before executable edits: catalogue owns pinned CSV/licence/provenance,
local OKLCH classification and a standalone generated reference JSON asset. App
owns fetch/error/retry, native controls and neutral inspection cards, not design
generation. New public asset and small browser-safe named-colours helpers; Node
compiler validates source hashes/rows/count/closed data before writes. Existing
colour.invalid / safe source/freshness diagnostics and chat-only frontend
exception apply; no raw rejected data logging or Core/backend changes. Categories
are our versioned browsing buckets, not Colorguide classifications or mood scores.
No copying Colorguide data, no live upstream runtime fetch, no dependency install,
product migration or unchanged palette/font matrix. Applicable a11y: named controls,
text outside arbitrary colour swatches, skip link/focus, loading/error/status,
keyboard pagination and320px/200% spacing reflow.

Complete: pinned Color Names revision471fb3a6812d3943e99ef4bcc25b99eb77c4b502
contains32,004 retained names/HEX values. Original CSV and MIT licence hashes
are verified before generation. The standalone2,967,472-byte attributed JSON
contains closed provenance, versioned method, eleven category totals and every
record. Only category is added; no good-name filtering or Colorguide data.
The first visual review tightened Brown to L<.65/C<.14 so obvious red/orange
samples remain chromatic. These are approximate local buckets, not mood ratings.

Lazy route /colour/named-colours uses validated local JSON and neutral cards,
search/category intersection,96-card paging, download, source/licence disclosure
and request retry. Shared palette generation and actual product selections are
unchanged. Browser-safe helpers and public JSON asset are documented separately
from Node generation; README skill made source ownership, method limits and
future consumption explicit.169 relative guide links resolve.

Catalogue/preview builds, four focused data/parser/validation cases, six ownership
fixtures and three browser cases pass. Tests prove complete exact source retention,
freshness/hashes, frozen detached data, category examples, negative inputs,
search/filter/paging/download,503 retry with retained filters and keyboard bypass.
320px/200% enlarged text+spacing has no horizontal overflow; whole-page axe4.14.0
reports zero violations and zero incomplete findings in the selected state.
This is not full conformance, all possible colours' semantic approval or actual
zoom/assistive-technology review. Desktop/normal-mobile captures inspected.

Retained draft evidence includes a directory passed where preparation required
explicit files, a readonly test mutation type error, and a simulated retry that
failed only the first request despite StrictMode's cancellation/double effect.
Corrected their owners; final checks retain the same behavioural requirements.
All evidence: .cache/design-named-colours-2026-11-10/. Existing brochure source
and six generated product hashes match the prior baseline. No new dependencies,
unchanged font/palette matrices, backend, Git or deployment operation.

The existing5185 Vite process caches the earlier package export map and cannot
load the new JSON export. Kept it running per occupied-port procedure; a fresh
catalogue preview is available at http://localhost:5187/colour/named-colours
(Vite PID40949, retained session60314). Live check:96 first-page cards,32,004
download rows, zero page errors and zero overflow at390px. Brochure5186 stays
running and unchanged; use5187 for the new catalogue page.

## Complete Neutral colourway trial — 2026-11-10

- [x] W1 Shared closed literal colourway/runtime contracts, exact role resolution,
  contrast and existing Dark/Desert bounds. Preserve old generator/runtime bytes.
- [x] W2 One authored Slate/copper set with three complete themes, source-backed
  role/application rationale, deterministic generator and selected product-v8 path.
- [x] W3 Showcase defaults to the explicit Neutral colourway; keep generated
  pairings available, explain fixed seeds, demonstrate compact accent/secondary.
- [x] W4 Focused contract/compiler/legacy preservation, painted role/proportion,
  actual desktop/mobile/theme review and whole-page accessibility evidence.

Pre-edit inventory: new pure colourway module/public API and existing ColourScope
union; catalogue complete-role source, generator/browser entry; product-source-v8
selected compilation; native controls/showcase/shared action styling; guide and
registered focused checks. Existing colour.invalid/colour.reference diagnostics
and approved frontend exception cover these predicates; no raw input logging,
Core/backend/deployment changes. Only Neutral has a complete colourway in this
trial. No generated-palette reinterpretation, seed override on fixed sets, font
assessment changes, product migration, new dependencies or Git.

Completed: shared closed literal/runtime colourway contracts, one Neutral Slate &
copper source with Default/Dark/Desert role sets, deterministic catalogue generator
and explicit selected product-source-v8 compilation are implemented. Existing
generator schemas and resolver behaviour stay unchanged; current real product
sources were not migrated. Showcase selects the complete Neutral set by default,
hides inapplicable seed controls, retains generated alternatives and demonstrates
small copper accents plus primary/secondary in-page navigation. Exact authored
role values are applied without automatic ink, hue or contrast substitution.

Shared/catalogue/preview builds, five focused contract/compiler cases, six package
boundaries and six ownership fixtures pass. Registered contract and browser check
wrappers pass after scoped preparation. Four focused browser cases verify all28
variables and actual painted roles across three themes, retained notes/focus,
honest seed controls and the unchanged generated-colour lab. At320px with200% text
and enlarged spacing, no main-content horizontal overflow. Three whole-page axe
reports have zero violations and zero incomplete findings; not full accessibility
conformance or actual zoom/assistive-technology acceptance. Desktop opening/action
captures inspected in all three themes.

Current brochure source and six generated product outputs match the prior shell
baseline hashes exactly.191 relative guide links resolve; README skill kept
explanations source-backed and scoped to ownership, public APIs and consumption.
Evidence: .cache/design-colourway-2026-11-10/ (including browser-results/, raw axe
reports, painted roles, draft failure logs and final logs). Review the live
http://localhost:5185/showcase: Neutral -> Slate & copper — complete colourway;
Theme Default/Dark/Desert. Brochure remains http://localhost:5186/.

Only Neutral is authored in this trial; other directions are not claimed improved.
The GOV.UK/Spectrum references inform semantic role usage and hierarchy, not an
objective Neutral-fit rating or copied palette. No new dependencies, unchanged
font/direction matrices, backend, Git or deployment actions.

## Desert theme — 2026-11-09

- [x] E1 Author warm sand/parchment reading surfaces for all19 directions/57
  families; validate complete coverage and post-HEX warm-light bounds.
- [x] E2 Add explicit three-theme policy-v6/runtime-v5/product-source-v4 support;
  preserve old two-theme contracts and all Default/Dark role/ramp outputs.
  Enable all eight brochure designs and capability-driven catalogue/brochure menus.
- [x] E3 Prove1596 Desert preset cases, custom/secondary/grey inputs, malformed
  contracts, compilation, real painted surfaces, contrast and narrow reflow.

Pre-edit owner/predicate inventory: theme-set/v2 adds three per-family Desert
treatments (neutral and page/section/raised HEX), retaining v1 Dark sources and
compiler's two-theme default. Shared Desert reading bounds: L .90..1, C .01.. .06,
hue60..100 after quantisation. Hero retains the selected direction/composition's
authored colour or high-contrast accent; only reading surfaces are warm-light.
Desert overrides inverse-page application, not the requested pairing identity.
Near-white uses its explicit contrasting-accent counterpart in Desert, while raw
Near-white remains strictly white. No new hue vocabulary for primary/companions.
New policy-v6 has exactly light/dark/desert; policy-v5 stays exactly light/dark.
New wrapper engine-v7/runtime-v5 and product source-v4 make adoption explicit;
v1/v2/v3 sources and unwrapped policies retain existing semantics. Products opt
into all three themes with Default default. No typography/layout/font changes.
Existing safe colour.invalid/product-configuration failures and recorded chat
diagnostic exception cover the added predicates; no Core/backend work.

Affected source owners: shared theme/schema/resolver/runtime/public exports;
catalogue theme data/compiler/generator/capability; eight product sources and
owned generated policies/provenance; two native menu consumers; focused tests,
colour standard and narrowly scoped guides. A11y: quantified reading/control/
focus contrast, retained content/focus/requests, labelled menus,320px reflow and
whole-page scans. Preserve2280 Default/1596 Dark role/ramp hashes and four product
CSS/font/registry/licence files (baseline:/tmp/design-desert-before.json).
Use existing scoped colour/product/browser checks after frozen preparation;
no unchanged font/profile/deployment matrix, Git or dependency changes.

Complete: theme-set/v2 covers19 directions/57 families; generator validates1596
Desert and1596 Dark presets plus2280 Default cases before writes. Both consumers
offer capability-driven Default/Dark/Desert; all eight product sources explicitly
select v4 with light default. Existing source-v3/two-theme and unwrapped contracts
remain tested. Shared/catalogue/app builds, focused types,40 connected contracts,
six ownership fixtures, four boundaries and both generation freshness checks pass.
Default/Dark role/ramp hashes and four product CSS/font/registry/licence hashes
exactly match /tmp/design-desert-before.json; only colours.ts/manifest.json were
regenerated for products. Minimum Default separation remains .044299886976415584.

Six catalogue browser cases pass (all19 painted Desert directions, inverse and
Near-white precedence, hero retention, comparison/keyboard/320px enlarged spacing,
retained Dark behaviour).18 brochure cases pass: all eight designs in Desert at
1440/320 plus two bounded Dark regressions; open/closed settings, unchanged fonts/
geometry/content/focus and per-design choices. All39 axe4.14.0 reports have zero
violations/incomplete. No scanner rules, contrast limits or timeouts changed.
Scoped preparation,178 guide links, source/reader review and whitespace pass.
README skill kept documentation to the changed source/compiler/capability APIs.
No unchanged font/profile/deployment matrix. Evidence:
.cache/design-desert-2026-11-09/ and /tmp/design-desert-*.log/compatibility.json.

Live5185/colour and5186 both serve Desert with zero page errors; Neutral/blue is
page#F7F0E4, section#EDE0CB, raised#FFFBF4, hero#395D7B. Captures inspected; hero
flush at content top and hero/body aligned. Select Theme -> Desert to review.
Automated proof is not perceptual acceptance, actual zoom/AT review or full WCAG
conformance. No Git/deployment performed; both preview processes remain running.

## Complete current Dark coverage — 2026-11-08

- [x] C1 Supply validated near-black Dark treatments for all19 directions/57
  families, preserving the approved Historical/Futuristic values. All seven
  current pairings, including Near-white, support Default/Dark; legacy v1 stays
  light-only. Source coverage must reject missing directions/families.
- [x] C2 Give Near-white an explicitly validated Dark counterpart and enable
  product-supported themes for all eight brochure designs. Preserve Default
  role/ramp/CSS/font/layout outputs and original requests/mounted content.
- [x] C3 Prove all1596 Dark preset cases, custom/grey/secondary edges, real menu/
  swatch/contrast/reflow behaviour and actual product themes; publish review URLs.

Pre-edit inventory/compatibility: raw composition-v4 Near-white stays white and
unwrapped light-only. The existing theme-v5 wrapper may add precisely one new
transition: light strategy near-white -> dark strategy contrasting-accent, using
the direction's near-black source treatments. Other strategy mismatches reject.
Internal routing normalises that strategy only after wrapper validation; public
mapping retains selected Near-white identity. No broad schema bypass, new theme
name or changed conversion/role algorithm. Existing valid wrappers, unwrapped
policies and engine-v4/theme-engine-v6 meanings remain unchanged; this admits a
previously unsupported wrapper, not a silent reinterpretation. Product sources
explicitly migrate remaining six v2 selections to v3 with light/dark support and
light default; compiler owns generated policy/provenance updates.

New source Dark tints are explicit HEX drafts from each accepted family anchor
hue at restrained project lightness/chroma, not requested-primary inversion or
new hue vocabulary. Preserve existing first-pair authored values exactly. Shared
dark bounds, 26 contrast pairs, palette membership and original Default diversity
gate remain mandatory. Compact semantic colours keep meaning. Existing fixed
colour.invalid/configuration failures and chat diagnostic exception apply; no
Core/server diagnostics. Affected owners: theme source/validator/compiler, shared
wrapper/routing identity, generator, capability/UI, six product sources, generated
catalogue and selected runtime/provenance, tests/guides. A11y covers quantised
reading/control/focus contrast, themes without remount/focus loss, labelled native
controls, 320px/200% spacing and whole-page scans. No font/profile/dependency,
backend/deployment or Git work. Use existing scoped colour/brochure checks.

Complete:19 validated theme sets cover57 families and all seven current pairings.
The generator verifies1596 Dark cases before writes and reports that actual count;
incomplete source coverage rejects. Near-white's Default/raw policy stays white,
while its explicitly admitted themed counterpart uses the same direction's
near-black contrast treatment. Arbitrary strategy transitions/raw Dark Near-white
still reject. All eight brochure designs now opt into source-v3 light/dark with
light default. Product generation changed only colours.ts/manifest.json, not
Default CSS, fonts, licences or registry. No changes to typography/layout or
existing conversion/role algorithms, engine or runtime versions.

Shared/catalogue/app builds, focused types,36 colour/product/scope contract cases,
six ownership fixtures, four package boundaries and both generation freshness
checks pass. Coverage includes1596 Dark presets,152 extra custom/grey/secondary
Near-white Dark inputs,408 retained first-pair inputs and2280 Default cases.
Initial focused type proof caught a widened template role-key type in the new test;
fixed with a literal assertion, retaining the failed log. No runtime predicate,
contrast threshold, scanner rule or timeout was weakened.

Before/after hashes prove all2280 Default role/ramp results,144 existing Dark
role/ramp results and four generated Default/font/registry/licence files unchanged.
Default SHA256:6d10b3c861c8879d65d4c7e2d6c24900fad723cfa8b142305483987be61bdea5;
approved Dark SHA256:2655dec30ffd8e95e1c337c9dc3a9b90a5622e33b99013c9c964915356960865.
Default1596-palette diversity and .044299886976415584 minimum remain unchanged.

Six catalogue browser cases pass, including all19 directions' actual Dark surfaces/
swatches, Near-white Default/Dark keyboard switching, comparison and narrow text
overrides. Twenty brochure browser cases pass: four existing product/font/layout
consumer cases plus all eight designs at1440/320 in Dark, settings open/closed,
stable geometry/content/focus, remembered requests/themes and near-black bounds.
All35 raw axe4.14.0 reports have zero violations/incomplete. Evidence:
.cache/design-dark-coverage-2026-11-08/ and /tmp/design-dark-coverage-*.log,
before/compatibility JSON. Scoped preparation, source/reader review,171 relative
guide paths and whitespace pass. No unchanged font/profile/deployment matrix.

Live5185/colour (Neutral/Near-white/Dark) and5186 (Default design/Dark) both show
page#07090B, section#0F1215, raised#171B1F, hero#111418, zero page errors. Inspected
catalogue and brochure Dark captures. Refresh these URLs and use Theme; retained
legacy recipes stay light-only. Human visual acceptance, actual zoom/AT and full
accessibility conformance remain unproved. No commit or deployment performed.

## Near-white pairing for every direction — 2026-11-08

- [x] W1 Add a separate Near-white pairing to all19 directions, retaining their
  accepted anchors, hero and twelve-request routing. Page#FAFAFA, section#F4F4F4
  and raised#FFFFFF are explicit source values; not app CSS overrides.
- [x] W2 Enforce near-white after HEX quantisation (OKLCH L>=.96, C<=.01) for the
  three reading surfaces, excluding hero and compact semantic actions/statuses.
  Expose in the existing pairing menu/comparison; Near-white remains light-only.
- [x] W3 Compile and prove source coverage, all preset/grey/custom cases, product
  opt-in, actual browser surfaces, near-white/dark separation and scoped guides.

Pre-edit predicate/consumer inventory: additive `near-white` strategy only on
composition policy-v4; v2/v3 retain six strategies. Existing v4 inputs, conversions,
role algorithm and engine/runtime/recipe identities remain unchanged. Catalogue
recipe source-v4 gains a closed three-surface field only for this new strategy;
compiler materialises validated palettes, replacing neutral/reading surfaces but
preserving accepted anchors/banner/ramps. No sibling borrowing or hidden runtime
paint override. New runtime definitions use existing v3/recipe4 and normal identity
validation. Existing product selections/output bytes stay unchanged; future products
can explicitly select direction--near-white. Theme-set compilation excludes this
intentionally light pairing rather than pretending Dark also means near-white.

Affected owners: shared direction schema/public exports, catalogue pairing sources/
validation/compiler/coverage, theme availability, preview menu/readout and focused
tests. Existing fixed colour.invalid failures and chat diagnostic exception cover
new invalid near-white predicates; no Core diagnostics work. A11y: reading/control
contrast, native labelled menu/copy controls, reflow and unchanged content/focus.
Keep existing contrast/diversity thresholds and old output fingerprints. No font,
dependency, backend, deployment or Git work. Use current scoped colour/product
checks and new pairing browser cases, not unchanged font/theme browser matrices.
Use README skill for the bounded new strategy/bounds/menu guide sections.

Complete. All19 sources expose Near-white in the existing menu, preserve it across
directions/comparison, and keep hero/accepted anchors while materialising source
surfaces into shared policies. Generic shared bounds reject invalid candidates;
light-only availability rejects Dark and prevents theme wrapping. Pure strategy
registry avoids eager schema import cycles. No new conversion/role formula.

Shared/catalogue/preview builds, focused types,29 contract cases (2280 registered
cases,608 near-white custom/grey/secondary cases,408 retained theme inputs and real
product opt-in), six ownership fixtures, four boundaries and both freshness checks
pass.1596 direction-led role maps remain distinct, same .044299886976415584 minimum.
All2052 pre-existing role/ramp outputs retain SHA256
5bec7a7482c3b3429e5a1cae1f148784b4b32313b5988e1a6d58cacb6d07998d;
all six selected product artifacts match their before hashes. No product defaults,
font assets/ratings/layout/dependencies changed or generated product files rewritten.

Four bounded browser batches cover actual page/section/raised/hero and swatches for
all19 directions. The separate keyboard/comparison/320px enlarged-spacing and
theme-separation case passes; its whole-page axe4.14.0 report has zero violations/
incomplete. Initial batch failures read the lazy route's options before attachment;
corrected with a native locator count assertion, no relaxed assertions/timeouts.
Initial pure-registry import failure and a preparation receipt marked
check-catalog-changed-during-planning are retained; corrected/frozen builds and
fresh scoped preparations pass. Evidence:.cache/design-nearwhite-2026-11-08/ and
/tmp/design-nearwhite-*.log, before/compatibility JSON hashes. No unchanged font/
profile or brochure browser matrix rerun. Near-white is selectable at5185/colour;
live Futuristic shows#FAFAFA/#F4F4F4/#FFFFFF and#7D53DB hero with no page errors.
Inspected the captured light composition. README skill source/reader review,
136 relative guide paths and whitespace pass. Human visual/AT/actual zoom and
whole-product accessibility acceptance remain separate. No Git/deployment work.

## Active correction: surface ownership and visible palette — 2026-11-08

User requests the unresolved page/section/raised palette mismatch be fixed, not
another dark-theme adjustment. S1–S3 own this correction:

- [x] S1 Restore the declared parent's neutral and three reading surfaces in all
  228 compositions; remove127 sibling substitutions and their misleading rationale.
  Catalogue validation must reject cross-family surface/neutral substitutions.
- [x] S2 Expose the resolver's four applied surface swatches (including hero),
  with authored/inverse/ramp provenance, and display them beside existing tonal
  families for the selected and comparison specimen. They are an explicit surface
  palette, not falsely labelled stops of a generated ramp.
- [x] S3 Regenerate catalogue and selected product outputs, prove all colour
  combinations retain contrast/diversity and check both actual browser consumers.

Predicates/consumers before executable edits: catalogue composition must retain
its own parent's neutral/page/section/raised; named applied surface swatches must
exactly match semantic roles; no rendered specimen surface may be unlisted.
Affected owners are direction JSON, catalogue validator/compiler, shared resolver's
additive result, preview swatches, generated catalogue/product colours and guides.
Keep shared v3/v4 policy interpretation, recipe/runtime/engine identities, source
shape, fonts/layout, legacy recipes, inverse application and approved near-black
Dark bounds unchanged. This is an explicit unpublished catalogue value correction,
not a new colour algorithm or silent legacy migration. Recompile product selections
through their owner; do not hand-edit generated outputs. Existing chat diagnostic
exception covers new closed colour.invalid catalogue rejections; no new error API.
Use current colour checks and targeted browser checks, not font/profile matrices.
README scope: source ownership, additive surfacePalette result and preview reading.
No dependencies, backend, deployment, staging or commits.

Applicable accessibility: exact quantised text/control/focus contrast on changed
backgrounds; labelled native swatch buttons and copy announcements; 320px reflow
with200% text/spacing overrides; unchanged article semantics/content. Use existing
scans for newly changed default product palettes (Default/Minimalist/Playful) and
the main catalogue palette. Actual zoom/AT and aesthetic acceptance remain manual.

Complete: source validation now rejects each neutral/page/section/raised sibling
substitution. All228 compositions retain their parent surfaces;127 corrected.
Neutral/same-hue/#2563EB resolves page#EEF2F6, section#DCE5EE, raised#FFFFFF,
hero#395D7B rather than sage. SurfacePalette exposes exact applied HEX/provenance;
all14 background roles belong to named surfaces or the nine ramps. Main and
comparison palettes display authored and inverse-derived colours explicitly.

Shared/catalogue/app builds and focused types,32 contract cases (including2052
registered combinations,408 theme inputs and parent/membership negatives), six
ownership fixtures, four package boundaries and both generated freshness checks
pass.1368 v4 role maps remain distinct with unchanged minimum separation
.044299886976415584. Brochure compilation changed colours.ts/tokens.css/manifest
only, not fonts, layout or product selection sources. Legacy fingerprints pass.

Browser evidence: all-direction/default+inverse painted surface check passes;
five unchanged interaction cases pass in initial run. Seven affected palette/
theme/copy/comparison/scan cases pass after native button-name correction and
distinct comparison landmark naming. Five brochure cases pass (all eight selected
default definitions, changed Default/Minimalist/Playful scans, preserved dark
Historical/Futuristic at1440/320).19 retained final axe4.14.0 reports have zero
violations/incomplete. No scanner rules, thresholds or timeouts relaxed. Retain
both failed aria-name attempts alongside final evidence under
.cache/design-surfaces-2026-11-08/ and /tmp/design-surfaces-*.log. Reruns cover only
affected proof; no unchanged font/profile matrix. Native labels include visible
text/spaces rather than overriding it with an incomplete ARIA name.

README skill: scoped source/reader review and135 relative paths pass. Scoped
preparation and whitespace pass. Inspected actual palette and brochure captures;
live5185/colour and5186 both serve rgb(238,242,246) page with zero page errors.
Review those URLs; no need to restart servers. Human visual approval, actual
zoom/AT and conformance remain unproved. No commit/deployment operation performed.

User approved the proposed repo implementation. Continue in the recorded October31
worktree; preserve existing article/accessibility/candidate-preview changes.
No Git publication, deployment, font reassessment or backend authority is implied.
Apply [colour foundations](../../standards/colour-foundations.v1.md) and existing
accessibility/product-owned-design standards. Existing chat-only diagnostic
exception covers local design errors; do not modify Core/server diagnostics.

## Pre-edit ownership / predicate inventory

- Shared: closed colour values/policies/roles; bounded conversion, quantisation,
  monotonic ramps, native sRGB contrast and deterministic failure/adjustment.
- Catalogue: unique12 presets,19 existing direction IDs,3 recipes each, known
  defaults, versioned metadata and generated freshness. No font data changes.
- Product compiler: closed v2 versus explicit colourless v1; recipe/version
  compatibility and all-output validation before writes; selected provenance.
- Preview: validated local state, seed retention, optional secondary, honest
  unsupported themes, labelled native controls, safe copy feedback and reflow.
- Brochure: app-owned article adopts compiled semantic variables; shell stays
  independent. Shared provider still rejects arbitrary styles.

## Milestones

- [x] M1 — colour contract, governance, recipe template and scoped proof owners.
- [x] M2 — pure shared engine and three neutral treatments across twelve seeds.
- [x] M3 — live colour workbench, ramps, applied pairs and collapsed rationale.
- [x] M4 — product v2 selection, compilation and brochure article consumption.
- [x] M5 — eighteen further directions, deterministic684-case coverage and guides.
- [x] M6 — selected runtime definitions, shared ColourScope and brochure primary picker/reset.

## Evidence and limits

### Correction: near-black dark surfaces — 2026-11-08

User rejects the first dark treatments as too light/inverse. Correct only the
two supported directions' Dark appearance: near-black page/section/card/hero,
restrained palette tint, and no inverse/high-contrast large-surface override.
Preserve Default outputs, typography/layout, current direction scope and the
unfixed separate surface-family audit findings. Enforce shared dark bounds, not
app CSS overrides. Advance theme engine to v6 and explicitly regenerate selected
runtime definitions; unwrapped engine-v4 remains unchanged. Same fixed local
errors and existing chat diagnostic exception; no Core/server predicate changes.

- [x] D1 — enforce near-black bounds, correct authored sources and dark application.
- [x] D2 — regenerate through owners; focused theme/runtime/browser checks and captures.
- [x] D3 — update bounded guides and hand off the live previews.

Complete. Dark page/section/raised/hero source colours are now close to black with
small manuscript/botanical/metal/cyan/violet/lime tints. Shared validation enforces
post-HEX darkness/chroma limits both on policies and final applied roles. Dark
suppresses primary-filled inverse pages and accent-filled high-contrast heroes;
secondary actions use raised surfaces, status backgrounds the darkest stop.
Default roles/ramps remain unchanged. Both owners regenerated successfully;
only selected runtime/provenance changes, not product token/font CSS. Runtime-v4
now requires theme-engine-v6; stale v5 rejects explicitly. Source/policy shapes
and recipe-v4 stay unchanged in this unpublished correction.

Shared/catalogue and both consumer builds/types pass.16 focused theme/product/
scope cases pass, including408 request/secondary cases, unchanged defaults,
near-black final roles for every relationship and negative light/saturated/stale
inputs. Six ownership fixtures, fresh product generation and scoped preparation
pass. Four brochure theme cases (two designs x1440/320px, settings open/closed)
and one focused catalogue theme case pass; the latter checks48 actual painted
surfaces across both directions and all six relationships.10 raw axe4.14.0 reports
have zero violations/incomplete. Source/reader review,115 guide paths and whitespace
pass. Existing font-personality chunk warning is unchanged; no broad font/profile,
full old browser/audit matrix, deployment or Git operation was run.

Inspected live Historical/Futuristic captures: Historical page#100D0E,
hero#191316; Futuristic page#080D0F, hero#101A1E. Live brochure HTTP200/no errors.
Evidence: .cache/design-nearblack-2026-11-08/ and /tmp/design-nearblack-*.log.
Review http://localhost:5186/ or http://localhost:5185/colour, selecting a supported
Historical/Futuristic design and Dark. Inspection chrome stays outside the specimen.
The earlier cross-family Default surface/inspector audit findings are unchanged
and remain a separate unimplemented correction. No wider theme expansion or
accessibility conformance claim is made.

### Follow-up: selectable default/dark themes — 2026-11-08

Approved first milestone: Historical/Futuristic only; preserve their current
default appearances and all existing legacy recipe/engine results. Catalogue
authors dark family treatments; shared theme wrapper resolves existing roles;
product explicitly selects capability/default; both apps offer only supported
themes. No fonts/layout/primary-request changes, new dependencies, persistence,
Desert/OS preference, backend, deployment or Git operations.

Predicate/consumer inventory: closed theme-set fields and complete family
coverage; identical theme routing/anchors and dark reading surfaces; unsupported
theme/legacy/version rejection; quantised26-pair contrast, detached/frozen runtime;
source-v3 theme/default subset and validate-before-write compiler; default role
compatibility; catalogue selection/rationale/comparison and product runtime scope;
focus/DOM/content/font/layout/primary/scroll retention and mobile geometry.
Existing chat-only diagnostic exception covers local fixed ColourInputError and
DesignConfigurationError paths; no Core/server diagnostics changes.

- [x] T1 — versioned theme contracts, authored two-direction treatments and tests.
- [x] T2 — product selection/compiler and catalogue/brochure controls.
- [x] T3 — connected scoped proof, guides and live first-pair review.

First pair complete. Shared/catalogue and both app builds pass; brochure/test
types and scoped metadata/drift/selector preparation pass.18 colour cases include
408 theme/request/secondary checks, unchanged default roles/ramps and negative
contracts. Four compiled boundaries,13 product/scope cases and six ownership
fixtures pass.11 production brochure cases and11 catalogue colour browser cases
pass, including both dark designs at1440/320px, settings open/closed, native theme
keyboard/focus, retained DOM/content/fonts/layout/primary requests/scroll, per-design
choices, geometry and honest unsupported-theme fallback.17 retained axe4.14.0
reports have zero violations/incomplete findings. Generation is fresh;176 guide
paths and source/reader review pass. Existing large font-personality chunk warning
is unchanged. No full font/profile/accessibility history or deployment run.

Retained initial failures: a compiler object-brace syntax error; dark lime rounding
changing a registered composition's family membership (authored ceiling corrected
from.40 to.39, unchanged validator); legacy selection validator wrongly accepting
dark (preserved its light-only contract and introduced validateThemedColourSelection,
without changing the failing test). Corrected builds/preparation precede the final
passing proof. Logs: /tmp/design-theme-*.log; captures/raw browser reports:
.cache/design-themes-2026-11-08/. Live brochure HTTP200/no errors at
http://localhost:5186/; catalogue at http://localhost:5185/colour. Both support
Default/Dark for Historical/Futuristic; the other directions remain default-only.
Inspected rendered Historical/Futuristic captures. Broader direction expansion,
Desert, OS preference, persistence, AT/other-browser and conformance review remain
deferred. Automated success is not perceived fit or user visual acceptance.

User review raised a separate existing palette/inspection defect: Neutral +
same-hue +#2563EB selects neutral-slate-blue, whose authored page/section/raised
surfaces are#E9EFE5/#D4E0CD/#F8FBF4. Its rationale explicitly says balanced sage.
These direct surface HEX values are absent from exact generated ramp stops
(though present in applied-pair cards). Same-hue currently constrains companions,
not surface hue/neutrality. Diagnosed without modifying palette/inspector sources;
recommend clarifying/enforcing surface intent and exposing all applied surface
swatches before further theme expansion. This new fix is not yet authorized.

### Follow-up: distinct preset compositions — 2026-11-08

User requests richer coverage with a distinct palette for every direction,
relationship and default primary HEX. In progress: preserve the57 accepted hue
families and add228 explicit compositions (twelve per direction). v4 selection
first finds the nearest accepted family, then uses the original request hue to
choose a composition inside it. Shared v3 keeps its prior meaning. Advance the
unpublished catalogue recipes and the two explicit product selections to v4;
runtime v3 and engine v4 record the expanded candidate contract. Old v3 source
selections reject instead of silently changing. Grey retains the base fallback.

Owners/predicates: shared closed12-composition policy, parent membership, nearest
family routing, bounded primary hue, deterministic ordering and detached runtime;
catalogue complete preset coverage, source rationale and references, global1368
unique role maps and a minimum.04 maximum OKLab separation between any two preset
results within one direction/treatment (applied expressive/reading/control roles).
This project guard is not a universal perception threshold or psychological fit
claim. Validate before writing generated outputs. Product emits only its selected
direction, not catalogue descriptions. Preserve all font, server and deployment
surfaces. Existing diagnostic exception applies to these local predicates.

- [x] M15 — twelve explicit compositions per direction and closed v4 routing.
- [x] M16 — duplicate/separation gate, connected product compilation and preview.
- [x] M17 — focused proof, source-backed guides and live review URLs.

Initial full coverage had1368 unique role maps but two high-contrast preset pairs
fell below.04 separation (minimalist lime/cyan and serious yellow/cyan). Authored
restrained rose/wine companions for the cyan compositions fix those collisions;
the gate is unchanged. Current source resolves1368 distinct cases, minimum
separation.044299886976415584. These checks describe applied-colour diversity and
contrast, not emotional calibration. The generator shares numeric candidates
once per direction instead of repeating them in every recipe; generated source
is454341 bytes.

Complete:15 colour cases (including all2052 new/legacy default combinations,
1368-case uniqueness/diversity, reachable variants, ordering/custom/grey/closed
contracts and runtime detachment), four compiled boundaries, eight shared/product
cases, four scope/app-binding cases and six ownership fixtures pass. Ten catalogue
browser cases and three product-primary cases pass. Seven raw axe4.14.0 reports
have zero violations and zero incomplete findings. Both builds/types and colour/
product generation freshness pass;178 relative guide links and scoped metadata/
drift preparation pass. The unchanged font-personality chunk warning remains;
the colour chunk is350.89kB and the selected brochure bundle267.24kB.

Live HTTP200 and rendered-browser probes confirm http://localhost:5185/colour and
http://localhost:5186/ with no page errors. Requested blue resolves to Historical
#71A286/historical-botanical-blue versus Futuristic#7D53DB/futuristic-plasma-blue;
Kanbien default resolves#395D7B/neutral-slate-blue. Original requests are retained.
Guides explain the actual two-stage mapping, new types and selected-only runtime
without rewriting unrelated typography sections. Evidence and raw reports:
.cache/design-compositions-2026-11-08/. No full font/profile/history, backend or
deployment suite was run. Browser checks do not establish aesthetic acceptance,
whole-site conformance or audience interpretation. Custom/explicit-secondary
inputs are contrast-validated but the distinctness matrix covers the twelve
registered auto-secondary presets, not every possible HEX. Visual review remains
the user's next step, not a prerequisite for rating methodology or automated fit.

### Follow-up: direction-led palette selection — 2026-11-08

User approved reference-backed accepted palettes and nearest-hue mapping. The
requested seed is a preference, not an immutable rendered primary. Direction
owns three accepted families; shared code selects the closest primary hue with
stable ties/grey fallback, maps optional secondary within that family and applies
the six treatments without introducing unaccepted hue rotations. Inverse uses
resolved primary. Preserve requested values separately across direction changes.

- [x] M11 — shared v3 contracts/selector and Historical/Futuristic reference pair.
- [x] M12 — three authored families for all19 directions with source/rationale data.
- [x] M13 — catalogue mapping/readouts/comparison and bounded product/runtime migration.
- [x] M14 — connected scoped checks, source-backed guides and live handoff.

Ownership/predicates: catalogue owns references,57 families and six treatments per
direction; shared code owns bounds/closed shapes, circular selection, tie/grey
behaviour, accepted hue provenance, quantised contrast and surface compatibility.
Product compilation emits only its selected direction's numeric/HEX candidates,
not references or the whole catalogue. App holds the original request, renders
resolved readouts and preserves focus/content. Explicit product migrations select
recipe v3; old v1 recipes/runtime remain bounded compatibility. Unpublished v2
catalogue recipes advance explicitly to v3, not silently reinterpret version2
source selections. No fonts, server diagnostics, dependency or Git work. Existing
chat-only local design diagnostic exception applies. References are contextual
authored design inspiration, not psychological calibration or expert user scores.

Complete. The accepted-palette contract and pure selector map hue to a registered
anchor with stable ties/defaults, retain requested/resolved values and constrain
secondary/accents to the selected family. Explicit surfaces, neutral anchor and
tonal curves replace universal near-white canvases. Reference records explain
source cues, review date and authored adaptations; no artwork or extracted movie
HEX claims are included. Catalogue has57 families and114 v3 treatments plus57 v1
compatibility recipes. Shared legacy v2 policies remain versioned compatibility;
unpublished catalogue v2 selections reject rather than silently advance.

Same#2563EB request: Historical resolves#315742/historical-botanical with#E9E0C8
page; Futuristic resolves#7C3AED/futuristic-plasma with#100D20 page. The workbench
shows these side by side with identical content/input/treatment, unique IDs and
distinct region names. Source rationale stays collapsed. Kanbien explicitly
selects neutral--same-hue v3 and emotional--nearby-hue v3 while retaining original
blue/purple/amber requests and unchanged typography/layout/assets. Product runtime
v2 definitions carry just each selected direction's three candidates, not source
references or other directions. Shared scope applies resolved values and the
brochure shows the original picker request beside resolved HEX/family.

Final proof: twelve colour cases include2052 preset/recipe combinations and342
accepted-family/treatment probes, nearest-hue/grey/order/closed-shape/identity
negatives and five opposite-direction comparisons. Four compiled-boundary cases,
eight shared/product contracts, four runtime/scope cases and six ownership fixtures
pass. Nine catalogue browser cases and three brochure cases pass. Seven raw
axe4.14.0 reports have zero violations and zero incomplete results; comparison also
reflows at320px with200% text and spacing overrides. Builds/typechecks, generated
freshness,1749 metadata headers,177 relative links and whitespace checks pass.
An existing unchanged font-catalogue chunk-size build warning remains outside scope.

Retained failures: corrected new test tuple typing; existing runtime-detachment
assertion caught freezing the legacy caller's policy object. Restored detached
copying, added caller-unfrozen assertions and rejected contradictory recipe/policy
identity. Refreshed compiled/frozen inputs and reran connected proof without
weakening assertions, scanner rules, thresholds or timeouts. First and final
browser reports/logs are under .cache/design-direction-2026-11-08/. README skill
kept the public API and consumer guides source-backed. No full font/profile suite,
new dependencies, Core diagnostics, Git action or deployment.

Review http://localhost:5185/colour: select Historical, leave requested blue,
enable Compare another direction and choose Futuristic; then explore the six
treatments, reference rationale and other inputs. Review http://localhost:5186/:
picker keeps requests, readout shows resolved colours, switching/reset retains
existing behaviour. Live probes confirm both render without page errors and a
brochure#DC2626 request maps to#9A6249/neutral-clay. Numerical difference is not
proof of audience interpretation; aesthetic acceptance, actual zoom/assistive
technology and complete conformance remain unproved. The settings are local,
not persisted product configuration.

### Follow-up: accent and six relationships — 2026-11-08

User approved nine families, six named pairing strategies per registered direction
and less competing visual weight. Keep the twelve presets/nine axes/nineteen
directions distinct. Shared engine v2 adds bounded accent roles and soft tonal
curves; inverse is an application policy with exact seed background and validated
adaptive foregrounds, not a theme or CSS inversion. Existing version1 recipe
policies and their original24 roles retain their behaviour. New version2 recipes
are additive; product selections stay unchanged until an explicit migration.
The existing chat-only diagnostic exception applies to these local closed errors.

- [x] M7 — closed v2 policy, ninth family, semantic accent and inverse application.
- [x] M8 — six authored relationships for19 directions; retain57 legacy recipes.
- [x] M9 — workbench controls/specimens and selected product/runtime compatibility.
- [x] M10 — focused numerical/catalogue/product/browser evidence and source-backed guides.

Predicates: schema version/strategy/application consistency; exact recipe coverage;
bounded chroma and hue policy; preserved explicit secondary; deterministic gamut
handling; real quantised semantic pair contrast; primary retained as inverse page;
safe runtime definitions; no catalogue data in product browser closure. Semantic
application constrains accent area through small badge/inline examples, not an
unfounded universal percentage rule. No font, dependency, backend or Git work.

Complete. Engine oklch-srgb-v2 adds28 roles/26 validated pairs and softened v2
ramps; legacy original24 role fingerprints match both existing product designs.
All57 legacy source records also match their pre-edit values. Sources contain114
new recipes plus57 legacy choices. The workbench starts on same-hue, groups legacy
choices separately, retains relationship/seeds across directions and displays
accent badge/inline use. Brochure article consumes subtle accent; its two selected
recipes remain unchanged. Version2 product/runtime support is exercised for all
six selections in the compiler and through inverse ColourScope rendering.

Final focused proof: eight colour numerical/catalogue cases including2052
combinations and custom inverse/explicit-secondary edges; four compiled-boundary
cases; eight shared/product contracts; four runtime/scope/app-binding cases; six
ownership fixtures. Builds/typechecks and generated freshness pass. Eight colour
browser cases and three brochure primary cases pass. Six retained whole-page
axe4.14.0 reports have zero violations and zero incomplete results. Metadata1749,
147 relative links and whitespace checks pass. Live5185/5186 probes confirm nine
families, exact blue inverse page, brochure primary/accent and no page errors.

The first numerical run caught a linear highlight curve whose pale-blue output
was unchanged after gamut clipping. Corrected the curve (quadratic falloff) and
reran affected proof. First browser8/8 evidence remains under
.cache/design-accent-2026-11-08/initial-browser; final reports/logs are retained
beside it. Primary action boundaries now use the existing validated control-border
role so inverse fills do not erase control identity. No assertions, timeouts,
scanner rules or contrast thresholds were relaxed. The README skill kept changed
API/consumer guides source-backed; no unchanged font/profile suite was run.

Manual review: open http://localhost:5185/colour; select a direction and primary,
then compare all six relationships, including explicit secondary and inverse.
Inspect accent ramp/badge/inline examples and the collapsed rationale. Brochure
http://localhost:5186/ retains its two legacy selections plus live primary/reset;
selecting a new relationship there requires explicit product-source compilation,
not an app-local catalogue picker. Human aesthetic acceptance, actual zoom,
assistive technology and broader conformance remain unproved. No commit/deploy.

### Follow-up: brochure primary control — 2026-11-08

User authorized the live brochure picker. Emit only selected validated runtime
definitions from the existing product compiler; expose a separate shared React
ColourScope rather than allowing arbitrary provider/app token overrides. App
binds definitions to its supplied registry; local per-design primary choices,
reset, content/focus retention and colourless fallback are in scope. Secondary
math, recipes, defaults, assets, unsupported themes and persistence stay unchanged.
Complete. Three focused definition/scope/app-binding cases, seven shared/product
contracts, four compiled-entry boundary cases and six ownership fixtures pass.
The production browser run passed13 cases including picker/reset/per-design
memory, content/focus retention, reflow and two custom-primary scans. Its two
keyboard cases still assumed the design selector was the final sidebar control;
updated the reverse Tab route to exercise the new native picker, then reran only
those two cases: both pass, including forced-colour focus emulation. No assertion,
timeout or scan rule was weakened. Ten raw whole-page reports have zero violations
and zero incomplete results. The initial report/traces are retained in
.cache/brochure-primary-2026-11-08/first-run-test-results; focused final logs are
in the same cache. Live HTTP200 probe confirms enabled picker, applied#DC2626 and
no page errors. Build/typecheck, metadata1749 and34 relative guide links pass.

New selected colours.ts contains only the two approved definitions. Colourless
consumers retain a disabled control. No new dependencies, font matrix, catalogue
colour reassessment, secondary-rule change, source-default change or Git action.
README skill updates trace the new optional API and runtime consumer accurately;
actual zoom/assistive-technology/aesthetic acceptance remains separate.

Implemented. Six numerical/catalogue cases (including all684 combinations),
three compiled browser-boundary cases, seven shared/product contract cases and
six ownership/negative fixtures pass. Five colour workbench browser cases and
all twelve production brochure cases pass. Ten retained whole-page scans (two
colour treatments and eight brochure states) report zero violations and zero
incomplete/needs-review items. The isolated negative fixture still reports the
expected unnamed-control finding. Both frontend builds and preview types pass;
product/colour generation is fresh. Metadata1749 and141 relative guide links pass.

Initial declaration/type errors were corrected at their source. A selector gap
rejected direct npm argv; a governed wrapper corrected it without relaxing the
validator. The first browser run exposed mismatched swatch names and small text
using a non-text cue colour; both were fixed. Lazy-page keyboard proof now waits
for rendering before pressing Tab. Two clean scans together exceeded30seconds;
they now run as independent cases without changing timeout or scan rules.
The live catalogue needed a restart after adding public package exports.
Failure logs remain under /tmp/design-colour-*.log; final reports/screenshots are
in the apps' ignored test-results directories. No unchanged font/profile matrix,
deployment, commit, new dependency or font data change was performed.

Review: http://localhost:5185/colour and http://localhost:5186/. Recipes are
proposed creative treatments, not objective audience/perception mappings.
Mixed/leaning combinations and dark/desert remain unsupported. The completed
initial slice consumed compiled colours only; runtime primary support is the
separate follow-up above.

Browser scans do not certify conformance; manual
assistive-technology, actual zoom/high-contrast and aesthetic acceptance stay
unproved until evaluated. The README skill kept guides tied to actual public
exports, source/consumer flow, commands and these limitations.
