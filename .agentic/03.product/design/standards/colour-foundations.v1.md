<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.standard.colour-foundations-v1
version: 7
status: active
created_on: "2026-11-08"
updated_on: "2026-11-20"
layer: 03.product
domain: design-colour
disciplines: [frontend, architecture]
kind: standard
purpose: Govern deterministic seed-based colour recipes, semantic application and bounded contrast evidence.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.implementation
  path: .agentic/03.product/design/workflows/implement-design-system.md
-->
# Colour foundations v1

## Catalogue colour selection

Approved2026-11-19 after the modal-backdrop pilot: new catalogue element and
surface colour editors must reuse the preview's PaletteTonePicker (or its
RoleTonePicker/SurfaceColourSettings adapters), rather than inline role-button
lists or HEX-only selects. This is authoring chrome, not a new runtime control.
Order by the composer's existing groups, deduplicate current HEX values globally,
and show aligned colour/name/HEX previews. Keep shared-role aliases selectable:
equal paint today must not discard the semantic binding for a different theme.
Provide explicit non-colour defaults separately, such as a transparent track;
neutral black is a backdrop default, not a new semantic role.

After selecting a source role, offer Darken/Original/Lighten using the existing
integer−25..25,0.04 OKLCH lightness convention and sRGB gamut reduction. Persist
role plus steps in its owning validated policy, never the resolved HEX or a CSS
brightness filter. Keep live drafts local until explicit Save; Reset, session
navigation and ZIP import/export use the same shared settings contract.
An absent/zero offset preserves existing paint. These are per-element offsets,
not edits to the whole semantic palette. Explicit paired-surface paint edits
retain readable authored ink where possible, otherwise the nearest passing governed tone.
Decoration and focus contrast still need review; role validity is not a guarantee.

## Component contrast relationships

Base-palette validation does not validate arbitrary component role/offset pairs.
Declare required foreground/adjacent-background relationships in the shared
component owner, not in the picker or saved editable thresholds. Use the shared
resolveContrastTone after theme/source resolution and governed offsets. Preserve
already-passing requested paint; otherwise search integer−25..25 steps by
distance from the request. Equal distances prefer stronger worst-case contrast,
then the lower step. Compare final opaque sRGB ratios without rounding. Return
requested/effective tones, minimum, actual ratio, adjustment reason and explicit
failure when no passing tone exists; never label a best-effort failure accessible.
Persist only existing source roles/requested steps. Do not rewrite palette roles,
reverse the tone operation globally in Dark, or save theme-dependent repairs.

Contrast-aware editors preview effective paint. Lighten/Darken select the report's
adjacent darker/lighter tones from effective paint, not a rejected requested
offset. Skip repeated quantised HEX; stop at the first failing distinct tone or
range boundary. Disable unavailable directions rather than generating no-op
clicks or jumping across an unsafe interval. An explicit edit may save its newly
selected safe step; theme switching alone must not rewrite the saved request.
Original resets the source request and can still require contrast correction.

The Spacing & Surfaces rollout enforces solid page/card/menu/panel/modal reading
ink and links at4.5:1, and their focus at3:1. Preserve the requested opaque surface
paint; derive foreground tones independently. Nested shared Surfaces supply their
actual paint to resize/scroll focus. Resize normal/hover/focus require3:1 against
the opaque track, or the nearest known solid receiving surface when transparent.
Major/minor scrollbar thumb and hover each require3:1 against their fixed track.
Filled custom cursor inner strokes require3:1 against fill; outline/borderless
art relies on the existing fixed black/white silhouette halo and native fallback,
not a claim of one background representing every place a cursor moves.
Runtime and authoring feedback use the same resolver. Decorative borders/dividers,
shadows, page tint and translucent modal backdrops retain authored paint: they
must not be the only essential boundary, focus or status cue. Mark decorated or
unknown receivers for review rather than claiming an opaque base certifies them.
Existing base-colourway validation remains strict, not an auto-repair entry point.
Action/field component policies remain independently owned; this rollout does not
rewrite their presets or claim their arbitrary states have all been migrated.
No claim of universal app migration or AA certification.
The resolver takes opaque HEX only; translucent composition, images and gradients
need their real backgrounds assessed rather than a nominal base-only pass.
Reference2026-11-20: [WCAG non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html).

