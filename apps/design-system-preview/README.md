<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.preview.readme
version: 8
status: active
created_on: "2026-11-02"
updated_on: "2026-11-07"
layer: 03.product
domain: packages.design-system
disciplines: [frontend, architecture]
kind: readme
purpose: Explain the local layout specimen, inspection controls and actual browser proof.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.readme
  path: .agentic/03.product/design/README.md
-->

# Layout and typography preview

Open this app to inspect one shared 24-track grid under two design configurations.
It consumes the package's public React and CSS exports; it has no database,
platform server or product workflow dependency.

## Product ownership

This app is hosted by [design-system-catalogue](../../products/design-system-catalogue/README.md).
Its public root exports metadata only; ./browser exports App, and ./inspection.css
exports app-local chrome. The product supplies document, browser bootstrap,
registry and Vite configuration. The app consumes shared components from
@kanbien/design-system and authoring data/provider/styles from
@kanbien/design-catalogue. It does not own a customer-selected design registry.

## Unified typography page

Open /typography. The previous /art-direction address now opens the same page
and changes the address to /typography; public navigation has only Layout
foundations and Typography. Choose one of nineteen authored directions while the
same complete specimen stays mounted. This is a review tool, not a saved design.

The Reference direction dropdown lists Neutral and eighteen single-spectrum extremes.
Font pairing currently lists five coordinated treatments for that direction: the
original reference and four authored alternatives. Case/slider changes restore its original
pairing; switching the pairing preserves the nine spectrum coordinates.
Nine native three-stop sliders show each spectrum's two ends and neutral.
Selecting an extreme resets the other eight axes to neutral. The dropdown and
sliders always describe the same authored treatment. Leaning positions, mixed
combinations and interpolation are not implemented in this nineteen-direction slice.

Hide settings gives the specimen the full available width; Show settings restores
the current choice. The sidebar is beside the content on wide screens and above
it on narrow screens. Visual spectra, rationale and shared expression rules start collapsed.
Expand Visual spectra to adjust the nine sliders; closing it preserves their values.
The header remains visible while scrolling. Reload normally restores Neutral;
an explicit direction/pairing URL restores its named authored choice instead.

The specimen contains banner, eyebrow, title, subtitle and paragraph,
followed by ordered and unordered lists in the shared responsive two-column
24-track composition. Lists stack when their available width is narrow. Ordered
markers repeat number/letter/roman across six levels; unordered markers repeat
filled-circle/hollow-circle/filled-square/hollow-square across eight levels.
Quote, block code, caption/helper, h1-h6 and a paragraph with bold, italic,
strikethrough, underline, highlight, insertion/deletion, superscript/subscript and
inline code follow. Heading levels are catalogue specimens, not a recommended
document outline.

Labels below role names report computed primary family, pixel size and weight;
they update after selection and resizing. Display has a preview-only responsive
cap and paragraph measure is capped at 65ch. These are inspection constraints,
not new design tokens. The starting pairing's five faces and any local font
experiments are observed by the existing font-loading status; failure retains
fallbacks and is not reported as ready.
No new font assets, tokens or provider API are introduced.

### Try fonts within a pairing

Choose a direction and Font pairing as the starting point. Use the Previous/Next
chevron buttons beside the category/font metrics to cycle eligible fonts. There
is no dropdown, expanded menu, helper text or extra control row above the specimen.
Each cycle contains the starting font and different-family eligible alternatives;
it wraps in both directions. Disabled arrows mean there are no eligible alternatives.
You can combine changes
independently. For example, change Banner, then Paragraph: Title and the headings
keep their starting fonts. Paragraph also changes both lists and Inline styling;
Inline styling's menu controls that same body role. Heading 1 is the single font
control for H1–H6: all six inherit that choice while retaining their own sizes and
spacing. H2–H6 have no individual controls. Title stays independent. Code retains
its monospace recipe and has no font controls.

