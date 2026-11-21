<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.plan.product-design-catalogue
version: 1
status: active
created_on: "2026-11-07"
updated_on: "2026-11-21"
layer: 03.product
domain: product-design-composition
disciplines: [frontend, architecture, agentic]
kind: migration-plan
purpose: Track catalogue extraction, product-owned configuration and brochure consumption with bounded proof.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.product-design-composition
  path: .agentic/03.product/design/workflows/implement-product-designs.md
-->
# Product-owned design migration

## Text-field editor and fifty templates — paused 2026-11-18

Paused by the approved catalogue-foundations reset on2026-11-18. Preserve this
unfinished implementation; do not report it as delivered. The execution order
and remaining work now live in
[catalogue foundations and controls](../implementation/catalogue-foundations-and-controls.md).
In particular selecting a field recipe must not implicitly rewrite shared
form-field defaults; Global changes remain deliberate and buttons independent.

User requests real design-system buttons and a text-field Properties panel with
three collapsible sections: Template (50), Global (shared primitive defaults),
Specific (text-field overrides). Keep the current card, v4 shell, quarter panel,
palette and click-focus preference. Reuse public Button/IconButton/ActionsScope,
TextInput/FieldsScope, existing field/action saves and ZIP baseline capture.
No look-alike button CSS or second text renderer in the app.

Inventory: shared fields.ts and a closed text-field appearance owner, FieldFrame/
TextInput/CSS; catalogue fields text recipes; ControlsPage/Properties editor and
existing session hooks; shared bundle action buttons; focused package/recipe/
editor/save/browser checks and bounded guides. Text construction/visible label
placement/width/alignment are optional additive unpublished fields/v1 settings;
absent settings keep legacy appearance and primitive identities. Existing
fields.policy/fields.props diagnostics remain under the approved chat exception.
Do not change unrelated product presets or font/colour generators.

Global scope confirmed by user: all form fields for this slice; buttons remain
separate. Existing FieldPolicy global defaults affect controls sharing the field
primitive. Use text-only overrides under elements.text; retain other kinds'
explicit overrides. No cross-family primitive coupling or implicit button edits.

- [ ] Replace native app/preset actions with public design-system buttons;
  preserve selected action/shadow policy, native actions and focus behaviour.
- [ ] Add reusable text constructions with always-visible label layouts, closed
  values and native input identity; author50 validated, distinct catalogue recipes.
- [ ] Implement Template/Global/Specific disclosures with palette swatches,
  live preview, explicit Save/Reset and genuine inheritance; no recursive editor.
- [ ] Prove focused contracts/types/recipes and rendered structures, shared
  inheritance, saved/reloaded/ZIP values, keyboard/focus/theme/narrow behaviour.
  Keep unchanged font/colour matrices out of this slice.

References reviewed2026-11-18: GOV.UK text-input guidance
https://design-system.service.gov.uk/components/text-input/,
Carbon default/fluid text inputs
https://www.carbondesignsystem.com/building-blocks/core/components/text-input/guidelines,
Radix text-field composition
https://www.radix-ui.com/themes/docs/components/text-field.
These inform original constructions, visible labels and sizing, not copied
components or claims of visual/accessibility approval. Material's overview was
JavaScript-only in the available response and supplies no implementation evidence.

## Controls click-focus preference — completed 2026-11-18

Add a page-local Show focus rings on click checkbox, initially off. Suppress
pointer/programmatic selection outlines only while pointer interaction is active;
keyboard interaction restores visible semantic focus, including panel focus
return. Initial/return-from-outside focus remains visible. Keep borders, hover,
native focus and all saved settings unchanged. No exported preference, global
focus suppression or shared component change. Prove pointer off/on/off, keyboard
Tab/Enter and panel focus return with the focused Controls cases.

Delivered the native checkbox in the left menu. Preview-local input modality
controls only outlines; pointer clicks start with rings off, the checkbox enables
them, and keyboard events restore visible semantic focus. Blur outside the page
restores the visible baseline. No preventDefault, focus removal, hover suppression,
saved-policy change or cross-page CSS. Three focused Chromium cases pass (23.0s):
pointer off/on/off, external-blur return, Tab/Enter focus and panel return, native
input/card, exact shared shell geometry, retention and narrow stacking. Scoped
preparation/source/whitespace and bounded README review pass. Evidence:
/tmp/controls-click-focus-preparation.log and /tmp/controls-click-focus-browser.log.
Earlier product/theme paint proof is recorded below; not rerun for this local
outline preference. No shared build, full suite, Git or deployment. Manual AT
review remains separate; live http://localhost:5189/controls.

## Controls card and selected colours — completed 2026-11-18

Place the native input and Edit action in a card labelled by h2 Text Field. Bind
page/header/navigation/panel/card/input/button/link/border/focus paint to existing
semantic colour roles through ColourScope. Consume imported settings, saved
composer colours and product defaults using the existing preview precedence;
retain the Composer's validated fallback for designs without colour settings.
No new colour formula, shared schema, property editor or product preset changes.
Keep shell geometry, Edit/Close focus return, input retention and ZIP boundaries.
Prove default product paint plus saved light/dark/desert roles, design isolation
and the existing compact Controls/alias cases. No unchanged font/palette suites.

Delivered the Text Field card and semantic role application throughout the page.
Three input/shell/alias cases pass; the affected palette case passes separately
(39.1s) for actual product and saved Default/Dark/Desert paint and Design two
isolation. No application defect surfaced: initial test loading required a JSON
import attribute; the next run passed every paint assertion but expected a
requested-primary attribute on a literal colourway. Corrected it to the existing
resolved-primary contract and reran only that case. Failures/traces retained in
/tmp/controls-card-colours-browser*.log and associated folders; final colour proof
/tmp/controls-card-colours-isolation-browser.log. Scoped preparation passes.
README skill kept the guide source-backed; source/link/whitespace review passes.
No shared rebuild, full suite, product write, commit or push. Manual visual/AT
review remains separate. Live http://localhost:5189/controls.

## Controls shell framing — completed 2026-11-18

Add a left navigation menu and right supporting panel around the plain input,
reusing Layout Foundations ApplicationShell and its validated v4 policy.
Menu uses sixth-width reflow and the right panel uses quarter-width reflow from
the same24-track parent; main keeps14 tracks open,20 closed. The panel starts
closed; Edit beneath the input opens it, a top-right × closes it. Move focus to
Close on opening and return it to Edit on closing; preserve the native input.
Use a preview-local named shell in a detached registry, not persisted design
settings or a new renderer. Shared shell validation/stacking/scrolling owns the
geometry; the app supplies neutral chrome and open/close behaviour only. No
restored property editors, templates,
new diagnostics, dependencies or product-default edits. Prove actual shared
slots/fractions, full-height desktop framing, narrow stacking and input retention.

Delivered with the shared ApplicationShell renderer, not custom width arithmetic.
The main landmark exposes only inherited saved-shell metadata, excluding this
page's controls-demo framing from ZIP capture. Three focused Chromium cases pass
(19.3s): plain input/alias, exact sixth-menu/quarter-panel/remaining-main widths,
full-height geometry, click/keyboard open/close, focus return, retained text and
320px stacking/containment. Source/README reading review and scoped whitespace
check pass; the new shared-shell guide link resolves. README skill kept the
small usage description source-backed. Evidence:
/tmp/controls-panel-toggle-preparation.log and /tmp/controls-panel-toggle-browser.log.
No shared rebuild, full suite, commit or push; manual AT/visual acceptance remains
separate. Review http://localhost:5189/controls; the owned server stays running.

## Plain-input demo restart — completed 2026-11-18

User stopped the selection-control direction and requested a fresh Controls page
containing just a plain input. Replace the old Controls/Fields demo and its
page-only interaction tests with one native labelled text input and focused
typing/navigation checks. Keep the common navigation, compatibility URLs,
shared components/editor source, catalogue recipes and all saved/product settings.
No new design policy, field styling, save logic or component abstraction.
Remove the duplicate Fields navigation entry; both URLs use the same page.

Implemented the reset without changing shared policy, product defaults or saved
session data. Two focused Chromium cases pass: one labelled native input, real
typing, no editors, current navigation and320px containment; previous Fields URL
opens the same starting point. Scoped whitespace/source review passes. Receipts:
/tmp/plain-input-reset-browser.log and /tmp/plain-input-reset-preparation.log.
No shared rebuild, exhaustive template/font suite, commit or push. Browser proof
does not claim manual assistive-technology conformance. Live review:
http://localhost:5189/controls (existing owned Vite process).

The structural experiment below is stopped, not completed. Shared builds/types,
scoped units and representative browser cases passed before the reset, but final
picker-layout corrections were not browser-verified. Do not treat those receipts
as full template approval or continue that run automatically.

## Structural selection-control families — stopped by user 2026-11-18

Replace the superficially varied75-preset collection with25 reference-led
templates per kind across genuinely different constructions and presentations.
Extend the shared closed field policy with anatomy: choice construction,
inline/row/card/tile/segmented presentation, indicator placement, select trigger
and menu treatment. Keep native input/select semantics, public values/refs/events,
form reset, state roles, explicit Save/Reset/session/ZIP and old-policy defaults.
Shared rendering/CSS owns construction; catalogue owns named recipes/references.
Use real closed SVG paths for drawn marks, not only existing mask/size knobs.
Use progressively enhanced native customizable select pickers for rich/divided/
grid menus; unsupported browsers keep native popup behaviour. No custom combobox
or invented search behaviour, new dependency, raw SVG input or product preset
rewrite. Optional bounded descriptions/group/icon metadata stays application-owned.