Preserve the approved keyboard commit/cancel behaviour, visible focus, native
top-layer popup, native-select fallback, RTL and narrow/text-growth layout. A
picker opened inside a modal stays usable without letting Escape dismiss the
parent. The ownership check guards legacy picker imports and conventional inline
role-select/list regressions; browser proof owns paint, persistence and interaction.
Existing action/field colour editors remain an explicit, bounded migration debt;
do not copy their legacy picker for new elements. Named-colour catalogues and
primary HEX authoring inputs are not semantic-role selectors and are unaffected.

## Composer role-tone inspection

The grouped composer exposes all28 existing roles exactly once. Original named
recipes remain restricted to their eight registered roles; additional roles
admit tone objects with default base only. Apply paired backgrounds before
explicit foreground edits regardless of input key order. A zero-step default
does not change a background or substitute its already-valid authored ink.
Optional Neutral source in session/ZIP authoring remains opt-in: omission
preserves old outputs. Explicit Neutral supplies restrained hue/chroma to page,
raised, shared reading ink and control/focus roles using theme-specific levels;
Desert retains its warm reading surfaces. Secondary section surfaces, primary/
accent/status anchors remain independent. Resolve role recipes/offsets afterward
and reject conflicting choices without changing state. No new semantic role,
product-default rewrite or Spacing & Surfaces migration is implied.

Keep assigned colours/legacy recipe outputs unchanged until explicit selection.
Shared generic tone adjustment adds integer−25..25 times0.04 to OKLCH lightness,
clamps0..1 and reuses sRGB chroma reduction. Zero preserves canonical HEX exactly.
The increment is a project convention, not a contrast/perceptual guarantee.
Shared composer treatments additionally admit exactly
`{kind:'tone',base:'default'|existing-recipe-id,steps:integer}`. Retain legacy
string treatment meaning; resolve base against current anchors/theme before
offset, adapting only its existing paired foreground. Validate existing26 pairs
and Dark/Desert limits after adjustment. Show unavailable tones without applying
them. Check source changes before replacing current state; reject conflicts
visibly without dropping offsets or mutating saved settings.

Expose compact light-to-dark overviews with Original/current markers and
discrete one-step adjustment. Save relationship/base/steps separately per theme
through existing explicit session/ZIP authoring contracts; runtime colourways
stay literal and validated. Old records remain valid; old readers reject new
objects safely. Do not retrofit inherited-surface references, divider policies
or rewrite authored product palettes in this first composer-only slice.

## Explicit complete colourways

A separate colourway/v1 contract authors all28 semantic roles in exactly three
light/dark/desert variants. Select a complete variant; do not recolour its hero,
replace its ink or independently repair roles with generated stops. Validate all
existing26 contrast pairs and existing Dark/Desert surface bounds before use.
Invalid sets reject, rather than silently receiving substitute colours.

Runtime-colourway/v1 is distinct from retained runtime-colour/v1-v5; its explicit
engine is authored-colourway-v1. Its selection is theme only, never an unused
primary/secondary seed. Catalogue owns proposed sets, purpose/usage and source
limits; shared runtime owns literal validation/application, with no catalogue
imports. Products may opt into source-v8 to compile selected sets, retaining
direction alignment and pruning authoring references. Earlier product/runtime
versions and all generated colour algorithms retain their meaning/output.

The first trial is Neutral Slate/copper only. Show actual primary/secondary
actions and compact accent use on the combined page; accent does not implicitly
replace the hero. Keep fixed-set selection explicit beside retained generated
pairings; do not suggest all twelve seeds or other directions have been authored.
Palette checks establish software constraints, not visual approval or conformance.

## Desert extension

Explicit theme-set/v2 supplies exactly three `desert` treatments per direction,
each naming its registered family, neutral=page and page/section/raised HEX.
Use warm parchment and sand: post-quantisation OKLCH L .90..1, C .01.. .06 and
hue60..100. These project bounds are not universal perceptual definitions.
Keep all19 directions/57 families complete. Preserve accepted primary/secondary/
accent anchors, composition routing, banner and ramp parameters. Reading surfaces
inherit their declared parent's Desert treatment; never borrow sibling colours.
Hero retains the selected composition's colour/high-contrast accent. Desert
takes precedence over inverse-page application, not pairing identity. Near-white
has the same explicit contrasting-accent variant transition as Dark; its raw
policy and Default appearance remain strictly white.