These menus use the same assessed eligibility as Font candidates. Title/headings
use heading support; eyebrow/caption/helper use interface support; paragraph,
subtitle and quote use reading support. Banner has its own display role; Brand
identity is no longer an active specimen, token or eligibility role. An alternative
must also have at least 75/100 authored fit to the active
extreme in the registered direction's spectrum settings, using the existing strong
match threshold. Empty lists stay empty: Starting pairing remains available but
no weaker match is silently admitted. Current directions have just one non-neutral
axis; mixed/leaning matching is not implemented. Neutral has no scored endpoint,
so its options are limited to that role's fonts in its five registered pairings,
alphabetically, rather than the entire catalogue or an invented neutral score.
A font's role/endpoint eligibility does not establish that the new combination is
a good pairing, or that all its secondary signals appear neutral.

The existing sidebar Direction & rationale starts collapsed and contains the
optional Include restricted short-large display fonts checkbox, applicable only
to Banner. It admits only direction-matching conditioned display candidates.
Turning it off restores a selected restricted face. Current experiment reasons
and conditions are in that same collapsed panel, not alongside the specimen.
The compact notice above the specimen marks changes as unsaved and unreviewed.

The specimen uses the selected font's assessed native weight and style. Sizes,
line heights and other layout settings stay at the starting pairing's values;
local letter spacing resets to zero rather than carrying another face's tracking.
Computed labels and Fonts ready update as faces load. The arrow controls do not
download every font in the catalogue; only the active faces are requested.

Cycle back to the starting font to undo one change. Restoring Heading 1 also
restores all six heading levels. Restore starting
pairing clears all experiments. Choosing another Font pairing or Reference
direction also clears them. Switching Typography view retains
them for this visit, but reload/navigation clears them: they are not saved in URLs,
design tokens or the authored recipes. Arrow buttons support normal Tab, Enter
and Space behavior, with focus retained as the font changes.

| File | Responsibility |
| --- | --- |
| [TypographyWorkbenchPage.tsx](src/pages/TypographyWorkbenchPage.tsx) | TypographyWorkbenchPage owns local selection/sidebar state; its private TypographySheet, RoleSample and ListBranch helpers render public package components, computed labels and native nested lists. |
| [typography-workbench.css](src/pages/typography-workbench.css) | Preview-only chrome, sidebar/heading/reading constraints and responsive presentation. |
| [RoleFontMenu.tsx](src/inspection/RoleFontMenu.tsx) | Lazy eligible-font query and bounded previous/next cycle; supplies registered native faces to local specimen state, not the public provider API. |
| [App.tsx](src/App.tsx), [PreviewNavigation.tsx](src/inspection/PreviewNavigation.tsx) | One public typography route, old-address alias and separated regression fixture navigation. |
| [typography-workbench.spec.ts](tests/typography-workbench.spec.ts) | Focused actual-face, nineteen-direction, controls, semantics, geometry, narrow/RTL/enlarged, alias and failed-font recovery proof. |
| [typography-font-menus.spec.ts](tests/typography-font-menus.spec.ts) | Local role isolation, eligibility, restoration, keyboard, loading and contained menu behavior. |