References reviewed2026-11-18: Uiverse visual experiments (https://uiverse.io/),
Radix radio/checkbox cards (https://www.radix-ui.com/themes/docs/components/radio-cards,
https://www.radix-ui.com/themes/docs/components/checkbox-cards), and native picker
mechanics/limits (https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Customizable_select,
https://developer.chrome.com/blog/a-customizable-select,
https://developer.chrome.com/docs/modern-web-guidance/guides/forms/custom-select-picker-layouts).
These inform original constructions, not copied snippets or automatic aesthetic
approval. Supersede current native-popup-only/template-variation descriptions.
Predicates fields.policy/fields.props retain the approved frontend diagnostic
exception. Proof: closed/legacy/portable policy units/types,75 distinct resolved
recipes, representative real construction/layout/SVG/popup paint and native
keyboard/form/disabled/focus, live/save/reload/Showcase/archive, reduced/forced
colours and bounded editor accessibility. Avoid unchanged font/palette suites.

## Selection-control templates — completed 2026-11-16

Provide25 named starting appearances each for native radio groups, checkboxes
and selects. Catalogue owns authored recipes; shared FieldPolicy/FieldsScope
remain the only rendering/validation owners. The inspector exposes a template
dropdown, applies a complete per-kind appearance as a live draft and permits
further edits before explicit Save. Preserve other kinds, form values, theme
roles and native keyboard/popup/focus/reduced-motion/forced-colour behaviour.
No stored template ID or second renderer/session/archive schema is needed:
save resolved field values with the existing session/ZIP owners. Full templates
replace prior per-kind tweaks rather than retaining stale ring/motion/colour
settings. Predicates remain fields.policy/fields.props under the approved
chat-local diagnostic exception. Prove75 valid/distinct deterministic recipes,
replacement/isolation, representative actual geometry/paint, live/save/reload/
Showcase/archive behaviour and current editor accessibility. Do not run unchanged
font/palette matrices or rewrite product presets. No new dependencies or Git.

Delivered the browser-safe @kanbien/design-catalogue/fields entry: fieldTemplates,
FieldTemplate and SelectionFieldKind.75 authored recipes vary geometry, symbols,
inner rings, semantic paint and motion through the existing FieldAppearance.
The factory supplies/reset sizes/symbols/motion and validates/freeze values;
unassigned colour roles inherit shared design settings. No new runtime renderer,
field schema, template-ID persistence or raw colour constants. The Starting
template dropdown sits beneath the live field preview. It selects one kind even
from shared scope; further edits show Custom / current settings. Save remains
explicit. The existing catalogue test command includes the two new recipe cases.

Proof: catalogue build, actual preview production build and full preview types
pass.4 scoped recipe/session units pass, including25 unique resolved appearances
per kind and stale-value replacement/other-kind isolation.2 connected Chromium
cases pass: all75 menu selections, actual ring/dot/frame/pill geometry, manual
customisation, explicit Save/reload/Showcase/resolved ZIP and existing native
selection/keyboard/reset behaviour.3 representative editor axe4.14.0 reports:
0 violations/0 incomplete groups, not a75-template/themed accessibility audit.
Radio/checkbox/select screenshots reviewed. README skill guided ownership,
worked target example, save/replacement semantics and limits; source/reader
review and124 relative file links pass. Scoped preparation/whitespace pass.

Initial browser attempt hit Vite's stale package-export cache, not recipe
validation: retained its failure/trace and interrupted the second blocked case.
Restarted the stopped owned preview on5189; the actual new module returns200
and both cases pass without source/test weakening. Evidence:
/tmp/field-templates-*.log and /tmp/field-templates-browser-restart/.
Manual AT, real zoom/forced colours/other-browser/native-popup review, each
template's visual acceptance and arbitrary palette contrast remain separate.
No install, product preset rewrite, full unchanged suites, commit or push.
Live review http://localhost:5189/fields; server session27049. Start from root:
`npm run dev --workspace @kanbien/product-design-system-catalogue -- --host 0.0.0.0 --port 5189 --strictPort`.
Stop that foreground process with Ctrl+C; do not terminate unknown port owners.

## Additional radio inner ring — completed 2026-11-16

Add an optional independent ring inside the radio's outer border, alongside—not
instead of—the selected dot/mark. Reuse FieldAppearance/FieldsScope, semantic
state colours, bounded size/stroke, per-part combined motion and existing explicit
Save/Reset/session/ZIP. Default off; false can override a shared true setting.
Native checked state, focus and forced-colour behaviour remain unchanged.
Predicates: fields.policy rejects invalid flag, sizes and raw colour roles under
the existing approved chat-local diagnostic exception. Consumers: shared builder/
CSS, Fields part editor and saved settings. Prove validation/legacy defaults,
checked/unchecked paint, retained dot, Save/reload/Showcase/ZIP and forced/reduced
motion with focused cases only. No dependency, preset rewrite, full matrices or Git.

Delivered radioRing, sizes.innerRing/innerRingStroke, per-state innerRing role
and per-part motion through the existing shared field validator/builder/CSS.
The independent decorative stroke appears checked or unchecked; the existing
dot/mark remains separate. Default off preserves current presets. Radio inner
ring in Parts, size and animation reveals Show inner ring, then only the relevant
controls. Save/Reset/session/ZIP reuse existing owners, with no new storage path.

Proof: shared build/public types and actual preview production build pass;
19 focused field/session/archive units pass, including a ring ZIP round trip.
One focused Chromium case passes actual15px ring/2px stroke alongside the dot,
unchecked hover without checked-colour leakage, three theme-role paints,
Save/reload/Showcase, native radio arrows/focus, reset, reduced motion and
emulated forced-colour native fallback. Editor axe4.14.0:0 violations and
0 incomplete groups, not accessibility certification. Screenshot reviewed.
README skill guided the narrow API/default/bounds/use note; source/reader review
and14 relative file links pass. Scoped preparation and whitespace pass.
Evidence /tmp/radio-ring-*.log and /tmp/radio-ring-browser/.
Manual AT/real forced-colour/other-browser review and custom colour/overlap
review remain separate. Preview http://localhost:5189/fields remains live.
No dependency, product preset rewrite, full regression or Git operation.

## Combined field motion and inner symbols — completed 2026-11-16

User requests combined animations and editable checkbox tick, radio dot and
select chevron. Extend the existing field policy/builder/inspector, not an app
CSS fork. Add closed, stackable effect lists with bounded effect amounts; accept
existing singular-effect saves/ZIPs without rewriting their appearance. Give
inner symbols closed shape choices, size/stroke and theme-role colours plus
independent motion. Use shared deterministic SVG masks, no arbitrary SVG/CSS.
Replace only the closed select arrow decoration; retain the actual native select,
popup, names/values, label, keyboard and required/disabled semantics. Decorative
chevrons never consume pointer/focus; forced colours restores native appearance.

Predicates/consumers: fields.policy validates effect lists, duplicate/unknown
effects, finite bounded amounts, shapes and sizes; fields.props remains unchanged.
The approved chat-local diagnostic exception applies. Existing FieldsScope/frame,
per-kind inheritance, theme swatches, Save/Reset/session/ZIP remain the owners.
Update prior arrow-native/singular-effect instructions in current guides. Proof:
focused units/types/build/boundaries; combined paint/transform/reduced motion,
each inner symbol's actual geometry/mask/colour, native selection/form behaviour,
save/reload/Showcase and archive round trip. No full font/palette suites, install,
product-preset change or Git. Manual native-popup/AT/other-browser review remains.

- [x] Shared composite motion and editable inner-symbol rendering.
- [x] Progressive inspector and focused compatibility/browser/archive proof.

Delivered effects lists for smooth/lift/grow/rotate with per-part duration/easing
and bounded amounts. Each enabled effect contributes only its own transition
properties: removing smooth leaves lift/grow, not unwanted colour fades. Legacy
singular-effect policies remain valid unchanged; new edits write canonical lists.
Checkbox tick/cross/dash/square, radio dot/ring/diamond and select chevron/triangle/
plus come from a closed shared SVG-mask builder. Size, outlined-stroke thickness,
palette-role colour and motion are independently editable. The real select keeps
its native semantics/popup; its decoration is pointer-transparent and forced
colours restores native appearance. This supersedes earlier native-arrow-only
and exclusive-effect descriptions, not the native-popup boundary.

Public additions: fieldIndicatorShapes/FieldIndicators, FieldMotionEffect and
fieldMotionEffectsOf. Existing field validator/builder/frame/context, inspector,
type overrides and saved-only session/ZIP capture remain the owners. Symbol masks
also render without FieldsScope, without emitting unnecessary text-field styles.
The inspector reveals shape/stroke only where meaningful; choosing a choice mark
checks the local preview so it is visible. Edit inner symbol colour opens the
existing palette, rather than adding another picker/persistence mechanism.

Proof: shared build/types, actual preview production/full types,18 focused
field/session/ZIP units,6 package boundaries and7 connected browser cases pass.
Actual marker masks/sizes/colours, simultaneous translate/scale/rotate, independent
effect toggling, reduced-motion suppression, emulated forced-colour native arrow,
native selection, three themes, Save/reload/Showcase and two-app ZIP all pass.
17 final Fields/editor axe4.14.0 reports:0 violations and0 incomplete groups;
not an accessibility certificate. The initial new marker test's overly broad
selector also matched animation-setting checkboxes; its failure/trace is retained
and the corrected selector addresses the actual ds-field__choice. Runtime review
then separated transition properties per effect, with affected proof refreshed.

README skill guided the scoped symbol API, combination semantics, bounds,
compatibility and native-popup limits. Source/reader review and98 relative links
pass. Reviewed the desktop symbol editor; separated its colour action from the
following size label and refreshed only preview CSS assets/that editor case.
Evidence: /tmp/field-symbols-*.log, /tmp/field-symbols-browser-final/ and
/tmp/field-symbols-browser-spacing/. Manual AT, real zoom/forced colours and
other-browser/native-popup review remain pending. Custom colour combinations
still need contrast review. Review localhost:5189/fields and /showcase;
brochure5186 remains live. No dependency, preset rewrite, full matrices or Git.

## Field parts editor — completed 2026-11-16

User requests per-part colours, sizing and animation rather than a few global
field controls, with visible palette swatches instead of HEX-only options.
Extend the existing optional FieldPolicy contract, not an app-only style fork:
shared defaults plus optional text/textarea/checkbox/radio/select overrides;
semantic state colours for control, label/helper/error, choice indicator and
focus ring; bounded part sizes and opt-in motion. Retain existing saved v1/ZIP
policies, explicit Save, draft preview, theme roles and native semantics. Select
popup/option rendering remains browser-owned. No data, labels or selection is
saved. Keep keyboard targets/focus, reduced-motion and forced-colour fallbacks.

Reuse inventory: existing field validator/builder/scope/frame/public components,
Fields inspector and session/ZIP storage; reuse the existing visual action-role
picker rather than a second HEX-only menu. Resolve kind overrides in the shared
runtime; inspector edits the selected kind (or explicitly all fields). Extend
existing field/unit/type/session/ZIP/browser owners. No catalogue rebuild,
dependency, preset rewrite, backend, full font/profile/palette matrices or Git.
Predicates: fields.policy rejects unknown kinds/parts/motions, raw CSS/HEX,
nonfinite and out-of-range values; fields.props remains the native API guard.
The approved chat-local frontend diagnostic exception still applies.

Proof scope: deterministic complete variables/nested isolation, legacy and new
policy/ZIP round trips; actual per-kind and per-part live paint/size/motion,
visual swatches/keyboard, Save/Reset/Showcase/reload, three themes, reduced motion,
focused axe/reflow and real two-app archive transfer. Manual AT/real zoom and
platform popup presentation remain pending, not implied by automated proof.

- [x] Shared closed policy, part paint/size/motion and per-kind resolution.
- [x] Progressive editor with visible theme-role swatches and live specimen.
- [x] Focused proof, updated guides and live review link.

Delivered optional elements/sizes/motion and label/helper/error/indicator/focusRing
roles in the existing unpublished v1 contract. Existing saved policies keep their
defaults. FieldContext/FieldFrame resolve one type over shared defaults; no copied
component styles, catalogue dependency or second persistence path. Kind overrides
merge individual state/part roles rather than replacing unrelated settings. Part
motion is bounded/opt-in, reduced-motion overrides interaction rules, and checked
paint remains the baseline through hover/focus. Shared size bounds are deeply
frozen; complete variable maps preserve nested isolation. Native popup/arrow
rendering, required/disabled state and form data remain browser/app-owned.

The inspector opens on the clicked type; sidebar Field settings opens shared
defaults. Appearance remains first, colours and part size/motion are collapsed.
The shared PaletteRolePicker now renders actions and fields using visible theme
swatches, role names, HEX and pressed selection state. Save remains explicit;
drafts reach matching fields immediately, saved values reach Showcase/reload and
preview -> brochure -> preview ZIP transfer. Type and part reset remove local
overrides; no text-input setting silently changes checkbox/radio geometry.

Proof: shared build/types, actual preview production/full types,17 focused
field/session/ZIP units and6 unchanged runtime-closure cases pass. Ten distinct
scoped browser cases pass, including action hover/pressed/no-ring regression and
two-app ZIP with new kind sizing/motion. Initial new part test sampled the
indicator midway through its configured colour transition; retained the failure/
trace and changed the assertion to wait for the same exact final paint. Source
review also corrected sidebar defaults scope/copy; rebuilt only the consumer,
refreshed affected inputs and reran those2 paths (both pass). A temporary test
helper text-substitution syntax failure was corrected before runtime proof;
its initial type log is retained, final shared/full-preview types pass.

Sixteen final Fields/editor axe4.14.0 reports have0 violations and0 incomplete
groups; these are not conformance. The editor now uses visible Close text matching
its accessible name.320px reflow/text growth, theme-role paint, live checked
indicator/label motion and reduced-motion suppression are browser-proven. Manual
AT/real zoom/real forced-colour environments and other-browser/native-popup review
remain pending. Custom cross-role colours still require contrast review.

README skill guided the scoped API/units/defaults/kind inheritance/Save examples
and compatibility limits. Source/reader review and97 relative links pass. Visual
captures reviewed for the narrow editor and desktop palette. Evidence lives in
/tmp/field-parts-*.log, /tmp/field-parts-browser/ and
/tmp/field-parts-browser-corrected/. Review http://localhost:5189/fields and
/showcase; brochure remains5186. No new dependency, product-preset change,
catalogue regeneration, full font/profile/palette matrices or Git operation.

## Selection fields — completed 2026-11-16

Approved next slice: Checkbox, RadioGroup and native Select on Fields, sharing
the existing FieldPolicy/FieldsScope, inspector and explicit Save/Reset/session/
ZIP flow. Add optional checked-state semantic surface/text/border mappings to
the unpublished v1 policy; older saved policies remain valid. Checked appearance
is not a saved checked value. Native names/values, checked/selection state,
required/disabled and application validation stay outside design settings.
Do not fabricate read-only behaviour for choices/selects. Mixed checkbox,
multi-select/searchable popup, switch and form framework remain out of scope.

Reuse inventory: extract existing label/ID/description checks for all fields;
extend FieldFrame with choice layout/shared messages and a native fieldset/legend
group. Add bounded choice/select primitives and public components through the
existing Fields entry, not copied input components/policies or app-only CSS.
Reuse the specimen edit-target pattern and inspector, previewing the selected
component kind with only applicable states. Extend the local ProjectForm used
on Fields and Showcase. No dependencies, source-template rewrite or backend.

Predicates: existing fields.props / fields.policy safe errors cover unsupported
native escapes, missing labels/name, invalid/duplicate/oversized options,
ambiguous controlled/default values and invalid role/state maps. Existing
chat-local frontend diagnostic exception applies; no Core/platform changes.
Public consumers: shared exports/types/styles, Fields inspector/specimens,
ProjectForm and saved-only ZIP policy capture. Update stale text-only docs/copy.
Prove native label/Space/arrow/select/disabled/form behaviour, shared styling,
live/Save/Reset/reload/Showcase, checked-state ZIP round trip, complete variable
isolation, themes, focused whole-page/editor scans and narrow/text growth. Use
existing scoped test owners, not full font/profile/palette regression.

- [x] Shared selection components, pattern, checked styling and API docs.
- [x] Fields specimens/editor and real project-form consumption.
- [x] Focused types/unit/browser/ZIP evidence and live review URL.

Delivered public Checkbox/CheckboxProps, RadioGroup/RadioGroupProps,
Select/SelectProps and FieldOption. Shared native escape checks and FieldFrame
messages/layout avoid copied field validation; specimen targets now use one
reusable wrapper rather than eight repeated overlays. Checkbox/radio indicators
use checked semantic roles, retain checked fill through focus/hover by default,
and fall back to native appearance in forced colours. Labels provide44px-tall
click targets; checkbox corners cap at0.375rem and radios remain circular.

The inspector previews the actual selected kind and filters unsupported states/
parts. Checked colours save through the existing field policy, reach Showcase,
survive reload and travel preview -> brochure -> preview through existing ZIP
tools; application selections remain local and reset independently. The native
project form proves label/Space toggling, arrow radio selection, native select
value/disabled option/FormData and Clear, retaining values on theme changes.

Visual review caught settings-chrome select/focus CSS overriding design-system
samples. Exclude ds-field__control and ds-action from those chrome rules rather
than adding competing specimen styles; final browser asserts exact select
surface/error-border palette values and its2px design focus outline. Native
action hover/pressed/no-ring regression still passes. No API/preset values were
rewritten to accommodate the preview defect.

Proof: shared build/types, preview production/full types,15 focused field/session/
ZIP units and6 package-closure cases pass. Nine distinct focused browser cases
pass; rerun only4 affected cases after the chrome correction. The initial new
inspector test forgot to reopen collapsed controls after reopening the dialog;
retain /tmp/selection-fields-browser.log and its trace, correct that test step,
and rerun. Final15 Fields/select axe4.14.0 reports have0 violations and9 existing
Close-icon naming incomplete groups needing review. Action regression's scan
also passes. Real zoom/AT/forced-colour environments and other browsers remain
unverified; native popup rendering varies by platform. No AA certificate implied.

README skill guided API, native limits, checked-policy compatibility and save/data
ownership docs. Source/reader review and118 relative links pass. Corrected the
nearby stale guide claim that the previous button-contrast issue was still failing.
Reviewed Dark form and final select-editor captures. Receipts:
/tmp/selection-fields-*.log and /tmp/selection-fields-paint-browser/.
Review http://localhost:5189/fields and http://localhost:5189/showcase;
brochure remains on5186. No new dependencies, catalogue regeneration, full
font/profile/palette matrices or Git operation.

## Action foreground/theme pairing correction — completed 2026-11-15

User reports unreadable state text after theme switching. Scope: shared action
builder state paint, ColourScope/ActionsScope theme binding, Controls colour-editor
explanation and focused shared/browser tests. Stored role choices, exact product
ZIP template, palette roles, borders/insets, native behaviour and save semantics
stay unchanged. No catalogue regeneration or font/profile matrices.

Resolve each state's actual effective surface and preferred text together.
Preserve a preferred text value at >=4.5:1; otherwise choose a readable existing
theme foreground, with black/white safety fallback. Resolve through the existing
contrast math before paint, not DOM polling or post-render correction. Opaque
button surfaces are authoritative; transparent quiet actions use the scoped page
surface (arbitrary non-design underlays are outside that guarantee). Keep emitted
state variables complete so nested/local policies cannot leak. Preserve theme-
relative references when no resolved theme is supplied to the pure compiler.
This corrects component override pairing; it does not repair/alter authored
colourway roles or rewrite a saved preset.

Predicate inventory: existing closed actions.policy validation remains; resolved
theme roles must be complete known opaque HEX values. Existing chat-local
frontend diagnostic exception applies; no Core/platform diagnostics changes.
Consumers: Controls native/inspected/editor actions, Showcase links/buttons,
Fields demo submit and pure action compilation. Proof: shared unit/type/build,
affected preview production build, actual light/dark/desert state paint and
contrast, unchanged stored policy, preserved hover/pressed behaviour and existing
Fields accessibility case. Record exact results and remaining manual limits.

Runtime ownership: move the existing HEX/record/error and luminance/contrast
leaf implementations into colour/values.ts; legacy schema/conversion exports
forward to the same owner. Preserve formulas, validation and public identities.
This avoids importing authoring resolver graphs into the root runtime; the
existing package-closure check remains unchanged. No palette engine/output change.

- [x] Implement shared effective state paint and theme-aware foreground guard.
- [x] Prove affected state/theme consumers, document limits and leave review URL.

Proof: shared package build/types and preview production/full type checks pass;
20 action/colour-metric/colourway units and6 package-boundary cases pass. After
a test-only fixture typing correction, all14 action units pass again. Six
distinct focused browser cases pass:90 measured native/inspected state/theme
pairs, unchanged stored policy/reload, preserved no-ring hover and pointer/Space
pressed feedback, and both designs' Fields themes/editor/reflow cases. The
previously failing Design one button contrast scan now passes without changing
its ZIP template. Fourteen raw axe reports have zero violations and8 existing
Close-icon naming incomplete groups requiring review; no conformance claim.

Retain initial /tmp/action-theme-browser.log failures: new selectors incorrectly
looked for buttons inside a heading instead of its labelled section; the older
pressed assertion mistook a serialized zero-width inset layer for visible paint.
Fix the test owners, keeping actual width, transforms, keyboard, busy/disabled
and activation assertions. Rerun only those3 affected browser cases; all pass.
Initial fixture type failure is /tmp/action-theme-types.log. Final receipts are
/tmp/action-theme-*-final.log, /tmp/action-theme-preview-types.log and original
passing math/colourway/boundary/Fields receipts. No full catalogue matrices.

Source/reader review and21 README relative links pass; inspected the actual Dark
hierarchy capture. The guide now explains roles input, automatic foreground
selection, semantic-save preservation, provider order and transparent-underlay
limits. Real zoom/AT/forced-colour and broader human review remain pending.
Review http://localhost:5189/controls (catalogue) and http://localhost:5186/
(brochure). Nothing was committed or pushed.

## Form fields v1 — active 2026-11-15

Approved slice: shared labelled TextInput/TextArea with helper/error text and
normal/hover/focus/invalid/disabled/read-only appearance; native semantics and
application-owned validation. Separate bounded FieldPolicy generates complete
builder variables from existing semantic colour/helper typography roles, without
button inheritance or brand literals. Native primitives -> shared field pattern
-> public components/FieldsScope -> preview Fields page and Showcase project form.
No new fonts, palette generation, server operations or spectrum-fit claims.

Optional fields in unpublished design-settings/v1 is an explicit additive
extension: old settings/ZIPs retain absent fields and render shared defaults;
new saves/exports include validated policies. Reject explicit undefined/null,
unknown fields, raw CSS/HEX, unsafe props, nonfinite geometry and missing labels
with fields.policy/fields.props under the existing approved chat-local frontend
diagnostic exception. Core/platform diagnostics stay untouched. Field values,
errors and selected specimen IDs are never design settings or ZIP content.

Preview shares colour/typography/theme scaffolding with Controls; field styling
gets its own session namespace keyed by product/design/import origin, live draft,
explicit Save and Reset, with preset reset/replacement and failure preservation.
Click editable specimens to inspect their classes/properties; the separate demo
form stays natively operable. Saves update corresponding controls and Showcase.
Expose advanced state/colour choices through details; no pointer selection ring.

- [x] Shared contract, native components/styles, scope and optional ZIP capture.
- [x] Fields inspector, session Save/Reset and actual Showcase consumer.
- [x] Focused proof executed; retained preset failure distinguished below.
- [x] Source-backed component/use docs, evidence and running review URL.
- [x] Resolve Design one's effective primary-button contrast without a preset
  rewrite (subsequent action foreground/theme correction above).
- [ ] Complete manual/AT review; scanner results are not an AA certificate.

Accessibility: visible labels and required indication, helper/error ID references,
native keyboard entry/disabled/read-only, preserved external descriptions, visible
focus, text errors and submit focus/announcement, theme support,320px/200%/spacing
tolerance. Scan complete Fields page and open editor; retain raw violations and
incomplete results. Human AT/real zoom/forced colours remain separate review.
No full font/profile/palette regression; freeze package outputs before scoped
preparation and run affected contract/browser consumers once.

Build correction: production CSS minification exposed two pre-existing invalid
forced-colors media headers in the shared action stylesheet (pressed-selector
substitution had reached the media feature). Restore only those headers to
forced-colors:active; preserve their bodies and native/inspection hover/pressed
selectors. Retain /tmp/fields-preview-build.log failure receipt; rerun production
build and affected action emulation alongside field browser proof.

Initial accessibility issue, explicitly retained by user at the Fields handoff: Design one's
promoted primary button uses surface.page (#FAFAFA) text on #008A60, measuring
4.18:1 for16px normal text versus4.5:1 required. User chose to keep the exact
preset unchanged and track it. Do not substitute a different variant, exclude
the button from scans, baseline the violation or mark its scan passed. Keep
the original failure as evidence and scan Design two independently; never weaken
the accessibility target. The subsequent foreground/theme correction above
resolves effective component paint and passes the same gate without changing
product template values. The original Fields proof below remains historical.

Implemented and review-ready at http://localhost:5189/fields. Public TextInput,
TextArea, FieldsScope and closed FieldPolicy are shared; preview chrome/form
validation stay app-owned. A preview-wide saved-policy provider exposes only
the explicit baseline to capture, including the actual layout iframe. Drafts
preview together; Save/Reset/session identity/import replacement remain explicit.
Brochure import/re-export preserves fields without introducing a brochure form.
Existing package/browser commands now include field units and fields.spec.ts;
their registered broad owner inputs already cover the added paths.

Proof: shared build/types, preview production build/full preview types, brochure
types,12 field/session/ZIP cases and15 boundary/negative fixtures pass. Actual
ownership guard passes. Final browser run has7 passes and1 genuine failure:
native entry/error focus, live shared paint/geometry and Reset, explicit saves,
Showcase/isolation/themes, saved-not-draft ZIP, two-app transfer, actual layout
iframe export and existing no-ring hover/pressed behaviour pass. The failing
case is only Design one's retained primary-button contrast across themes:
light4.18:1, dark4.44:1, desert3.88:1 versus4.5:1. The template was not edited.

Fourteen raw axe4.14.0 reports are retained: Design two's three complete-page
theme scans have zero violations/incomplete; both designs' four editor-state
scans have zero violations and one incomplete label-content-name-mismatch group
each for the ×/Close field settings icon (eight review groups, not zero issues).
Design one's three page scans each report only the existing button contrast
violation, with zero incomplete. Native read-only/disabled and keyboard/focus
return,320px plus200% text/spacing main containment pass. Emulated forced-colour
focus remains solid2px; other browsers/real OS zoom/forced colours and AT remain
unverified. No claim of conformance or manual acceptance is made.

Initial failures retained: exact-optional props corrected; production build
revealed the existing action media syntax; initial preparation rejected directory
arguments; Vite retained the renamed .ts module until a fresh server started;
save assertion matched slider output statuses; initial edit-target accessible
names omitted visible labels. Final edit targets are separate named native
overlay buttons, not buttons wrapping field content, with actual-class lookup
and keyboard-only outlines. No scanner rule/region exclusions or preset changes.

Receipts /tmp/fields-*.log, /tmp/fields-axe-summary.jsonl and
/tmp/fields-browser-final/ (raw reports and captures). Reviewed desktop, editor,
Showcase and narrow captures; no page errors in the live probe. README skill
guided public API, state precedence, migration and save/data-boundary notes;
source/reader review and10 new-guide relative links pass. Preparation and scoped
whitespace pass. Existing unrelated work preserved; no new dependency, full
font/profile/palette matrix, commit, push or deployment. Catalogue remains on
5189 and brochure on5186 for review.

## Latest Design one ZIP refresh — active 2026-11-15

User selected Downloads/design-one-buttons-design-one (1).zip to supersede the
previous default. Bounded archive validation passes; source identity, fonts,
typography, palettes and other policies are unchanged. Action changes remove
restInset, reduce hover outline to1px and update quiet rest/hover/pressed roles.
Promote complete validated settings in the existing product template only.
Preserve Design two, Kanbien and imported/saved/local precedence; no predicates
or runtime implementation changes. Focus proof on archive equality/native fonts,
template units and the existing fresh-session cross-page browser case, with
assertions updated to the new normal edge/quiet roles. No full regression/Git.

Completed: template exactly equals the validated latest ZIP, with SHA-256
d720cd7ab26ebba5c2a1707409b84c37d586af8e50b36421cfd871cf167e4daf.
Three native font hashes match existing assets; original archive untouched.
Two template units and one fresh-session Chromium cross-page case pass (11.8s),
including zero-width normal inset, quiet role maps, three themes and Design two
isolation. Scoped preparation passes; README skill kept provenance correction
bounded and source-backed. Logs /tmp/design-one-latest-*.log; capture retained
in /tmp/design-one-latest-browser/. Existing renderer/ZIP proof remains unchanged.
Preview serves on5189; saved/imported tab settings still override the default.

## Design one updated ZIP default — active 2026-11-15

User selected Downloads/design-one-buttons-design-one.zip to replace the
previous product-owned template. Existing bounded archive validation passes;
the preset retains its registered source identity and all three pinned fonts.
Only its name and action settings differ: normal 1px inset/text roles, hover
colour and 1.5px outline, and primary pressed inset role. Promote the complete
validated settings without changing shared defaults, Design two, Kanbien or
saved/session precedence. No new predicates or diagnostics are introduced.
Proof: exact archive/settings equality, existing native asset hashes, updated
template unit assertions and one fresh-session cross-page/design-isolation
browser case. Reuse unchanged renderer/ZIP proof; no full regression or Git work.

Completed: repository settings exactly equal the newly validated ZIP; archive
SHA-256 is6424e40bbfafc5477941fa41c7158f9955cb30140c04cae2c8771ad2f2ae125a.
All three bundled font hashes match existing native assets. Two template unit
cases and one Chromium cross-page case pass, including actual normal inset
paint/text, changed action policy, three themes and Design two isolation.
Reviewed the Showcase capture and source-backed README provenance correction
using the README skill. Scoped preparation/whitespace pass; receipts retained
in /tmp/design-one-update-*.log and /tmp/design-one-update-browser/.
No shared runtime changes, full suite or Git operations. Controls remains
available at http://localhost:5189/controls. Existing tab saves still override
this repository default; use a fresh/private session to inspect the new default.

## Default button inset edge — active 2026-11-15

Follow-up request: allow a design-palette colour for the normal inset, retaining
text matching as the reset/default. Reuse the already validated
`colours.rest.<variant>.inset` mapping and picker; bind it locally per variant.
No new policy fields or persistence paths. Prove selected-role paint/variant
isolation, theme adaptation, text-match reset and existing Save/ZIP round trip.

Follow-up complete: enabled normal inset picker and per-variant CSS role binding;
text matching remains the fallback/reset. Shared build/preview types,17 existing
action/ZIP tests and two focused browser cases pass. Actual selected-role paint,
unchanged secondary text-matching edge, all three themes, save/reload/Showcase
and saved reset to current text are covered. Screenshot inspected; short README
note source-reviewed using its skill. Preparation/whitespace pass. Evidence:
/tmp/default-inset-colour-*.log and /tmp/default-inset-colour-browser/.
No full catalogue suite or Git work. Controls still serves HTTP200 on5189.

User requests an optional inset edge in the normal appearance, matching text.
Add bounded optional `restInset` (0–4 CSS pixels, absent means no edge) to the
existing action policy/validator/compiler. Compose currentColor on each action,
not its enclosing scope, and preserve independent elevation/state feedback.
Expose toggle and progressively disclosed width in Appearance. Reuse explicit
Save/session/ZIP validation; legacy policies and the promoted template remain
unchanged when the property is absent. Existing frontend diagnostic exception
applies to the closed predicate. Focus proof on admission, nested reset, actual
text-colour/theme inheritance, elevation coexistence and save/ZIP round trip.
No new palette role, dependencies, product-default value, full catalogue suite
or Git operations.

Completed: optional restInset validated at0–4px, complete/resettable builder
variable, and button-local currentColor edge composed with existing elevation.
Appearance toggle reveals the width slider; Save/session/ZIP reuse the policy.
Legacy and product-template defaults are unchanged. Shared build/preview types,
17 action/ZIP tests and one focused Chromium case pass: three variant text
colours, three themes, raised elevation, reload/Showcase save and disabling.
Screenshot inspected. README skill guided the bounded API/use note; source and
reader review plus scoped preparation/whitespace passed. Evidence retained at
/tmp/default-inset-*.log and /tmp/default-inset-browser/. No full suite, broader
accessibility claim, commit or push. Controls remains on localhost:5189.

## Design one preset promotion — active 2026-11-15

User explicitly selected Downloads/design-one-buttons.zip as Design one's repo
template. Admit it with the existing bounded ZIP reader; promote its validated
settings under products/design-system-catalogue/design, not shared defaults.
Keep its source identity, typography/colour/action/shadow/layout values and reuse
the three existing pinned catalogue font assets/notices after hash comparison.
Do not alter the original ZIP, Design two, Kanbien's separate product or ratings.

Affected predicates: registered same-product/design template identity, closed
settings validation, default versus imported/session/local precedence, design
switch isolation and font instance availability. Reuse DesignSettingsScope,
archive validation and existing policy validators. App receives product-owned
templates through its public browser API; no app import of private product files.
Workspace imports override the inherited product template; saved/local edits
remain available. Existing frontend diagnostic exception applies; no platform
diagnostic change. Proof is bounded to template admission/identity, fresh-session
Controls/Showcase/typography/colour consumption, local save/reset and Design two
isolation, plus affected types/boundaries. No full font/palette matrix or Git work.

Use explicit product/preset origin on the existing settings scope, not preset-ID
guessing. Keep existing product-scoped action/shadow session keys; imported
presets retain separate keys. The colour scope's explicit local-definition mode
ensures saved palette/inspector swatches agree with the rendered specimen.

- [x] Promote the admitted settings and inject the product-owned default.
- [x] Preserve live editing, explicit session saves and imported ZIP precedence.
- [x] Focused checks, documentation and running preview for review.

Additional user request: expose normal/rest button surface, text and border
editing clearly in Controls, independently from interaction-state editors.
Reuse the existing `colours.rest.<variant>` role mappings, shared picker and
explicit action Save flow. A part-specific entry opens the same palette with
that part already selected; no new colour/schema/storage path or raw HEX input.
Affected proof: all three parts update matching variants live, other variants
and hover/pressed mappings remain intact, Save survives navigation/reload.

Completed: product-owned design-one.settings.json exactly matches the validated
original ZIP settings; all three native font hashes match existing assets.
App's injected template map validates registered identity and settings; the
shared workspace inherits the product scope unless an imported preset is active.
Explicit scope origin distinguishes even a same-ID ZIP from product defaults.
No default changes for Design two or Kanbien's separate product definitions.
Default button colours now exposes separate Surface/Text/Border entry points in
the selected button's Appearance panel; all use the existing Normal/rest palette
picker and explicit shared-policy Save. No new colour schema or storage format.

Shared build, preview/catalogue-product/brochure types, seven template/ZIP units
and ownership with nine negative fixtures pass. Seven distinct focused browser
cases pass across the final run plus the corrected template-only rerun: real
defaults/three themes/fonts/design isolation, same-ID import/disable precedence,
normal colour parts/variant propagation/save/reload/Showcase, existing explicit
save/nested editing, catalogue source switching and corrupt typography notice.
Two template assertions initially mistook inset shadows for CSS outlines and
numeric option values for pairing IDs; corrected to actual rendering/semantic
metadata, without weakening runtime predicates. A mistaken brochure tsconfig
command failed before checking files; resumed using its real configuration.
Failed receipts retained. No full font/palette suite or conformance claim.

Evidence: /tmp/design-one-base-*.log, /tmp/design-one-base-browser/,
/tmp/design-one-template-browser-final.log and its screenshot directory.
Reviewed default-colour inspector and promoted Showcase captures; scoped
preparation/whitespace and README source/reader review pass. Preview responds
HTTP200 at http://localhost:5189/controls and remains running. Original ZIP
untouched; changes remain uncommitted. Local/session settings can still override
the repo template; review fresh defaults in a fresh browser session.

## Named portable settings — active 2026-11-15

User approved naming/export/import of current design settings in preview and
brochure. Reuse policy validators/providers and same-origin font sources; do not
copy app helpers or introduce catalogue dependencies in the brochure. Existing
frontend diagnostic exception applies to closed settings, archive and local
storage/asset validation. Browser-only effects, no repo saves/commit/push.

- [x] Shared portable settings contract and application scope.
- [x] Bounded ZIP reader/writer, required fonts/notices, stable IDs and names.
- [x] Shared session workspace and accessible import/export/replace/copy UI.
- [x] Connect preview capture/working settings and actual brochure consumption.
- [x] Ownership/selector/docs plus focused unit/types and cross-app browser proof.

Capture design-wide resolved settings, excluding inspection UI and per-specimen
overrides. Carry authoring references where available, preserve legacy session
records, and state any unavailable authoring controls rather than inventing IDs.
Version/size/path/digest/font failures must preserve previous settings. Library
source reviewed: https://github.com/101arrowz/fflate (2026-11-15); pin installed
version and keep it out of ordinary runtime imports. Milestone proof is a named
preview→ZIP→brochure→ZIP→preview transfer with theme/font and rollback checks.

Completed: shared settings/provider scope and isolated fflate 0.8.3 archive tools;
same public workspace/dialog in both apps. Required native WOFF2 faces and their
notices travel with the named ZIP. Stable IDs, editable names/descriptions,
explicit replace/copy, session selection and reset are implemented. Imports stage
font decoding and an atomic IndexedDB write before replacing the active layer.
Capture includes known resolved settings, not arbitrary CSS or page content.
Imported source IDs remain provenance; the brochure retains its host registry.
Local template edits preserve unrelated imported templates. Layout iframe
specimens refresh and hydrate controls on activation/reset.

Final focused proof: five bundle tests, sixteen existing runtime/action/shadow
tests, shared/preview/brochure types, six package boundaries and nine ownership
fixtures passed. Three paired browser cases passed (33.1s): actual four-face
preview→brochure→preview transfer, dark/desert themes, reset/local overrides and
reload; invalid archive/font/storage rollback and same-ID copy/replace; iframe
region capture/import and independent template overrides. Includes 320px dialog
reflow, focus restoration and a zero-violation automated brochure scan, not a
conformance claim. Screenshot inspected in the paired browser output.

Preparation /tmp/design-bundles-preparation.log and
/tmp/design-bundles-layout-preparation-final.log passed; final evidence is under
/tmp/design-bundles-*-final.log. Initial development failures exposed a bounded
pixel-gutter admission mismatch and an unnecessary colour→registry dependency;
both were corrected without weakening ownership guards. The README skill guided
the source-backed bundle format/storage/usage guide. No full catalogue matrix,
backend, automatic cross-origin sync, product-source write, commit or push.
Cached bytes may outlive a tab; selection is session scoped and the ZIP is the
durable transfer. Resolved-only palettes do not invent missing authoring anchors.

## Shared actions slice — 2026-11-14

Completed correction — style edits update the shared live Controls draft, not a
React specimen-ID policy. Remove the obsolete per-instance policy override path.
Shared geometry/state/shadow assignments update every action; colour mappings
remain scoped by their existing variant/state keys. Keep only variant/size as
local specimen props. Explicit Save persists the draft; Reset action style
restores the saved baseline and selected specimen props. No shared policy schema,
archive or validation change. Prove live propagation, variant-colour isolation,
reset and explicit save/navigation using the existing focused Controls cases.

Removed the per-instance policy field and lookup, rather than copying policies
between specimens. Inspector, sidebar and nested colour editor now share one
draft. Preview types and three focused browser cases pass (20.5s), covering
pre-save propagation to text/icon/link specimens, variant-colour isolation,
specimen-only size/variant choices, saved reset, navigation/reload and design
isolation. Reviewed the shared-style screenshot. Logs and captures are under
/tmp/action-shared-draft-*. README skill reconciled the former per-specimen
wording. No shared schema, generated outputs, native hover/ring changes, full
catalogue suite, commit or push. Earlier ZIP round-trip proof remains separate.

Completed correction — preserve configured pointer feedback during inspection.
Keep inert content and its labelled keyboard editing target: removing inert
exposed nested native controls and was rejected by the accessibility scan.
Forward wrapper hover/pressed visual state into the same shared action CSS rules
as native states, without duplicating effect declarations or changing specificity.
Disabled/busy guards remain intact. Keep the edit-hover ring removed and preserve
keyboard focus. Include expression-array text in edit labels. Scope: inspection
wrapper/shared CSS/guide and focused interaction proof; no shared policy schema,
catalogue generation or additional validation predicates.

Preview types and three focused interaction cases pass (25.6s). Covers configured
hover colour/underline/lift, pressed inset, pointer exit, no selection ring,
blocked native activation/navigation, class editing/reset and disabled selection.
A separate native smoke passes hover/lift/press/single activation/reduced motion/
disabled guards. Screenshot reviewed. Retained JSON report has zero axe violations
and one incomplete color-contrast group for partially obscured scrolled sidebar
labels; that group remains unverified, not a conformance pass. Initial test
assumptions were corrected: the example palette intentionally has identical
rest/hover/active orange roles, and Escape retains legitimate keyboard focus.
Evidence: /tmp/action-inspection-feedback-{preparation,types,browser}.log,
/tmp/action-inspection-feedback-report.json and
/tmp/action-inspection-native-smoke.log. Rejected nested-control receipts remain
under /tmp/action-native-hover-*. No broad font/palette suite, commit or push.

Active follow-up — explicit action Save to design with live specimen drafts.
Promote the selected validated ActionPolicy to a product/design/preset-scoped
tab-session baseline, consumed by Controls and Showcase and captured by existing
ZIP tooling. Keep variant/size as labelled specimen props, not global defaults.
Reset local edits to the saved/imported baseline; failed storage preserves the
previous save and reports failure. Reuse validateActions, existing storage access
and public scopes; no new shared component schema, renderer, backend or repo save.
Predicates remain actions.policy/session storage under the existing chat-local
frontend diagnostic exception. Scope proof to save/unsaved/reset/isolation,
navigation/reload, ZIP transfer and keyboard/focus; no font/palette matrix.

Implemented follow-up — pressed inset-edge colour: extend the existing semantic action
colour map/editor rather than introduce a second colour picker or raw CSS.
Separate inset feedback from text, outer border and elevation shadows; reuse the
same binding for hover/processing edges. Omission preserves currentColor and old
policies/ZIPs. Predicate owner remains validateActionColours/actions.policy under
the existing frontend exception. Scope: shared builder/CSS, editor, focused
policy/ZIP/type and actual pressed-paint proof; no catalogue regeneration.

Inset admission/build/types and17 shared tests plus5 ZIP tests passed. Four
focused browser cases passed (44.7s), including three themes, three variants,
mouse/Space, default restoration, mobile colour panel, accessibility scan and
combined effects. First paint check exposed early CSS variable resolution;
fixed by inheriting numeric geometry and composing edge colour on each button,
alongside existing per-object shadows. No raw CSS/HEX policy inputs were added.

Completed follow-up — Controls page default inspection (user confirmed Controls
only, not Kanbien brochure): remove Edit/Try UI and obsolete toggle state,
always select specimens by click/keyboard, show actual DOM class names in the
property panel and preserve live property/reset editing. Keep actual shared
actions normal; native-behaviour tests use the same page in an unlinked fixture
without inspection. No new product renderer or generic DOM/CSS editor.

Preview types, ownership/nine negative fixtures and six focused browser cases
pass. Covers live class updates/reset, keyboard selection and focus return,
disabled specimen inspection, nested colour panels, pressed inset colour,
state/variant isolation/mobile panels, native actions/busy guards in the same
renderer fixture, and shared shadow drafts. Reviewed both editor/inset captures.
Logs: /tmp/default-action-inspection-{preparation,types,ownership,browser}.log;
screenshots/traces: /tmp/default-action-inspection-browser/. Public Controls
remains available on http://localhost:5189/controls. No full catalogue suite,
brochure edits, commit or push; user visual acceptance remains separate.

Completed follow-up — 2026-11-15: add optional surface-blend/role tint mode,
object contribution and darkness to the closed shadow policy. Preserve old
role-only session drafts. Resolve shadow colours on each caster (not its scope),
using its painted surface and receiving semantic surface; action state colour
overrides must participate. Extend lab with material/receiver examples and
independent colour-blend/darkness/opacity controls. Scope: shared shadow API/CSS,
semantic receiver bindings, action surface bindings, preview lab and focused
policy/browser proof. Existing frontend diagnostic exception covers added enum
and finite range predicates under shadows.policy. No product migration or deps.

Implemented objectMix/darkness bounds 0–1 and optional colourMode, with old drafts
retaining role mode / 62% black. New defaults use 50% object / 50% receiver and
65% darkness. Shared CSS resolves tint on each caster, not its scope; pure
geometry/configuration maps remain deterministic and nested lighting is live.
Actions bind actual state paint, including semantic overrides; transparent quiet
states use receiving context. Semantic surface containers bind that context;
custom surfaces explicitly bind paint and receiver (no pixel/ancestor sampling).
Lab exposes mode/blend/darkness, material and receiving-surface examples. Drafts
remain per-product/design browser-session previews shared with Controls.
README skill used for source-reviewed bindings, defaults and limitations.

Shared build, shared/preview typechecks, fourteen focused shadow/action unit
tests and five focused browser cases passed. Browser evidence covers blend
endpoints, black endpoint, fixed-role mode, reload, per-design drafts, state
paint, edit/reset/native activation, three theme scans and320px reflow.
The first new endpoint run stopped on Playwright's malformed '.5' range input;
corrected to '0.5' and that case passed. Initial state-key TypeScript error was
corrected; closed ActionTokenName union is protected by a compile-only fixture.
Reset proof accounts for zero-sized transparent elevation slots rather than
requiring keyword none. Screenshot reviewed at /tmp/shadow-surface-browser-final.
Preparation logs /tmp/shadow-surface-blend-*preparation.log; tests/types under
/tmp/shadow-surface-*. No full font/palette suite, new dependencies, commit,
product-source save, physical simulation or accessibility conformance claim.

Approved click editing/shadows slice: explicit Edit/Try switch on Controls;
app-owned per-specimen policy/variant/size overrides with a native inspector,
inert specimen content in Edit and independent reset. Shared actions retain
normal native behavior in Try. Reusable shadow presets/classes and a shared
lighting policy feed a separate /shadows lab and optional action rest/hover/
pressed shadow assignments. Article reviewed: Josh W. Comeau, Designing Beautiful
Shadows in CSS, https://www.joshwcomeau.com/css/designing-shadows/ (2026-11-15).
Use coherent offset ratio, layered contact/ambient shadows and colour-role
tinting; author original bounded profiles rather than copying example code.
Owners: pure shadow contract/compiler + provider/CSS in shared package; lab,
selection and local drafts in preview. New validation predicates: closed shadow
policy, finite bounded lighting values, ColourRole and preset IDs; fixed
shadows.policy/actions.policy under the existing frontend diagnostic exception.
No permanent save, product schema, new dependency or automatic spectra inference.
Scoped proof: policy bounds/determinism/nesting, edit-vs-try activation, disabled
selection, local isolation/reset, keyboard focus, shadow assignment/lab themes.

Implemented: Controls Edit elements toggles app-owned inert selection targets;
each selected specimen gets local policy/variant/size overrides and independent
reset. Right inspector supports nested colour dialog, focus return and rest/
hover/pressed shadow assignment. Normal mode still uses public native controls.
Shared shadows/v1 defines six classes, bounded lighting, role tint and original
layered profiles; ShadowScope and compiler export complete deterministic maps.
Shadows lab at /shadows applies one class across cards/tools/actions. Validated
lighting drafts share sessionStorage per product/design with Controls; reload
preserves lighting, not per-element overrides. Storage/parse/validation failures
keep a visible fixed notice and defaults/current-page edits. This is a preview
draft, not a product schema or committed design. Preset assignment composes with
existing state effects and leaves disabled/busy behavior intact.
Shared build/types, preview types, fifteen unit cases, six package boundaries,
ownership/eight fixtures and five focused browser cases passed (48.8s total).
Browser proof covers edit/reset/activation isolation, disabled selection, nested
focus, per-design lighting, real shadow geometry, all three theme scans and320px
reflow. Captures reviewed: /tmp/actions-shadows-browser. No approved screenshot
baseline, human AT acceptance or conformance claim. README skill guided public
shadow API, action integration and preview docs. Initial strict-optional TypeScript
errors were normalized in app metadata and types passed. Preparation stopped with
signal143 after metadata/drift checks; no active process or check failure remained.
The same preparation resumed successfully; logs /tmp/actions-inspection-shadows-preparation*.
No dependency, full font/palette matrix, commit or push.

Approved colour/indicator follow-up: optional closed state/variant mappings for
surface/text/border to existing ColourRole identifiers; full default maps and
theme-live CSS references. Preview opens a right editor from normal
appearance or each state, returns focus on close/Escape and offers live named
role swatches plus reset. Native dialog manages keyboard focus/Escape and offers
theme selection plus a shared live sample. Extend indicators with double ring, orbit, bouncing
dots and equalizer bars, retaining animated/static/reduced-motion controls.
New predicates: mapping keys and role membership plus new indicator enum values;
existing actions.policy fixed error and chat-local diagnostic exception apply.
No raw CSS/HEX policy, persistence or colour engine changes. Focused proof covers
scope reset, role validation, state precedence, theme updates, panel keyboard/
mobile behavior, indicator animation variants and disabled/busy invariants.

Implemented: Normal colours and state-specific buttons open ActionColourPanel.
The native right-side dialog has state/variant/part selection, theme-live role
swatches/HEX, a shared live button sample, per-part/default and state/variant
colour reset, Escape/Close focus restoration and mobile sizing. ColourRole
references compile into45 complete variables; missing entries restore defaults
and isolate nested scopes. Shared indicators now offer seven styles with size,
duration, static and reduced-motion support. Existing presets remain compatible.
Public exports and guide, preview guide, selector and ownership inputs updated.
README skill used for the bounded source-reviewed API/editor explanation.
Shared build/types, preview types, twelve unit tests, six boundaries and ownership
with eight negative fixtures passed. Four focused browser cases passed across
initial/targeted runs: role/theme/keyboard/axe, state/variant/mobile isolation,
seven indicator styles and native behavior. First run found visible HEX missing
from accessible names and focus restoration attempted before modal close; both
fixed and the two colour cases passed on rerun (56.7s total). Captures reviewed;
swatch scroller and sticky Close improved during visual review. Evidence:
/tmp/actions-colours-browser, /tmp/actions-colours-rerun and
/tmp/actions-colours-panel-final.png. Preparation logs use /tmp/actions-colours-*;
initial prose false-positive was clarified. No catalogue generation, new deps,
saved-policy migration, commit, push or accessibility-conformance claim.

Approved progressive state editor follow-up: collapsed Action states menu and
per-state disclosures; independently combine colour, underline, inset outline,
shadow and movement for hover/pressed, with bounded effect characteristics.
Unavailable border style/width and processing indicator size/speed/animation/
outline are independent settings. Shared optional detail records replace their
state preset effects; old enums/defaults remain compatible. App owns editing,
shared validation/compiler/CSS own effects. New predicates: closed records,
booleans, finite bounded numbers and border style; fixed actions.policy under
the existing frontend diagnostic exception. Native disabled/busy guards and
reduced-motion/focus requirements remain invariant. Local-only settings, no
new dependency/product schema or unrestricted CSS. Proof stays scoped to actions.

Implemented: ActionStateMenu is collapsed initially; state forms and effect
parameters disclose only on request. Hover/pressed custom records combine
colour, underline, inset edge, shadow and movement. Movement direction is separate
from nonzero distance, so keyboard adjustment cannot hide its focused slider.
Unavailable border and processing size/cycle/animation/outline are independent;
per-state reset preserves other edits. Shared contracts reject unknown records,
nonfinite/out-of-bounds values and explicit undefined; old presets remain valid.
Ten units, shared build/types, preview types, ownership/eight negative fixtures,
and nine focused browser cases pass across initial and targeted runs. First
combination assertion expected the wrong Chromium shadow serialization; corrected
without changing rendering. One three-theme scan timed out at45s under concurrent
checks and passed unchanged on targeted rerun (25.4s). Final disclosure/movement
flow passed in12.7s. Evidence retained in /tmp/preview-colour-owner-results,
/tmp/action-menu-rerun and /tmp/action-menu-final. Editor capture review completed.
Preparation logs: /tmp/actions-menu-preparation.log and its final refresh.
README skill guided bounded API/editor docs. No full font/palette matrix, product
save contract, commit or push. Human AT/visual approval remains separate.

2026-11-15 approved follow-up: configurable unavailable, processing and pressed
appearance. Extend the existing optional policy enums and complete builder map;
keep native disabled/busy guards, accessible names, focus and reduced motion.
No persisted toggle/aria-pressed: pressed means transient pointer/key activation.
New validation predicates are three closed optional enums under actions.policy,
using the existing chat-local frontend diagnostic exception. Preview owns local
selects/examples; shared package owns generation/CSS. Focused units/types/browser
proof covers legacy defaults, invalid enums, nested reset, each treatment,
press/release, disabled/busy activation guards and reduced motion. No new deps,
product schemas, font/colour changes or full regression matrix.

Completed 2026-11-15: unavailable muted/outline/preserve, processing spinner/dots/
indeterminate bar, and pressed inset/depress/colour/none are public optional
policy fields with legacy defaults. Complete CSS maps retain scope isolation;
pressed colour pairs reuse semantic primary active/foreground roles, disabled
preserve keeps each variant's existing pair. Motion stops under reduced motion.
Controls sidebar and mock icon-only save demonstrate them. Shared build/types,
preview TypeScript build, nine units, ownership/eight fixtures, whitespace and
seven focused Controls browser cases passed (1.5m). Pointer hold/release, Space,
touch tap, all processing modes, disabled/busy guards, names, theme scans and
reflow covered. Inspected state capture; no approved visual baseline or human
AT conformance claimed. Preparation log: /tmp/actions-states-preparation.log.
Preview restarted on5189. README skill supplied the bounded public policy guide
update; no commit, push, dependency or unrelated regression work.

Follow-up approved: start/end decorative icons on text buttons, icon-only examples
for all variants, optional closed hover policy and a0..2rem radius slider. Preserve
old actions/v1 policies by defaulting omitted hover to standard; no saved design
migration. Pure policy/compiler/CSS own hover, app owns inspector/examples. New
predicate: hover enum; same safe actions.policy error/approved frontend exception.
Focused proof covers icon labels/loading, each hover style, disabled/busy guards,
keyboard slider, nested-policy reset and reduced-motion lift suppression. README
skill supplies the narrow API update; no dependency or font/colour-data changes.

Follow-up complete: shared build/types, preview TypeScript build, eight runtime
tests, six boundary tests, ownership guard/eight negative fixtures and all four
focused Controls browser cases pass. Browser cases cover icon names/order,
keyboard radius endpoints/steps, all five hover treatments, disabled/busy guards,
reduced motion, theme scans, saved fonts/colours and narrow enlarged labels.
Inspected the light capture; shortened the hover option label to avoid clipping.
Scoped preparation passed; screenshots remain review evidence, not approved
baselines. No full font/palette regression, new dependency, commit or push.

Approved next slice: native Button, IconButton and Link, shared action geometry,
Controls preview and working Showcase usage. No forms, dialogs, backend, new
dependencies, automatic spectra matching or permanent product-source saves.

- [x] Add closed actions/v1 shape/density policy, deterministic CSS-variable
  generation and scope; preserve earlier product/registry schemas unchanged.
- [x] Native primitives, shared state/variant pattern and public controls; primary,
  secondary, quiet, small/medium/large, disabled/loading and keyboard focus.
- [x] Controls lab at /controls with saved colour/typography consumption, themes,
  configurable geometry and real interactions; Showcase uses public controls.
- [x] Document public exports/bounds, register focused proof, run types/build,
  contract/type tests and bounded browser/a11y/reflow evidence; inspect captures.

Ownership: shared action schema/resolver/scope/rendering in design-system; app
owns lab state, example text and callbacks. Product callers may precompile a
validated action policy; this slice does not extend product source versions or
claim a session-save contract for geometry. Existing colours and readable helper
typography are reused; no display fonts for control labels. Builder variables
derive from complete semantic action policies, never component-local design IDs.

Predicate inventory: closed policy, finite bounded dimensions, enum values,
required icon label, loading/disabled activation blocking and safe link protocols.
Use the already approved chat-local frontend diagnostic exception with fixed
error codes; no platform diagnostic dependency. Accessibility: native button/link
semantics, names, focus, target size, busy state, long labels, theme contrast,
reduced motion, forced-colour tolerance and narrow reflow. Human AT/zoom/visual
review remains separate from automated proof; no conformance claim.

Implemented Button/IconButton/Link and ActionsScope, public pure policy and
deterministic declaration compiler, bounded geometry controls and /controls.
Showcase action-shaped links remain anchors; Clear notes clears and focuses the
existing textarea. Saved colour/helper font choices apply in Controls. Policy
does not write into product definitions or saved session geometry. Existing
registries remain compatible; catalogue/font/palette sources are untouched.

Proof: shared/preview types and preview production build, six action/runtime
units (four new), six package boundaries and ownership/eight negative fixtures.
Three focused browser scenarios pass including real keyboard activation, busy
blocking/focus, design isolation, saved colours/helper font, all three themes,
axe scans,320px enlarged labels, reduced-motion and emulated forced-colour focus.
Captured light/dark/desert/narrow specimens; reviewed screenshots and replaced a
missing font glyph with SVG. New README links resolve; skill used for source/API
ownership, worked examples and explicit unsaved-geometry limits.

Initial ownership proof rejected runtime imports from the build-only schema
folder; moved the pure contract to action-policy.ts, retaining a build-time
re-export adapter, then guard passed without exemptions. Forced-colour focus
test initially asserted programmatic focus after mouse input; changed it to
actual Tab/Shift+Tab navigation, retaining the outline assertion, and reran only
that scenario successfully. An initial unqualified test-file filter also matched
the legacy preview-controls suite; stopped before its cases ran and used the
exact tests/controls.spec.ts path. No full font/profile matrix or Git operation.
Existing font-data chunk warning remains. Human AT/real zoom/other browsers and
approved screenshot baselines remain unproved. Preview: localhost:5189/controls.

## Typography session baseline — 2026-11-14

Completed slice: save the preview's registered direction, pairing and eligible role
font alternatives alongside its independently saved colours, then consume both
in Showcase. Tab-session only; no product compilation or catalogue reassessment.

- [x] Share existing direction/role candidate lookup between arrows and saved-input
  validation. Store bounded IDs/native weight/style, never CSS or assessment data.
- [x] Add design-scoped Save/Reset to typography; restore on navigation/refresh.
  H1–H6 remain one choice; local experiments and rejected saves preserve baseline.
- [x] Apply saved typography in Showcase independently of colour/layout with local
  pairing override/reset, preserving specimen identity and notes.
- [x] Extend owning session standard/check mapping and source-backed preview guide.
- [x] Focused unit/browser proof: corrupt/foreign/oversized/stale/unsupported data,
  storage failure, two-design isolation, custom face inheritance, colours + fonts
  together, local override/reset and retained content. No full font matrix.

Predicate inventory: registered direction/pairing membership, exact eligible native
font instance and restricted-Banner opt-in, closed/bounded session validation,
storage failures. Existing user-approved frontend/local-validation diagnostic
exception applies. No new platform errors. Accessibility scope: native labelled
controls, status notices, keyboard operation and preserving specimen content/focus;
this is not an accessibility conformance or font-approval claim.

Proof: preview types and production build pass (existing large font-data chunk
warning retained), four new session units, six focused browser cases (two new
typography-session cases, two existing colour-session cases, two existing arrow/
heading cases) and ownership guard/eight negative fixtures pass. One first-run
browser assertion inspected design options before the lazy route mounted; added
an explicit visible-control wait and reran. No runtime assertion was weakened.
Session/frontend validation exception retained; data, assessments, generated font
CSS and product configurations unchanged. README skill used for the scoped
save/reset guide and stale unsaved-only wording correction. No commit/push.

## Preview destination correction — 2026-11-14

The user corrected the destination to design-system-preview, superseding the
brochure destination below. The original experiment stays retired.

- [x] Archive16 untracked retained sources and the pre-correction brochure entry
  in docs/03.product/design/retired-colour-tools/preview-owner-correction.json;
  verify hashes and absent destinations before moving. Prior archive unchanged.
- [x] Move composer/named pages, panels/styles, session helper and focused tests
  into the preview. Restore brochure's catalogue-free product consumer boundary.
- [x] Scope saves to injected catalogue product and selected design; reuse public
  runtime colour definitions in Showcase with independent font/layout controls.
  Page-local primary/theme or catalogue overrides reset to the saved palette.
  Old brochure storage is not imported; no cross-app or product-source writes.
- [x] Update ownership standard, workflow, dependency guard/fixtures, dependency
  lock, command/check registration and bounded README guides.
- [x] Preview production build and connected preview/brochure type checks pass;
  four session units and eight ownership fixtures pass. Five focused Chromium
  cases pass: Save → Showcase font/layout retention → override/reset → navigation,
  lazy-route request isolation, HEX override, hue controls and named-colour browsing.
  The first browser run timed out locating the Theme label; the role-based selector
  passed on rerun. No production assertion relaxed. Screenshot of saved orange
  Showcase inspected; no Vite overlay. Build retains large font-data chunk warning.

Preview server remains on5189: /colour, /colour/named-colours and /showcase.
The brochure remains on5186 as a separate consumer. Frontend/local-validation
exception remains applicable; predicates and storage validation are unchanged
apart from namespace/owner. No data regeneration, full font/profile matrix or
Git commit. README skill used to explain the corrected flow and its limits.

## Brochure colour consolidation — 2026-11-14 (superseded destination)

Supersedes the separate colour-preview browser ownership below; the independent
colour-catalogue package remains. User approved moving only composer/named-colour
pages into the Kanbien brochure and retiring the separate experiment.

- [x] Inventory35 uncommitted sources; check destination absence and source hashes.
  Preserve exact source in docs/03.product/design/retired-colour-tools/preview-migration-snapshot.json
  before applying moves/removals. No committed-path migration or discarded work.
- [x] Move retained pages/panels/tests into apps/design-system-brochure/src/colour
  and tests. Remove old app registration/bootstrap and reference-palette UI.
- [x] Extract pure semantic application to packages/design-system/colour/composer-runtime.ts;
  catalogue candidate generation retains its public runtime re-exports.
- [x] Add versioned product/design-scoped session Save/Reset. Validate stored input,
  all themes, contrast and surface limits. Local article edits override the saved
  baseline, then Reset restores it. No backend/repo writes or cross-tab contract.
- [x] Update owning standard, workflow, dependency guard/negative fixtures, selector,
  commands, lockfile and bounded source-backed guides. Catalogue imports are
  confined to lazy brochure colour-authoring pages, not article startup.
- [x] Shared/catalogue builds, brochure production build, brochure/preview/product
  types,20 colour/session unit cases and8 ownership fixtures pass. Five focused
  browser cases pass: session navigation/reset/isolation, article request isolation,
  HEX overrides, hue-family controls, named-colour loading/search/navigation.
  Migrated named-colour test initially waited for a retired generator link; updated
  to the actual brochure dropdown and reran successfully. No full visual matrix.

Preview: http://localhost:5186/colour and /colour/named-colours; article at /.
Existing approved frontend/local-validation diagnostic exception applies. New
predicate owner is colour-session.ts; failures are local notices, not platform
diagnostic records. Retained data/licences/assessments were not regenerated.
README skill used for source-backed route/storage explanations. No commit/push.

## Colour-tool extraction — 2026-11-11

Active slice: move the independent named-colour catalogue, classifiers, palette
generators, reference experiments and their three pages into
`packages/colour-catalogue` and `apps/colour-preview`. Design-specific direction
recipes, themes and product compilation remain in design-catalogue; shared colour
math/rendering remains in design-system. No palette or rating algorithm changes.

Inventory: dry-run `/tmp/split-colour-moves.log`, SHA-256 snapshot
`/tmp/split-colour-inventory.json`. All relocated files are existing untracked
chat-owned additions. Move script refuses destination collisions/source changes.
Compatibility: public design-catalogue classifier/palette exports delegate; old
preview URLs render the new app through its public browser entry. Old JSON asset
exports are retired; all active consumers use colour-catalogue's canonical exports.
The initial three symlink aliases were removed after the check selector rejected
symlink inputs; no dataset was deleted. Existing commands delegate to new owners.
Historical logs and source provenance are not rewritten. No Git operation.

Predicate inventory: existing colour validation, worker loading/retry, clipboard,
filtering and randomisation retain their predicates and safe errors. Only package
resolution, page routing and navigation ownership change. Existing chat-only
frontend diagnostic exception applies; no server/platform predicates are added.
Product-owned frontend composition supplies the new localhost entry, not the app.
Accessibility: preserve headings, native controls, status messages, keyboard and
reflow; inspect one actual colour-only entry and retained reference interaction.

Proof: source data hash equality, new package build, connected consumer types,
existing classifier/palette tests, ownership negatives, focused browser smoke.
Do not rerun unchanged typography matrices. Rebuild the palette index through its
generator because the implementation fingerprint includes canonical source paths;
prove all other index content is unchanged. Rollback is a reverse, hash-checked
move of these exact files, never restoration of a dirty directory. ADR:
`docs/03.product/adrs/colour-catalogue-extraction.md`.

Extraction proof: 49 files moved with byte equality; twelve data/source/fixture
hashes retained after wiring. Regenerated palette index differs only in versions
provenance, not colours, buckets, order or source. New package and existing
catalogue builds pass; new app types pass. Scoped preparation passes after
replacing unsupported aliases and using file (not directory) arguments. Retain
those initial failures in /tmp/colour-split-prepare*. Ownership guard and all seven
negative-fixture tests pass; all28 colour tests pass. Standalone browser smoke
passes search, three-link navigation, random-primary replacement,320px reflow,
scanner zero violations and generator worker readiness, without font/catalogue
requests. This is not visual acceptance or accessibility conformance. README skill
used to relocate detailed guides and document the source-backed public boundary.
Evidence /tmp/colour-split-*. Old full-browser timing limitations remain historical;
this migration does not claim to have completed that unrelated pending sweep.
Standalone Vite production build and existing preview compatibility typecheck
also pass. Live5190 renders96 cards; old5189 reference URL renders13 shuffle
buttons with no page errors. Screenshot /tmp/colour-split-live.png inspected.
The server remains running at http://localhost:5190/ . No commit was made.

User authorizes the connected architecture/harness implementation, not commits,
pushes, deployments, new font ratings or backend features. Active worktree remains
the session's recorded October31 design-system worktree. Current design package,
app and governance additions are untracked chat work; preserve unrelated edits.

## Ownership and compatibility inventory

- Move authoring data, assets, assessment types/eligibility, recipe-specific
  resolvers/schemas/tests and generated catalogue to packages/design-catalogue.
  Keep240 font records,4320 scores,95 recipes,625 profiles and existing evidence.
- Keep shared components/CSS, role vocabulary, generic schemas/resolvers and
  validation in packages/design-system. A catalogue-only legacy provider adapter
  retains preview fixture selection. Generic runtime has no catalogue imports.
  Catalogue helper wrappers delegate to public shared compiler exports.
- Catalogue exports move to @kanbien/design-catalogue; update actual preview
  imports. Shared public components remain @kanbien/design-system. Historical
  identifiers/paths in content-bound reports remain unchanged.
- design-one/design-two are unapproved catalogue fixtures. Selected customer
  configurations/outputs live under products/kanbien-platform/design. Product
  bootstraps inject registries into public browser modules, avoiding cycles.
- Register the preview under products/design-system-catalogue and the new
  apps/design-system-brochure under Kanbien. Existing server mounts stay intact.
- Migrate current guides/rules/commands/checks by responsibility. Reports/logs
  are history. Catalogue APIs explicitly leave the unpublished shared runtime;
  no aliases in production entry points. No directory overwrites/deletions.

## Pre-edit predicate inventory

Registry: closed shape, bounded/unique product/design IDs, explicit default,
known selection and complete scoped variables. Compiler: source read/parse,
recipe references, aliases/bounds, native faces, confined paths, deterministic
check/write and failure-before-write. Browser registration: browser kind, public
entry, app/product association, no backend coercion or target secrets. UI:
switch/content retention, collapse/focus, disabled unsupported controls, no
catalogue payload in brochure, isolated chrome. Existing chat-only diagnostic
exception covers local safe design/frontend errors; Core/server stays untouched.

## Milestones

- [x] M1 — ownership/workflow/ADR, move/hash inventory and scoped-check policy.
- [x] M2 — catalogue extraction, generic runtime/compiler and catalogue consumer.
- [x] M3 — browser registrations, product bootstraps and selected Kanbien compilation.
- [x] M4 — brochure typography, isolated collapsible sidebar and real design switching.
- [x] M5 — negative boundary fixtures, scoped selection, builds/browser proof and guides.

## Completion — 2026-11-07

Implementation complete. Catalogue browser proof passes 11 focused cases;
brochure production proof passes three. The shared package build/runtime/boundary
checks pass, including the corrected compile-fail fixtures. Catalogue generation
is fresh, its public build and five boundary cases pass, and product compilation
is fresh with six contract cases passing. A dedicated compiler-only typecheck
now catches public-tool errors without the legacy profile matrix. It exposed a
heterogeneous tuple inference error; an explicit pairing union and typed proposed
calibration replace the unchecked cast. No emitted product values changed.

Ownership enforcement and five negative policy fixtures pass. Existing platform
contracts and server-product boundaries pass; the server manifest is unchanged.
Four delivery tracing/CI-preparation fixtures pass. The single installation-bound
fixture admits 512 resolutions and rejects 513. All 38 original source JSON files
(excluding the changed package manifest) retain their pre-move hashes. The brochure
delivers four selected families/seven WOFF2 files and notices, without catalogue
assessments or recipe data. The eight current consumer guides have 142 resolving
relative links; source/reader review and whitespace checks pass.

The interrupted catalogue run did not pass: WSL had full swap and cold-load/time
outs. Its retained log is not reused as proof. With memory clear, the unchanged
11-case focused browser run passed; no timeout/assertion was weakened. Both local
review servers are restored: catalogue http://localhost:5185/typography and brochure
http://localhost:5186/. Live browser probes confirm HTTP200, correct product scopes
and no page errors. Receipts/screenshots remain in the task cache named below.

Human review of these two new product compositions remains with the user. Colour,
direction selection, viewport simulation, themes, backend and deployment remain
unsupported. No exhaustive unchanged font/profile suite, provider action, commit
or publication is claimed or performed. Existing conservative package-impact
discovery can still list broader server/deployment obligations; this is focused
local frontend proof, not a repository-wide or deployment acceptance verdict.

## Proof and recovery

### Correction: align hero and article; remove top inset — 2026-11-08

User review rejected the differing hero/article text edges and the page-coloured
strip above the banner. Previous paint/scope checks did not assert that geometry.
Use the same reading-width PageContainer for both; remove only main's top padding
at desktop and narrow widths. Preserve bottom padding, full-frame semantic banner
paint, fonts, palette/configuration and heading hierarchy. No new runtime/error
predicates or public contracts; existing local diagnostic exception remains.

- [x] A1 — shared reading width and zero top inset; correct the bounded guide.
- [x] A2 — production build and focused rendered geometry/interaction proof,
  including eight designs, desktop/narrow and settings open/closed. Inspect actual
  captures and leave the live preview available; no full accessibility/catalogue
  or font/profile matrix for this layout correction.

Complete: brochure production build/app types, four focused brochure browser
cases and six ownership fixtures pass. Geometry explicitly covers all eight
designs at1440/320px, settings open/closed: hero eyebrow/Banner/subtitle and article
Title/body share inline edges; banner background meets main/colour/design frame
top and inline edges within1px. Live1968px check reports frameTop=heroTop=72 and
heroTextLeft=articleTextLeft=600, with no browser errors. Inspected default desktop
and320px captures: no coloured strip above the hero. Scoped preparation,16 guide
paths and whitespace pass; README source/reader review matches shared container
ownership. Evidence: .cache/design-hero-alignment-2026-11-08/ and
/tmp/design-hero-alignment-*.log. Live review: http://localhost:5186/.
This is geometric/local browser proof, not user visual acceptance or a rerun of
accessibility/conformance, unchanged font/profile/catalogue or deployment suites.

### Follow-up: brochure hero and full content scope — 2026-11-08

User requests a real Banner-role hero and removal of white strips around the
article. The current main padding and footer sit outside both design and runtime
colour scopes. Move the unchanged scopes outside main so main padding, hero,
article and footer inherit the selected values; paint main with the shared
semantic colour class. App shell CSS owns only structural wrapper flow/fill and
existing padding. No app-local font/palette/token overrides or new shared APIs.

Compose an app-owned hero from public PageContainer/Grid/Heading/Text and the
shared banner colour class. Hero is the single page h1, with short display copy;
article Title becomes h2 and its four sections h3. Keep original prose, title and
readable font roles. Use the existing grid gap between hero/article/footer, not
new specimen CSS or ungoverned raw design values. Banner fonts/assets are already
selected and pinned; catalogue and product configuration remain unchanged.

Predicates/consumers: correct provider/colour ancestry, selected main/outer canvas
paint across padding/footer, native Banner font/foreground/background, one h1 and
ordered headings, mounted content/font role retention, actual native face loading,
skip destination/focus and full eight-design narrow/enlarged/spacing proof. No new
runtime validation or diagnostic predicates; existing local exception remains.

- [x] H1 — scope fix and semantic hero/article composition.
- [x] H2 — focused brochure types/build/browser/ownership proof and live preview.
- [x] H3 — update affected guide sections and record evidence/limits.

No font reassessment, token generation, product defaults, new component/theme,
dependency, backend, provider/deployment or Git work is included. Automated scans
remain bounded evidence, not perceived font fit or accessibility conformance.

Complete. App types/production build, four scope/app-binding cases, six ownership
fixtures and all39 brochure browser cases pass. Actual six-direction checks now
include loaded Banner faces, shared banner foreground/background, main/footer
provider ancestry and canvas edges matching the outer design scope. All eight
designs pass keyboard/focus,320px,200% synthetic text and user-spacing checks,
now covering the hero as well as article.34 normal axe4.14.0 reports have zero
violations/incomplete; the isolated negative retains its expected one finding.
29 guide links, scoped metadata/drift preparation and whitespace pass.

The first SSR run caught the outer Grid incorrectly declaring single composition
with three children. Use the existing uncomposed grid with default24-span items;
do not relax shared child-count validation or assertions. Corrected build and
preparation precede the passing final checks. The initial live probe observed that
transient error before HMR recovery; a fresh corrected browser run returns HTTP200
and no page errors. Both failures and final evidence are retained under
.cache/design-hero-2026-11-08/. Reviewed wide hero captures and the Futuristic
bottom/footer capture: padding and footer share the selected canvas, no white strip.

Review http://localhost:5186/. The two guides now explain whole-main scope ownership
and the Banner h1 versus readable Title h2/section h3 hierarchy. Source product
definitions, generated tokens and shared rendering code remain unchanged. No
full catalogue/font/profile/colour matrix was run. Other browsers, real zoom/AT,
perceptual fit and conformance remain unverified.

### Follow-up: six complete article designs — 2026-11-08

User approves six representative product-owned compositions: Minimalist,
Authoritative, Historical, Futuristic, Playful and Romantic. Preserve the existing
default/editorial sources, default ID, article content and shared renderer. Add
six v2 product sources and registry entries; each source selects a registered
typography pairing and same-direction v4 colour recipe with supported layout
dimensions. Do not change catalogue recipes/ratings, invent a combined cross-product
catalogue, promote display fonts into reading roles or implement themes/controls.

Pre-edit ownership/predicates: product registry/default/selected sources, bounded
layout, registered typography roles/native capabilities, matching selected colour
direction and26 contrast pairs; compiler-owned six deterministic outputs and only
selected font families/licences; exact existing locked font packages declared as
production dependencies. App receives the expanded registry unchanged. No runtime
API or error predicate change; existing local diagnostic exception remains.

| Direction | Typography recipe | Colour recipe | Primary request | Gutter / reading max |
| --- | --- | --- | --- | --- |
| Minimalist | minimalist | minimalist--muted-accent | #2563EB | 32px /40rem |
| Authoritative | authoritative | authoritative--contrasting-accent | #0891B2 | 40px /44rem |
| Historical | historical | historical--nearby-hue | #DC2626 | 32px /42rem |
| Futuristic | futuristic--extended-systems | futuristic--high-contrast-accent | #0D9488 | 24px /46rem |
| Playful | playful--storybook-confection | playful--contrasting-accent | #65A30D | 24px /42rem |
| Romantic | romantic--lyrical-serif | romantic--muted-accent | #DB2777 | 40px /40rem |

Minimalist keeps quiet Inter; Authoritative pairs Literata with Source Sans3;
Historical uses EB Garamond/Literata on manuscript parchment; Futuristic uses
Electrolize/Exo2 against an instrument-like dark canvas; Playful uses Bubblegum
Sans/Figtree with lemon/aqua; Romantic uses Bellefair/Petrona with rose. These
registered proposals carry their original role limits, not new fit assessments.
The article does not render Banner; its more extreme display choices remain
separate configuration values, not forced onto the article title or paragraphs.

- [x] C1 — six sources/registry and exact selected production font declarations.
- [x] C2 — generated selected artifacts and integrated compiler/browser assertions.
- [x] C3 — focused product/ownership/brochure proof, guides and live review.

Applicable accessibility: one h1/native headings, persistent article/focus on
switches, native fonts, quantised contrast,320px reflow,200% text/spacing tolerance,
whole-page scans of all eight selected designs and settings states. Reuse the
existing brochure suite, not the unchanged font/profile/colour catalogue matrix.
Retain raw scanner results; success is not cross-browser/AT/conformance or
psychological-fit proof. The product now compiles eight designs,18 existing
selected families and26 pinned faces. Fourteen already-locked font dependencies
were added to the product using an offline, package-lock-only npm operation;
no new catalogue assets, package versions or ratings were introduced. Shared/
catalogue builds, selected generation, brochure build and both affected typechecks
pass. Guide source/reader review and28 relative links pass.

Complete. Nine product/shared contract cases, four scope/app-binding cases and
six ownership/negative fixtures pass. All39 production brochure browser cases
pass in1.2minutes: all eight configurations at1440/320px, settings open/closed,
keyboard/skip/focus,200% synthetic text, spacing tolerance, native font loading/
served hashes, same DOM/content on switching, real token/layout application,
collapse and existing primary overrides. Thirty-four normal axe4.14.0 reports
have zero violations and zero incomplete results. The isolated unnamed-control
fixture still reports its expected one violation. Scoped metadata/process
preparation and whitespace pass; generation check is fresh.

Rendered local probe confirms HTTP200, eight selectable designs and no browser
errors at http://localhost:5186/. Reviewed Historical/Futuristic/Playful wide
captures for distinct rendering and retained readable prose. Six live captures,
raw scanner results and logs are retained under
.cache/design-complete-2026-11-08/. Brochure JS is307.13kB, with only the selected
18 families/26 faces and notices; it contains no catalogue assessment data.
The two affected guides trace actual selections, recipe IDs, ownership and limits.
No app/shared renderer or catalogue source was changed. No full240-font/625-profile
or2052-colour matrix, provider/deployment or Git operation was run. Visual user
review, other browsers, real zoom/OS forced colours and assistive technology
remain separate; automated scans do not establish conformance or perceived fit.

### Follow-up: inline font candidate specimens — 2026-11-08

- Scope: catalogue inspection chrome only. Show each shortlisted font using the
  existing role-specific specimen text/size and its assessed native weight/style;
  reuse bundled-font loading feedback. Ratings, ranking, eligibility, font assets,
  shared rendering and the production brochure remain unchanged.
- Applicable accessibility: readable metadata separate from expressive samples,
  native filter controls, scalable sample text and narrow/enlarged RTL containment.
  Preview-only TypeScript passes. Six focused Chromium candidate cases pass,
  including native samples for all four roles, loading-failure disclosure,
  restrictions, filter/selection retention and narrow/enlarged RTL containment.
  No exhaustive pairing/profile run or broader conformance claim is made.
  Live review: http://localhost:5185/typography?view=candidates. Changes remain
  uncommitted; visual acceptance is pending.

### Follow-up: article reading page — 2026-11-07

- Scope: replace the brochure's font-role showcase with an app-owned article,
  using the existing reading-width container and public typography components.
  Keep product design switching and sidebar controls; no shared contracts,
  catalogue data, generated tokens, font choices or runtime predicates change.
- Proof complete: brochure-only TypeScript/production build and all three browser
  cases pass, including article semantics, retained content on switching,
  collapse/focus and narrow containment in both designs. Ownership guard and its
  five negative fixtures pass. Reviewed the rendered editorial article screenshot.
  Live review remains at http://localhost:5186/; user acceptance is pending.
  No full font/profile matrices or deployment checks were run for this page.
  Logs: .cache/design-products-2026-11-07/article-brochure-check.log and
  article-ownership.log. New work is uncommitted; earlier checkpoints are intact.

Use hashes for relocation equality, not another240-font assessment or625-profile
browser run. Exercise changed contracts with positive/negative cases and both
real browser consumers. Normal scoped preparation precedes final proof. Keep
one heavy build/test at a time under memory pressure. Preserve failed receipts
and resume unfinished work. Earlier interrupted proof is not a passing receipt.
The first document patch created the standard/workflow but could not create the
missing migration directory; inspect partial state, create that intended parent
and complete only missing files. No executable changes preceded this inventory.

Move helper defaults to dry-run; apply refuses collisions and changed hashes.
Receipts: .cache/design-products-2026-11-07/. ADR0034 owns the durable decision.
This frontend workflow is the explicit owner, not a bypass of the server-only
runtime workflow's stop conditions. No Git operations or deployment.