Policy-v6 contains exactly light/dark/desert policy-v4 variants. Runtime-v5 and
engine oklch-srgb-v7 require explicit recompilation. Preserve prior Default/Dark
role/ramp outputs exactly. Policy-v5/runtime-v4/engine-v6 stay two-theme;
unwrapped policies stay light-only. The compiler's default remains two-theme;
the explicit third argument opts into Desert and rejects incomplete sources.
Product-source-v4 requires supported light/dark/desert and an agreeing supported
default/colour.theme. Source-v3 retains light/dark. Eight current products opt
into v4 with light default; only selected numeric policies enter browser output.
Menus derive options from compiled capability. Preserve requests, mounted content,
typography, layout and focus. No app-local colour overrides or OS/persistence mode.

Before output writes the generator validates1596 Desert and1596 Dark preset
cases,2280 Default cases and unchanged Default diversity. Require the same26
contrast pairs and named-surface/tonal-family membership, with shared Desert
bounds at source and final roles. Prove malformed/stale versions, grey/custom/
secondary inputs and actual catalogue/brochure painting/reflow/contrast. Keep
raw scanner results and manual accessibility/perceptual limits separate.

This extension supersedes references below to Desert being deferred or all
wrappers being two-theme; the retained version-specific contracts remain valid.

## Near-white pairing

Every registered direction additionally owns `direction--near-white`, a separate
recipe-v4 pairing. Its source policy adds exactly `surfaces:{page,section,raised}`.
The catalogue compiler materialises those three values plus neutral=page in every
candidate, retaining the parent's accepted anchors, hero, ramp and request identity.
This is an explicit recipe-wide surface treatment, not borrowing a sibling family;
the raw composition/parent inheritance check remains unchanged.

Composition policy-v4 additionally admits strategy `near-white`; shared v2/v3
keep their original six strategies. Preserve all existing source values and role/
ramp outputs. This additive input introduces no reinterpretation or conversion/
role algorithm change, so current engine/runtime/recipe identities remain. Products
opt in through their existing source-v2 colour recipe selection and normal selected
compilation, not an app-local style override. No automatic product migration.

For this pairing, post-HEX OKLCH page/section/raised lightness must be >=.96 and
chroma <=.01. Enforce these authored project bounds on all policy candidates,
including grey fallback and compositions; reject dark or strongly tinted sources.
Hero retains its direction's existing banner, not white. Compact actions, accents
and statuses retain meaningful colour and existing contrast checks. Source defaults
are page#FAFAFA, section#F4F4F4, raised#FFFFFF. These bounds apply to raw/unwrapped
Near-white and the Default side of a theme wrapper. Its Dark counterpart uses the
direction's near-black treatment and ordinary contrasting-accent policy strategy;
it must pass Dark bounds, not pretend a near-black field is near-white. The wrapper
allows only this explicit strategy transition; all other mismatches reject. Public
mapping/runtime identity retains selected Near-white. Normalise internal routing
only after wrapper validation, preserving Default anchor/request selection.

Require complete19x7 pairing coverage and all1596 distinct v4 preset role maps,
retaining the .04 separation floor. Keep684 legacy cases, for2280 registered cases.
Prove near-white reading bounds/hero preservation, custom/grey/secondary requests,
runtime/product opt-in and native menu/comparison/reflow behaviour. Keep unchanged
product outputs and existing pairing output hashes as slice evidence; avoid the
unchanged font/profile browser matrix.

## Surface palette correction

Catalogue compositions retain their declared parent's neutral and page/section/
raised surfaces. Reject substitution from a sibling family, even when its contrast
passes. Tone, companions, banner and ramp parameters may still vary. This explicitly
corrects unpublished catalogue v4 values without changing the shared v3/v4 policy
shape or interpretation; previously compiled products must be regenerated by their
owner to consume corrected values. Legacy recipe values stay unchanged.