The page imports generated artDirection and typographyCalibrations metadata via
the package's public entry point. An existing typed DesignProvider calibration
ID selects complete generated CSS; browser code does not resolve raw source JSON,
score fonts or fabricate a recipe. The [source guide](../../packages/design-system/README.md#proposed-typography-calibrations)
explains that generation boundary.

## Art-direction review

1. Open /typography and choose a Reference direction. There are exactly nineteen.
2. Wait for Fonts ready, then assess banner expression separately from
   paragraph, lists and interface/helper legibility.
3. Try each of the five Font pairing choices without changing the direction.
   Expand Direction & rationale for the intended cue, each role's reason and
   Watch for cross-axis interpretations.
   About these fonts describes the added faces, their visible features, limits
   and suggested companions. These descriptions are proposals, not scores.
4. Expand Visual spectra and use a slider or another dropdown choice; all controls stay synchronised.
   Only one spectrum is non-neutral at a time.
5. Hide settings to see more of the page. Resize, use browser zoom and try native
   keyboard controls; code owns its local horizontal scrolling.
6. Record reference / role / cue visible or missing / readability issue /
   desired correction. Selection does not record keep/change/reject approval.

For the nine-spectrum additions, choose Fantasy, Sci-fi, Horror, Romantic, Rural
or Urban in Reference direction and try all five Font pairing options. The last
three sliders select those same directions; selecting an extreme resets the
other eight axes to neutral. Five positions per axis are defined in the brief,
but the preview deliberately offers only neutral and single-extreme treatments,
not unreviewed leaning or mixed combinations.

To inspect an individual family's added ratings, choose Font assessments in
Typography view and select a family. Its table includes Fantasy, Sci-fi, Horror,
Romantic, Rural and Urban alongside the twelve retained judgments. Strong display
fit does not remove its reading/interface restrictions. See the
[migration review](../../docs/03.product/design/font-personality/nine-axis-migration-2026-11-06.md)
for preserved history, actual captures and verification limits.

Working definitions and actual fonts need separate review. The
[tracker](../../.agentic/03.product/design/plans/implementation/brand-art-direction-v1.md)
records the current slice and proof limits. Focused preview verification is not a
claim that the preceding legacy full regression passed or that typography is
human-approved.

## Assessment-based font candidates

Choose Typography view → Font candidates, or open /typography?view=candidates.
The [candidate view](src/pages/FontCandidatesView.tsx) calls the package's public
selectFontCandidates function using generated assessments/assets, not a second
set of scores. Its header reports 240 assessed families, 132 used in 95 recipes
and 108 not yet paired after identity-role retirement. All fonts remain available;
unused does not mean unsuitable.

Select Target extreme, Usage role and Minimum authored fit. Results order by
target fit then font ID and show confidence separately, role conditions, exact
native instance and cross-axis signals. Expand All other endpoint judgments to
see all seventeen secondary scores/reasons/caveats. No neutral or mixed-profile
distance is inferred and no automatic coordinated pairing is generated.

Supported roles are the default. Include restricted short-large display
candidates is an explicit banner-only option; the result retains its
restricted label and observed conditions. It is disabled and cleared for
heading, reading and interface. Empty results remain empty rather than silently
weakening the fit/role requirements. The list itself uses system text and does
not load hundreds of font specimens at once.

Inspect actual font specimen opens the existing selected-family assessment.
Open a paired specimen is available only for an existing authored use in that
role, and names the direction/pairing in the URL. For example,
/typography?direction=urban&pairing=urban--layered-city-sign selects the new
Bungee Inline/Monoton treatment. Switching views locally retains the selected
pairing; unrequested reloads still reset it. Candidate controls are local and
unsaved. The [browser cases](tests/font-candidates.spec.ts) cover these paths and
capture all 38 newly authored combinations; screenshots are review evidence,
not accepted visual baselines or universal legibility certification.

## Preserved legacy test fixtures

The old catalogue and reference-review renderers remain at /__fixtures/typography
and /__fixtures/art-direction for regression proof. They are not linked from the
public navigation and do not add more cases to the nineteen-choice workbench.
Existing tests enter these explicit fixtures, retaining their old engine,
loading, mapping, marker and provider assertions. The new workbench tests own
public navigation and composition.

These retained controls belong to /__fixtures/typography, not the public page.
The subsequent font-foundations v2 extension uses this same route. Expand the
font profiles/fallbacks, weight/style/tracking/kerning comparisons and computed
role settings panels beneath the specimen. The first uses generated public
metadata, the second is inspector-only CSS requests, and the third reads actual
computed styles from the primary public-component specimen. These panels do not
save design overrides or certify installed font faces.

The five-position extension exposes 625 profiles, each with a collapsible creative
description and three recommended coordinated banner/heading/body sets with reasons. The
sixteen old extreme IDs retain labelled legacy alternatives but now recommend
stronger voices. Try Trusted Institution for ceremonial Cinzel, Technical
Vanguard for futuristic Orbitron, or Expressive Collective for poster-like Anybody.
Use Start at neutral for a measured Inter/Source Sans 3 voice.

The profile search and profile dropdown have been removed to keep the page in
view. Choose a voice using the four Core brand spectra sliders; a compact readout
names the resulting profile. Start at neutral resets the four spectra, and
Restore original removes the brand override and local font experiments.
Every slider has five
native keyboard stops: extreme, leaning, neutral, leaning, opposite extreme.
Each slider combination selects one exact profile; each change restores its
recommended pairing and scale. There is no continuous font blending.

Fonts are served by this app, not Google. The 240 bundled families supply 294
Latin faces, with exact pinned versions, hashes and retained OFL notices.
The catalogue has 67 variable and 173 static families. Single-weight fonts retain
real supplied weights independently of normal headings. The four-role specimen
shows identity, campaign, heading and reading choices together.

The font-stack inspector mounts twelve cards initially when expanded. Search by
family/ID to mount matching samples, or explicitly show all fallback stacks.
Closed catalogue and weight/style comparison panels do not mount their samples;
merely changing profiles does not load unused comparison faces.
FontLoadingStatus consumes a compact
generated family summary rather than the full asset provenance manifest.

The status below the controls reports loading, ready, failed, unsupported
inspection or system-font selection. Failed requests retain fallbacks; reload
to retry. Status observes requested Latin faces, not every character or local
system-font availability. The footer links the bundled notices.


The [marketing tracker](../../.agentic/03.product/design/plans/implementation/marketing-typography-v1.md)
records this extension's proof and open human visual review.


## Start and stop

From the repository root, install the workspace dependencies if needed, then:

```bash
npm run design:dev
```

The command checks generated tokens, builds the public package and starts Vite
on a local address, normally `http://127.0.0.1:5185/`. If that port is occupied,
Vite chooses another and prints the actual address. Use that printed URL.
Stop the server with Ctrl+C in its terminal. A URL from an earlier session
does not mean a server is still running.

Package source needs rebuilding after changes; the
[package guide](../../packages/design-system/README.md) describes its watch command.
Token changes use `npm run design:tokens` rather than editing generated CSS.

## What to inspect

On /typography, start with Start at neutral or the four Core brand spectra
sliders. Inputs use min 0, max 4 and
step 1 with readable current-position labels. Font settings contains two selects offering
only approved pairings and scales. Recommended and retained legacy pairings
are separated. Restore original removes the brand override; initial slider
positions are a neutral exploration reference, not an active typography override.

The sticky header keeps controls available while scrolling, with Layout and
Typography navigation beneath them. Use Minimize controls to leave just its
compact toolbar and navigation; Expand controls restores your current settings.
Its editable area scrolls internally and the whole header is bounded below half
the viewport. Font settings, Profile description and Layout settings start
closed. Expand them to change pairings/scales, read intent or adjust the grid.

Each text style has a requested primary font name and actual computed size below
its label. The size follows responsive limits and enlarged-text inspection.
The complete fallback stack is available on the label's title and in the font
inspector; a requested family name does not prove that face loaded on the device.

Switch cycles approved recommended fonts for that style only, then returns to
the current global pairing. For example, choose Grand Storyteller and click
Switch beside Banner: the banner gets the next approved banner face, while
headings, body text and the global profile remain unchanged. A nested public
DesignProvider scopes the complete approved tuple around only that sample; the
app never writes arbitrary font styles or resolves token JSON in the browser.
Banner weights follow the approved face; ordinary profile metrics and
the chosen scale are retained. A local loading status observes only the changed
role's requested face and reports fallback on failure.

Original design explores the neutral profile's alternatives locally, without
turning on a global profile. This can change that sample's neutral metrics too.
Code and eyebrow have shared fonts across pairings, so their Switch buttons
are disabled with an explanation. Experiments apply to that role in every
displayed column and comparison, not the independent nested example or lists.
Changing profile, pairing, scale or design clears experiments. This is preview
state, not a new persisted design definition or production override API.

The global selection changes the existing specimen, comparison, outer nested example
and computed-role inspector. The inner nested provider remains independent.
Layout controls still change the grid, not the profile. No local storage, server
preference or repository write occurs; refresh restores original design settings.
The profile summary displays requested stacks and limits, not installed faces.

The controls choose the design, page-width mode, composition, centre/start
container placement, direction and specimen maximum width. The maximum-width
control is capped by the space actually available in the browser; the measured
content width is shown beneath the specimen.

Toggle the 24-track overlay, side-by-side designs, long content and enlarged
specimen text. A separate nested example uses an independent grid and a different
design scope. Inspect narrow specimens inside a wide browser as well as resizing
the browser itself.

White background, region outlines and inspector-label typography belong to this
app. The typography catalogue itself consumes the package's generated typography
subset and native APIs; its helper/caption text inherits colour. No colour/mode
contract is implied. New typography measurements remain candidates for review.

The catalogue starts with a Banner campaign sample, then title, subtitle, eyebrow, h1..h6, paragraph, inline/block
code, quote, caption/helper text, eight unordered levels and six ordered levels.
Every region in the selected composition receives the same catalogue. Compare
designs, narrow the specimen, enlarge content and try RTL. Block code can scroll
locally; a keyboard focus stop has a descriptive name. The heading catalogue
demonstrates roles rather than prescribing a product page's outline.

## Files

| File or folder | Responsibility |
| --- | --- |
| `package.json` | Public package/React dependencies and dev/build/browser commands. |
| `tsconfig.json` | Strict no-emit checking for app, configuration and browser tests. |
| `../../products/design-system-catalogue/frontend/index.html` | Product-owned document and mount point. |
| `../../products/design-system-catalogue/frontend/vite.config.ts` | Product-owned React development/build setup. |
| `playwright.config.ts` | Isolated browser test server on 5178, Chromium, one local worker/two CI workers, retained failure traces and output directory. It refuses to reuse another server silently; test timeouts are unchanged. |
| `../../products/design-system-catalogue/frontend/main.tsx` | Product bootstrap imports public app/CSS and supplies its registry. |
| `src/App.tsx` | Native navigation/pathname selection; typography lazy-loads as its own route bundle. |
| `src/pages/LayoutFoundationsPage.tsx` | Own inspection state and compose the primary, comparison and nested specimens. |
| `src/specimens/LayoutSpecimen.tsx` | Consume public layout APIs, render labelled regions and measure actual grid geometry with ResizeObserver. |
| `src/pages/TypographyPage.tsx` | Own typography inspection settings, comparison and nested-scope demonstration. |
| `src/specimens/TypographySpecimen.tsx` | Supply a native text/list catalogue to the existing measured layout specimen through its content slot. |
| `src/specimens/FontFoundationsSpecimen.tsx` | Inspect generated profile/fallback metadata, demonstrate bounded CSS requests and read rendered role settings after preview changes; no source JSON loader or production style-prop API. |
| `src/inspection/PreviewControls.tsx` | Labelled native controls with checked selection handling. |
| `src/inspection/PreviewHeader.tsx` | Sticky, minimizable controls shell; preserve disclosure/settings state while hidden and keep navigation beneath controls. |
| `src/inspection/PreviewNavigation.tsx` | Shared native links with the current specimen indicated. |
| `src/inspection/BrandSpectrumControls.tsx` | Map the four five-stop sliders to 625 profiles; expose a compact current-profile readout, neutral/original actions and closed intent/font settings. No profile search or dropdown. |
| `src/inspection/TypographyRolePreview.tsx` | Derive bounded alternatives from public profile summaries, isolate one sample with an approved provider, measure its requested font/actual size and observe its face. |
| `src/inspection/BrandProfileSummary.tsx` | Explain the selected recipe, font stacks, weights and limits using generated public metadata. |
| `src/inspection/FontLoadingStatus.tsx` | Observe selected banner/heading/body faces, or one role's supplied computed request, through FontFaceSet.load; reject empty/unavailable results and ignore obsolete completions. Never resolves source JSON or changes design state. |
| `src/inspection/TrackOverlay.tsx` | Position 24 inspection tracks using measured grid bounds/gap; no production layout responsibility. |
| `src/inspection/inspection.css` | Style preview chrome and specimens separately from package CSS. |
| `tests/layout-behaviour.spec.ts` | Actual geometry, responsive edges, switching, scope isolation, RTL, overflow and controls. |
| `tests/typography-behaviour.spec.ts` | Native tags, repeating markers, same-DOM switching, all compositions and narrow/RTL/zoom/code scrolling proof. |
| `tests/brand-profiles.spec.ts` | All 625 profiles and three recommendations in bounded batches, every retained corner pairing/scale, five-stop keyboard/default reset, descriptions and removal of profile search, computed metrics, scope isolation and both narrow RTL/enlarged designs; captures review candidates. |
| `tests/preview-controls.spec.ts` | Closed defaults, sticky/minimized navigation, computed labels, role-local cycles/reset, failed face loading and narrow RTL/enlarged keyboard use. |
| `tests/typography-controls.ts` | Explicitly open collapsed settings for contract/geometry cases, or drive the four actual native spectrum inputs and return every visited profile for exact font-request proof. No hidden app-state setter. |
| `tests/font-loading.spec.ts` | Same-origin WOFF2 bytes, all registered loaded families in bounded groups, no eager downloads, delayed/failing/obsolete loads, unsupported/empty APIs, per-profile web-font stress in both designs and a real Vite production-preview process with licence asset resolution. |
| `tests/layout-visual.spec.ts` | Capture deterministic screenshots for review. No unapproved golden baseline is treated as accepted. |
| `test-results/` (ignored) | Browser artifacts, screenshots and retained failure traces. |

## Verify and capture

```bash
npm run design:check
npm run design:preview:build
npm run design:catalogue:browser
npm run design:capture
```

Install the matching Chromium binary with `npx playwright install chromium`.
On a machine lacking browser OS libraries, the official
`npx playwright install-deps chromium` installs prerequisites with administrator
authorization. A restricted environment can supply isolated distribution
libraries through a process-local linker path; record that environment in the
session evidence rather than embedding machine-specific paths in config.

Browser tests cover both designs and all named compositions at 320/768/1440px,
container transitions at 639/640/1023/1024px of content width, long/enlarged content,
adjacent/nested scopes, preserved content on switching and labelled controls.
The tests use the installed browser; downloaded binaries alone are not proof.

Screenshot candidates remain in ignored test artifacts for user review.
Before governed check selection, run `npm run build --workspace @kanbien/design-system`
and `npm run design:preview:build`, then preparation: consumer proof fingerprints
the compiled workspace and the production bundle consumed by font browser tests.
design:browser performs both builds before Playwright, which uses its normal dev
server on 5178 and an isolated production-preview process on 5181 for one test.
That process is owned/stopped by its test; an occupied strict port fails instead
of attaching to or killing another process.
The browser/preview check wrappers rebuild deterministically, but a first stale
dependency rebuild must not be accepted as proof of its pre-build input bytes.
Delivery CI now builds that dependency and installs matching Chromium before
verification. See [Playwright CI setup](https://playwright.dev/docs/ci#github-actions)
for the browser prerequisite command (reviewed 2026-11-02).
Human acceptance and future reviewed golden-image comparisons are separate
from current automated geometry assertions.
The user reviewed the layout. No typography screenshot is promoted automatically
to a reviewed baseline by that earlier approval.

## Tooling and authority

This slice pins React 19.3.1, Vite 8.3.5, React plugin 5.2.0 and Playwright 1.64.1
with TypeScript 5.9.3. Node 22.22.1 satisfies the selected toolchain requirements.
Sources reviewed on 2026-11-02:
[React build tooling](https://react.dev/learn/build-a-react-app-from-scratch),
[Vite setup](https://vite.dev/guide/),
[Playwright setup](https://playwright.dev/docs/intro) and
[visual comparison limits](https://playwright.dev/docs/test-snapshots).

See the [design governance](../../.agentic/03.product/design/README.md)
and [tracker](../../.agentic/03.product/design/plans/implementation/layout-foundations-v1.md)
for accepted scope, source review, diagnostic exception and actual evidence.
The [typography tracker](../../.agentic/03.product/design/plans/implementation/typography-foundations-v1.md)
owns the new subset and its separate review status.


## Forty-family extension: focused proof

[font-expansion.spec.ts](tests/font-expansion.spec.ts) follows all generated selection
cases, five batches covering all forty added families' same-origin WOFF2 bytes
and FontFaceSet results, pairing/case/reload state and narrow RTL/enlarged
alternatives. It supplements the existing workbench checks rather than replaying
all 625 old profile combinations on each edit. See the tracker for actual results;
a test file's existence is not a pass or creative approval.

To review the additions, choose Playful then Cartoon confection, Maximalist then
Illustrated abundance, Historical then Manuscript lineage or Needlepoint and
print, and Futuristic then Tubular future-world or Modular machine. Original
reference remains available for comparison. These are proposed interpretations,
not a claim that every font objectively belongs to one spectrum.



## Individual font assessments

Open /typography?view=fonts, or choose Font assessments in the Typography view
dropdown. The Assessment font selector lists all 240 reviewed families.
It mounts only one selected face, using the same four-role
copy and 64/32/16/14px root-relative reference sizes. Unassessed/stale specimens prefer supplied 400 normal, otherwise the
first actually declared weight/style. Real font-loading status
distinguishes ready from fallback/failure. Browser text enlargement scales those
samples; the wide score table owns a keyboard-focusable local scroll region.

Under the specimen, inspect all eighteen independent authored fit scores (/100), assessor confidence and
reasons, then the four separate role decisions. Unscored is not zero. Context,
evidence & review explains the assumed category and agent review. An explicit
design-assessment notice distinguishes assessor confidence from measured accuracy;
no external perception benchmark or user expert approval is claimed. Nothing saves
approval or edits ratings from the browser.

For example, Kablammo has proposed Playful 100/100 but unsuitable interface use.
Megrim now has independently explained Historical 25/100 (medium) and Futuristic
75/100 (high assessor confidence). The [targeted review](../../docs/03.product/design/font-personality/targeted-reassessment-2026-11-06.md)
records changed-copy contrasts and earlier decisions; fit is not a probability.
All 240 families now have eighteen numeric judgments and four role decisions.
Inter is assessed as a quiet category comparison, not an extreme display face. Selecting
Coordinated pairings restores the existing pairing choice unchanged; inspection
state is local, with no preference persistence. The optional view/font query
parameters select an initial inspection view/family; unknown values fall back
to pairings/Kablammo as applicable, and controls do not save them.

[FontPersonalityInspector.tsx](src/pages/FontPersonalityInspector.tsx) owns this
inspection UI and its selected-face request.
[font-personality.css](src/pages/font-personality.css) owns preview-only sample/
table containment; it does not add product tokens or arbitrary shared font props.
[font-personality.spec.ts](tests/font-personality.spec.ts) covers actual faces,
displayed scores for all 240 families, switching/keyboard, no eager catalogue loads,
failure recovery and enlarged RTL containment. The
[collection guide](../../packages/design-catalogue/01.tokens/schema/font-personality.v1.guide.md)
owns fields/exports; [reports](../../docs/03.product/design/font-personality/README.md)
retain the reviewed specimens. Neither is an automatic matcher or human approval.

## Anonymous comparison workbench

This page has been removed, including its menu option and private stylesheet.
Typography view offers Coordinated pairings, Font candidates and Font assessments.
Old /typography?view=compare links open coordinated pairings and keep any valid
direction/pairing parameters. The app does not access or clear saved responses.

The [legacy data guide](src/calibration/README.md) describes retained frozen
protocol/session helpers for old exports; no comparison UI is shipped. Their
[unit tests](unit/font-comparison.test.ts) still run through
npm run design:comparison:check. The replacement
[browser checks](tests/font-comparison.spec.ts) verify removal, URL fallback and
storage preservation. This does not change fonts, assessments or pairing recipes.

## Practical font assessment

Font assessments view retains the font selector, actual specimens, authored
/100 fit, role suitability and review disclosure. It does not show or import a
technical evidence/classification panel. The underlying automatic intent-status
pipeline and FontCLIP experiment have now been retired, rather than merely hidden.

The [assessment workflow](../../.agentic/03.product/design/workflows/assess-font-personality.md)
uses typographic knowledge, actual specimens, sources and contrasting examples.
No model benchmark, response-hash check or owner/expert vote is required.
The subsequent [collection backfill](../../docs/03.product/design/font-personality/collection-review-2026-11-06.md)
adds the 111 previously missing assessments while preserving the earlier nine
decisions, all assets and existing recipes. The
[240-family expansion](../../docs/03.product/design/font-personality/collection-expansion-240-2026-11-06.md)
adds 120 more reviewed families, with original 120 records unchanged. Try
Cherry Bomb One versus Fredoka for overt cartoon versus restrained softness,
or Cinzel Decorative versus Forum for ornate versus restrained classical lettering.
All are individually selectable; none is silently assigned to an existing pairing.
No automatic profile matcher is implemented. The anonymous
comparison route remains optional legacy tooling and its local data is preserved.

## Scoped proof after the product split

The default design:browser command now selects product-composition and compact
font-navigation cases. The old exhaustive suite remains explicitly available as
design:browser:full; it is not required for ordinary chrome changes. Build shared
and catalogue public packages before consumer builds. Font-data changes use the
catalogue generator; app-only changes do not. The separate Kanbien brochure on
5186 is the production-style consumer proof, not a second authoring page.