The shared resolver exposes a named `surfacePalette` for page, section, raised and
banner, with exact HEX and authored/inverse/ramp/fallback provenance. These are
explicit palette entries, not falsely represented as generated ramp stops. All
background roles must belong to those entries or the generated tonal families;
unlisted backgrounds reject before output. The catalogue preview displays the
exact surface swatches for its main and comparison specimens. Retain inverse
application outside Dark and near-black Dark precedence/bounds. Use numerical
coverage plus actual CSS-to-swatch browser checks; adding visible swatches alone
does not correct a wrongly selected source family.

## Selectable themes across all current directions

All19 directions must supply authored Dark treatments for their three families.
All seven current pairings support Default/Dark; retained legacy v1 stays light-only.
Preserve the approved Historical/Futuristic dark source values exactly.
Retain all existing recipe-v4 default outputs. A separate closed theme-set/v1
source supplies per-family dark surfaces, neutral and ramp parameters; inherit
the existing accepted anchors, composition IDs and request routing. Do not invert
colours, change typography/layout or infer theme support from a dark canvas.
Use the existing source references as contextual cues, not audience-fit evidence.

The shared policy-v5 wrapper contains exactly light and dark policy-v4 variants
of the same direction and routing identity, normally the same strategy, with only
the explicit Near-white-to-contrasting-accent Dark transition above. Light means the preserved
default appearance, even for an already-dark direction; UI labels it Default.
Dark means near-black surfaces with restrained palette tint, not primary-colour
inversion. Apply shared OKLCH lightness/chroma ceilings to page (.18/.015), section
(.22/.02), raised (.26/.025) and banner (.23/.02), measured after HEX quantisation.
These are authored project bounds, not universal perceptual thresholds. All four
surfaces must also pass existing quantised role contrast. Dark surfaces take
precedence over inverse-page and high-contrast-banner application; keep saturated
colour in compact actions/accents, not large reading/hero fields. Dark secondary
actions use raised surfaces and status backgrounds use the darkest ramp stop.
Unsupported themes reject. Legacy policies/runtime/source versions retain their
light-only meaning and output bytes; the original recipe remains version4.
The theme wrapper is an independently versioned capability, not a recipe upgrade.
Use engine oklch-srgb-v6 for wrappers only; v4 engine remains for existing policies.
The unpublished v5 theme runtime must be explicitly recompiled; stale engine-v5
definitions reject rather than silently receiving the new dark application.

Product source-v3 explicitly declares supported/default themes and opts into the
wrapper. Runtime-colour/v4 carries only those selected policies; the initial
capability admits light+dark and a default selection from that set. Product-v2
remains light-only; colourless-v1 remains supported. Generation validates all
selected theme defaults before writes. Apps consume supported themes rather than
fabricating options, retain per-design primary/theme choices and mounted content,
and keep temporary inspection chrome outside the coloured specimen. Desert,
system preference, persistence and automatic theme scheduling are deferred.

Prove all19 directions/seven pairings/twelve preset requests (1596 Dark cases),
custom/grey/secondary inputs, strict negative/runtime/version cases, product
compilation and both real consumers. The generator rejects incomplete Dark source
coverage before writes. Preserve old Default maps and first-pair Dark maps. All
eight current brochure designs explicitly opt into product-v3 themes, with light
default. Browser proof covers all directions, theme switching, stable text/fonts/
layout/focus, flush hero alignment, narrow reflow and whole-page contrast scans
of the eight selected designs in Dark.
Use focused colour checks, not unchanged font/profile or deployment matrices.
Track implementation and human review limits in the existing colour plan.

## Composition coverage specialization (recipe v4)

v4 retains the nearest accepted hue-family decision from v3. Each direction owns
twelve explicit compositions, one request anchor for each registered preset.
Within the chosen family, nearest original request hue selects the composition;
ties use ASCII composition ID order. Arbitrary custom requests use this same
continuous hue rule, not an exact-HEX lookup. Grey retains the base family fallback.
Composition primary hue must remain within5degrees of a parent primary anchor
(allowing quantisation); approved tone, companion, neutral, surface and ramp
values live in catalogue source data, not app-local colour formulas.

Keep v3 shared policy semantics. Explicitly advance unpublished catalogue recipe
selections to version4, runtime definition to v3 and engine to oklch-srgb-v4;
product source v2 stays unchanged except explicit recipe version. No silent v3
selection migration. Runtime carries only its selected direction's three base
families and twelve compositions, without references/rationale/other directions.

The compiler must reject duplicate final role maps across all1596 v4 default
cases. Within each direction/treatment, require at least.04 maximum Euclidean
OKLab distance across its applied page/section/raised/banner/primary-action/
secondary-action/accent/subtle-accent colours for every pair of preset results.
This conservative project diversity guard is not a just-noticeable-difference,
audience study or proof of emotional interpretation. Quantised contrast remains
mandatory independently. Coverage/separation checks run before any output write.

## Direction-led specialization (recipe v3)

This section supersedes exact-seed/hue-preservation and universal light-surface
rules below for explicitly selected v3 recipes. Retained v1/v2 shared policies
keep their old interpretation. Catalogue v3 replaces unpublished v2 recipes;
old version2 selections reject rather than silently selecting v3. Product source
shape stays v2 and names the recipe version explicitly. Runtime definition v2
carries only the selected direction's three candidate families. v1 runtime remains
the legacy policy shape, with explicit current-engine compilation required.

Each registered direction owns three accepted palette families, sourced rationale
and a registered grey fallback. A requested primary selects the closest accepted
primary hue using circular OKLCH distance; ties use stable family ID ordering.
Low-chroma requests use the declared fallback. Resolve primary to the accepted
anchor's lightness/chroma too. Optional secondary maps within the selected family;
never preserve an out-of-direction companion as a loophole. Same-hue uses the
accepted primary hue for companions; nearby uses an accepted neighbouring hue;
contrasting accents use accepted distant anchors. Muted/strong treatments alter
bounded tone/chroma and application, never invent new hue rotations.

Return requested and resolved colours, family/direction identity and safe mapping
notes separately. Changing direction always remaps the original request. Inverse
places resolved primary on the page; no claim that the original HEX remains the
background. Families own their neutral and reading/expressive surface colours,
which may use light or dark canvases without implementing a theme selector.
Validate common reading/control roles on all supported adjacent surfaces and
reject incompatible polarity. Contrast repair stays within approved family hue
and chroma limits; retain quantised measurements and adjustment notes.

Research source descriptions before authoring a family. Record source URL,
review date, specific visual cues, authored adaptations and limitations. Do not
copy protected reference artwork into runtime assets or treat cinematic scene
duration as UI area weighting. Catalogue validation enforces complete19x3 coverage,
all six treatments, source references and independent family definitions. Numerical
checks prove mapping/contrast/differentiation, not audience emotional interpretation.
Compare opposite directions with identical request/content; require authored
surface/anchor differentiation rather than arbitrary universal mood percentages.

After connected compilation/runtime/browser proof, explicitly migrate Kanbien's
default and editorial selections to v3. The brochure picker shows requested and
resolved HEX/family; selection recomputes through shared code using only the
product's permitted candidates. No app-local raw token styling or catalogue import.

## Retained seed-led contracts and initial evidence

Shared code owns colour contracts, conversion, family generation, role resolution
and contrast validation. Catalogue data owns twelve exact six-digit sRGB presets,
named proposed recipes and links to the existing nineteen art directions. Products
own selected seeds/recipe versions and compiled variables. Apps own content and
inspection state. Do not introduce a second spectra definition or a colour-to-mood
scientific claim. Mixed/leaning directions are unsupported, not averaged.

Preserve supplied primary/secondary seeds in provenance. A seed is not a promise
that the exact colour can safely serve every role. Auto secondary uses the
recipe's hue offset; an explicit secondary preserves its own hue. Near-achromatic
seeds use a recorded recipe reference hue for generated accents, never an inferred
colour personality. Use a versioned OKLCH engine, fixed lightness stops, bounded
chroma, and deterministic chroma-reduction into sRGB before HEX quantisation.
This is our policy, not a claim of implementing a CSS browser gamut algorithm.

Retained unwrapped policies support only light selection. Inverse is a recipe application mode, not dark-theme
support. It places the exact primary seed on the page and resolves readable
foregrounds, links, controls and related surfaces; never silently replace that
seed or use a CSS inversion filter. Each role has a closed semantic name. Reading,
functional and expressive surfaces are distinct. Validate actual quantised sRGB
pairs: text/action/status labels at least4.5:1; required control borders and focus
cues at least3:1 against each declared adjacent surface. Never round a failing
ratio up. Pick allowed derivatives deterministically, recording adjustments; an
unresolvable recipe fails before generation. Meaningful states also carry text.
Do not infer whole-page accessibility or WCAG conformance from palette checks.

Recipe parameters control colour strength, surface tint, secondary relationship
and expressive application. All nineteen directions have authored explanations
and three retained version1 alternatives plus six version2 strategies: same-hue,
nearby-hue, contrasting-accent, muted-accent, high-contrast-accent and
inverse-contrast. A closed version2 policy adds accent hue/chroma/usage,
highlight/shadow chroma scaling and explicit application mode. Same-hue offsets
are zero; nearby offsets are bounded; contrasting accents are distant; muted
accents have a lower chroma budget. Enforce exactly one of each strategy, explicit
versions and distinct policies. Category/era/genre/place references are contextual design
choices, not universal mappings. Preserve the selected primary when changing
recipes/directions. Same inputs/recipe/engine versions yield identical output.

The catalogue preview may apply only the validated resolver's closed HEX variable
map to its isolated specimen wrapper. This authoring boundary does not relax the
shared DesignProvider's no-arbitrary-style contract. Stable inspection chrome
does not inherit specimen colours. Browser preview and product compilation use
the same pure engine; Node source reads stay outside its browser export.

Product design v2 names typographyRecipe separately from colour selection. Its
closed shape requires a known colour recipe/version, primary, nullable secondary
and light theme. v1 remains an explicit colourless compatibility input; no silent
v1 field extension. Product output contains selected values and provenance only,
never the creative catalogue.

Products may additionally emit selected runtime colour definitions: closed
schema/product/design/recipe/engine identity, default seeds and the selected
bounded policy only. The browser-safe shared ColourScope validates that definition
and an optional primary override, reuses the existing engine and applies only its
closed HEX variable map. It is a separate React export, not arbitrary styles on
DesignProvider or an import of the authoring catalogue. Consumers must associate
definitions with their supplied product registry and reject duplicates/foreign
IDs. Colourless v1 designs may keep the picker disabled. The brochure retains a
local primary override per design and offers reset; this is not persisted product
configuration. Fixed explicit secondary and light theme remain unchanged.
Theme/direction/viewport switches remain unsupported.

The primary/secondary/accent roles form a visual hierarchy, not three equal-weight
colours. Version2 ramps reduce chroma in highlights/shadows. Explicit secondary
hue is preserved and its hue/chroma inform accent restraint. Accent has its own
eleven-stop family, foreground/background and subtle/on-subtle roles. Shared
classes demonstrate small badge/inline use; components must honour the intended
application rather than spreading accent onto arbitrary large surfaces. Fixed
status meanings remain independent. No numeric harmony or mood guarantee follows
from these authored heuristics. High-contrast accent does not waive any other
recipe's contrast requirements.

The engine version advances explicitly when generation changes. Preserve the
original24 role values and eight ramps for legacy policies; additive accent
outputs do not silently migrate product recipe choices. Runtime policy version
must match recipe version. Recompile selected outputs through their owner.

Use the implementation workflow with the colour tracker. Unit proof covers all
1596 direction-led and684 retained preset/recipe combinations, custom edge seeds, failures and deterministic
outputs; browser proof covers controls, samples, contrast, clipboard failure,
keyboard, narrow/text-spacing behaviour and the selected product consumer. Keep
font assets/assessments unchanged. Register separate colour checks, retaining
the existing ownership guard and its negative fixtures.

References reviewed2026-11-08: [OKLab/OKLCH](https://www.w3.org/TR/css-color-4/#ok-lab),
[text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html),
[non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)
and [use of colour](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html).
Screen-reader, real zoom/high-contrast and perceptual acceptance remain separate
review responsibilities under the accessibility standard.
