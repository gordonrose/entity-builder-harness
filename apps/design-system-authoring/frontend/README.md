<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.preview.readme
version: 8
status: active
created_on: "2026-11-02"
updated_on: "2026-11-29"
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

## Current local preview

Open http://127.0.0.1:5194/. The permanent service runs `npm run design:local:dev`
from its own checkout of `main`; see
[keeping the preview running](../../../products/kanbien-platform/tests/test-infrastructure/local-design-proof/README.md#keep-the-preview-running-without-a-terminal)
for how to update it.

The public `/specimens` entry starts region and shell frames without the editor.
`specimen-context.tsx` checks parent messages and applies current design settings,
then acknowledges the committed version. `useSpecimenHost.ts` resends after frame
reload and ignores stale/wrong-source acknowledgements. Live preview edits remain
in the parent's working copy. The performance command records application-ready
estimates and preserves missing/failed observations.

## Active roadmap and layout primitives

Follow the [phased plan](../../.agentic/03.product/design/plans/implementation/catalogue-foundations-and-controls.md):
Layout Foundations first, Spacing & Surfaces next, then expanded control families.
The unfinished fifty-text-field editor is paused, not a delivered template picker.

Open [the primitive lab](http://localhost:5189/?layout=primitives), or choose
Box, Flex, Grid, Section, Container under Layout specimen. The original Columns
and height and Application shell choices remain available. Primitive, theme,
LTR/RTL, columns, padding/gap steps and optional box outlines are inspection
choices. Shared spacing/scaling previews live in the selected design's working
copy. Save in the secondary navigation persists that copy, together with other
changed settings. Shared layout primitives on other pages consume the same
working settings; inspection controls are not saved.

Box (with explicit grid display), Flex and Grid show enough regions for complete
desktop rows, including8,12 and24 columns; narrow viewports use their documented
stacking rules. Show24-column grid adds a noninteractive reference guide without
changing gaps or layout. It is separate from Show layout boxes.

Expand Viewport and surrounding padding for presets from480×720 to3840×1600px,
or exact width/height fields within those bounds. Use exact viewport renders the
same shared primitives in a real iframe and scales its display to fit the lab;
breakpoints use the unscaled iframe width, not the outer browser or scaled image.
Turn this off for normal browser-scale inspection. Independent left/right
gutters accept0–200px and stay physical in RTL; primitive start/end padding still
follows reading direction. Viewport, gutters and guides never save/export.
The app-owned [viewport helper](src/inspection/LayoutViewport.tsx) retains React
design contexts and copies CSS only into a constant document, not user markup.

The primitive lab initially inherits the saved colour theme. Its frame, header,
menu and canvas consume page/section/raised roles, while visible region borders
and alternating secondary/accent-subtle fills distinguish layout boundaries.
Applied design colours shows the actual role names and HEX values. No palette
is regenerated or changed to make a layout specimen more visible.

The public [layout API guide](../../../packages/design-system/05.primitives/Box/README.md)
documents responsive values, named breakpoints and logical props. Export includes
the saved policy, not this page's unsaved spacing draft or inspection controls.
Older ZIPs retain defaults. Saving does not rewrite product sources or publish to
other apps. The plan records actual proof and pending manual accessibility review.

The composing product can supply validated defaults through `App`'s
`designTemplates` property, keyed by registered design ID. The catalogue product
currently supplies [Design one's saved template](../../../products/design-system-catalogue/design/design-one.settings.json).
Selection changes the inherited template without replacing page content. Imported
ZIPs override that layer; explicit session saves/local controls remain overrides.
The app does not read private product files or auto-save changes into the repo.
Use a fresh tab/session to review repository defaults without earlier saves.

## Shared controls

[Forms](http://localhost:5189/forms) previews the shared text field, text area,
checkbox and single/multi-select components. `/controls` and `/fields` remain
aliases for the text-field starting point. Edit opens the selected component's
settings; an explicit `section` URL opens them immediately. Closing settings
returns focus to the common Show settings control.

[ControlsPage](src/pages/ControlsPage.tsx) composes the common
[authoring layout](src/authoring/AuthoringPageLayout.tsx): governed TopNav,
SecondaryNav, SideMenuPanelLayout and SidePanelLayout. Selected design settings
supply their appearance, spacing and control sizing. Shared FieldsScope and
ActionsScope supply the specimen controls, not copied page-specific styles.
The text-field editor uses grouped CSS-property preset dropdowns with immediate
validated preview updates; global form settings and other component editors
remain available in the left menu.

The selected design's whole working copy is shared across pages. The Theme
selector applies a page-wide inspection override without saving that override.
Use the secondary navigation's Save control to persist all changed design
settings; Publish remains a separate action. Entered sample text, selections,
viewport dimensions and click-focus inspection are not saved design settings.
Failures retain the working copy and leave the saved server baseline unchanged.

Show focus rings on click is a page-local inspection option. Governed fields
retain their own focus policy; the option does not suppress their rings or
keyboard focus. Multi-select examples use their own preview document, so their
modal sheets block that preview rather than the catalogue's settings panel.

Archive readers and validators remain shared package capabilities, but the
retired Design presets ZIP interface is not mounted in this authoring app.
See the [field guide](../../../packages/design-system/07.components/Fields/README.md)
and [bundle guide](../../../packages/design-system/bundles/README.md) for those
public boundaries.

[Spacing & Surfaces](http://localhost:5189/surfaces) replaces the standalone
Shadows page; /shadows redirects to its lighting section and existing session
lighting keys remain valid. Its left menu exposes spacing/scaling, borders,
radius, divider, shadows and one content card. Card and menu are actual shared
[Surface primitives](../../../packages/design-system/05.primitives/Surface/README.md),
not duplicate preview renderers. The Controls card now consumes that API too.

[Page background](http://localhost:5189/surfaces?section=background) adds Solid,
Subtle gradient and Repeating pattern to the same left menu/editor. Its
[authoring/specimen module](src/inspection/PageBackgroundLab.tsx) consumes the
shared PageBackground renderer: the base stays surface.page, while a palette
role supplies a bounded decorative mix. Gradient angle, strength, pattern style
(dots/grid/diagonal) and tile size preview live; the shared Save persists them
with the rest of the working design. Patterns/gradients follow the selected theme and work in real viewport
inspection/RTL. Reading text remains on paired solid cards. Uploaded images,
asset storage and image ZIPs are not implemented. Saving a recipe does not
automatically repaint other pages or the brochure; those consumers opt into
PageBackground explicitly. See the shared Surface guide above for its public
policy, bounds and illustrative consumer example.

Edits preview locally across pages. The shared Save persists spacing, surfaces,
lighting and other changed families together; it does not save only the active
section.
Surface edits include border/divider colours with visible palette swatches,
container radius and card spacing/tone/elevation. Divider class switches
surface/container/menu appearances. Before/after
spacing saves independently per class and replaces that boundary's ordinary
card/menu gap. Container dividers extend to inner border edges; menu dividers
have an actual shared-menu example. Only surface dividers offer labels.
Divider depth strength adjusts the crisp recessed edge or tighter raised
shadow without changing card lighting. The former thick blurred bevel is gone.
Divider offers separately
editable Subtle/Strong lines and Flat/Inset/Raised depth; Include label and its
text affect the specimen only, not saved global content. Each weight can use a
palette role or darker surface-relative Soft/Deep/Ink shade, with a visible
swatch. Derived shades follow the actual surface/theme and are not necessarily
literal named palette stops. Radius offers an opt-in
nested rule with a paired-card example: outer radius equals inner radius plus
outer padding and border. Adjust card padding, border or the shared spacing
scale to see that relationship follow. The top navigation, sidebar and shared
menu use surface.raised in the active palette/theme. Text uses the selected tone's
paired foreground. Lighting retains direction/softness/opacity, palette-role or
object/receiver blending, and independent darkness. Saves stay per design/tab;
failed storage keeps the previous save. No product source files are rewritten.

Design and inspection expands design/theme/LTR/RTL, box outlines and receiver
material controls. Those choices do not save. Selected colour and typography
settings apply to the page; named ZIPs carry saved surface/spacing/lighting values,
not local drafts. Imported older ZIPs use default surface values. The consolidated
[page](src/pages/SpacingSurfacesPage.tsx), [surface session provider](src/inspection/usePreviewSurfaces.tsx)
and existing [lighting hook](src/inspection/usePreviewShadows.ts) share that flow.
The Side panel destination uses the [shared panel](../../../packages/design-system/06.patterns/SidePanel/README.md)
as its real properties editor: width/side, squeeze, non-modal overlay or modal
overlay, spacing and
tone edit live, then save through the same surfaces subset. The panel is attached:
square corners, no exterior gap or elevation, one joined frame with the workspace
and a single dividing edge. The workspace uses the normal surface.page background
with actual content on the shared Surface card. Older saved panel elevation is
validated and stripped during restoration;
new saves and ZIPs omit it, without changing card/shadow settings. Docking
reuses Layout Foundations' shell tracks and stacking; native overlays handle
inertness/Tab/Escape, document scroll ownership and focus return. On narrow
viewports modal overlays become full width; non-modal overlays use parent fractions
with a bounded readable minimum and leave main/page interactions active.
The existing saved overlay mode retains its modal meaning. Only this section's editor migrates here;
other property editors, popup menus and navigation
families remain later slices. Legacy app-local cards are migrated explicitly as
later slices land; a global provider alone does not restyle them.

The Modal destination at /surfaces?section=modal uses the
[shared Dialog](../../../packages/design-system/07.components/Dialog/README.md).
Its native modal contains live appearance controls with explicit Save/Reset;
reading/wide layout maxima, height/mobile presentation, spacing, paired tone,
elevation, shared dividers and backdrop follow the selected design. Closed
settings are also available in the left sidebar. Note values, optional footer,
long-content/nested examples and open state stay local, including across exact
viewport remounts. ZIP capture contains saved appearance, never drafts/task data.
Focus, background blocking and Escape are component behaviour, not theme choices.

Design and inspection → Viewport reuses [LayoutViewport](src/inspection/LayoutViewport.tsx)
and the extracted [ViewportSettings](src/inspection/ViewportSettings.tsx), also
consumed by Layout Foundations. Presets and bounded pixel inputs use a real
iframe viewport scaled to fit, not a CSS-width substitute. Selected colour,
typography, spacing, surfaces and action scopes are reapplied inside its document;
modal focus/media/scrolling belong to that document. Outer settings stay usable.
Typing and draft values survive inspection switches. Viewport dimensions and
scale are local inspection and never enter saved settings/ZIPs.

Spacing & Surfaces groups shared Foundations above Surfaces. Spacing, border,
radius, divider, shadows, Cursors, Resize bar, Major scrollbar and Minor scrollbar
come first; Page background, Content card and Side panel follow. Existing section
URLs are preserved. The interaction destinations consume the shared
[ResizeBar](../../../packages/design-system/05.primitives/ResizeBar/README.md) and
[ScrollArea](../../../packages/design-system/05.primitives/ScrollArea/README.md),
not page-specific interaction implementations. The bar has pointer/keyboard
operation plus size buttons/numeric input. Line/pill/grip/double, handle length,
corners, track/hover colours and exterior gap spacing step edit live, then save with the design; the local
specimen size does not save. Scrollbars retain native standard styling and palette
thumb/track roles, with optional thickness/corners/inset/hover shaping where native
WebKit selectors are supported. Other browsers retain standard weight/colours;
browser/OS settings can override appearance. Cursors offers12 semantic tasks,
task-compatible native choices and hover specimens using the same saved policy.
Each task can optionally use generated custom art with size, palette fill/border,
border width and solid/outline/two-tone style; an inline image previews that same
shared renderer. Native remains the default/fallback and is used for forced
colours, coarse pointers and the ds-native-cursors preference class. Custom art
does not preserve OS cursor artwork preferences; there are no uploaded/external
cursor assets or hidden/pointer-following replacements.
The [shared API guide](../../../packages/design-system/05.primitives/Surface/README.md)
explains cursor adoption and links to detailed resize/scroll appearance contracts.
The panel editor
adds independent height and optional mobile presentation: non-modal top-push,
modal side sheet or modal full screen. Old omitted values retain legacy rules.
The full-screen presentation always uses viewport height. See the
[panel reuse guide](../../../packages/design-system/06.patterns/SidePanel/README.md).


The focused [Controls test](tests/controls.spec.ts) checks the single labelled
input, typing, navigation, shared shell geometry, panel opening/closing with focus
return, input retention, narrow stacking and actual product/saved colour-role
paint in Default/Dark/Desert, including selected-design isolation. The
[Fields test](tests/fields.spec.ts) checks the compatibility URL. Earlier demo
interaction tests were replaced alongside the removed demo; shared-library
tests remain separate.

## Colour authoring in this preview

Composer and Named colours now sit beside Typography, Layout and Showcase in this
app. Run `npm run design:dev -- --port 5189 --strictPort` and open
[Colour](http://localhost:5189/colour). The separate colour-preview experiment
remains retired; the brochure is a separate product consumer, not the editor.
See [Colour composer](#colour-composer) for Save/Reset and its session boundary.

## Combined showcase

Open [localhost:5189/showcase](http://localhost:5189/showcase). The collapsible
sidebar selects one of19 registered reference directions, Editorial/Campaign
layout, eligible font pairing, colour pairing, primary/optional secondary and
Default/Dark/Desert theme. With catalogue colours selected, a single direction drives all three catalogues; the
story and editable note retain their DOM state as settings change. The default
without a saved palette is Neutral/Campaign/Slate & copper — complete colourway.
A saved composer palette takes precedence as described below. These edits are not
saved to product sources.
Fixed sets hide seed controls and explain that the roles are authored together.
Generated choices still expose the original inputs. Only Neutral has a complete
set in this trial; Default/Dark/Desert each has an authored variant. A compact
accent label and actual primary/secondary story links demonstrate its usage. See
the [source guide](../../../packages/design-catalogue/README.md#complete-colourway-trial).
The focused design:colourway:browser command checks literal painting, retained
state and responsive whole-page scans, not historical font/colour matrices.

[ShowcasePage](src/pages/ShowcasePage.tsx) composes existing authoring selectors
and the public PageLayoutScope/PageSection/PageCard, typography and ColourScope
APIs. [showcase.css](src/pages/showcase.css) owns only inspection chrome, not
page-layout policy or palette calculations. Production consumers instead import
product-compiled selections; this page is an explicit authoring consumer.
[Layout profiles](../../../packages/design-catalogue/layouts/README.md) explain the
38 proposed treatments and why arbitrary mixed spectra are not synthesized yet.

The focused npm run design:showcase:browser command covers six contrasted
directions with both variants, visible geometry differences, retained notes,
settings focus and whole-page narrow/enlarged checks across three themes. Raw
scanner reports retain incomplete results; passing automation is not visual or
assistive-technology acceptance. Other labs and the Kanbien brochure remain
separate consumers.

## Layout workbench

The **Layout specimen** selector retains Columns and height and adds
**Application shell**, directly available at
[localhost:5185/?layout=shell](http://localhost:5185/?layout=shell).
Dashboard (default) and Editorial are product-registered v4 starting points.
Workspace is no longer a current lab choice; legacy saved recipes are retained.
The lab uses its injected default scope; there is no design-system dropdown.
Controls select optional bars, start/end navigation and outer start/end toolbars.
Toolbars use1/24 or1/32 of the full parent and sit beside navigation, not instead
of it. All three panels independently select side, eighth/sixth/quarter/third/half/
two-thirds/three-quarters width and reflow/overlay. Invalid track-budget
choices are disabled. A panel toggle prefers squeeze, but opens an overlay if
only that mode fits; it does not relax the allocation budget. Drag the Panel order rows or use their left/right buttons. Secondary and Third
also offer left/right-of-previous-panel shortcuts, moving into that panel's side
band. Hidden panels keep their order. Overlays sit beside the outer neighbour or
over it. Squeeze panels inserted between overlays advance the sequence and reserve
width from main; overlays may cover main without reducing its allocation. Narrow
layouts stack squeeze panels and count only overlays in overlay offsets. Removing
an outer neighbour resets an orphaned overlap.
The six-track main floor is an allocation guard, not a mobile width. The sidebar shows main's remaining tracks and stacking
threshold. Simulate shell viewport varies the real viewport; otherwise the shell
fills the live canvas. Hide settings exposes the full specimen.

[ShellControls](src/inspection/ShellControls.tsx) owns editing;
[shellEditing](src/inspection/shellEditing.ts) repairs orphaned authoring overlaps
and constructs relative reorders before shared validation;
[ShellSpecimen](src/specimens/ShellSpecimen.tsx) owns the iframe and checked
messages; [ShellFrame](src/pages/ShellFrame.tsx) validates messages, uses the
public renderer and supplies demo content. Notes are retained during layout edits. Non-modal close buttons return focus to the sidebar toggle, or the
visible settings button when tools are hidden, and synchronize the
sidebar. Presets replace layout settings, not article text. Experiments are not
saved to product sources. Shell demo CSS is inspection styling, not a new theme.
See the [shared guide](../../../packages/design-system/06.patterns/ApplicationShell/README.md)
for production ownership and [browser cases](tests/shell-layout.spec.ts) for proof.
Legacy design-switching regression fixtures remain at /__fixtures/layout-legacy,
outside the public navigation. They do not add controls back to either lab view.

### Columns and height

Open [localhost:5185](http://localhost:5185/) after starting npm run design:dev.
Columns and height now share one collapsible sidebar and one specimen—there is
no separate grid/region mode. Older /?layout=regions links open the same lab.
The canvas fills the available viewport beside the sidebar and below the header,
without outside margins/padding. On narrow screens the sidebar overlays the
canvas; Hide settings exposes it. Selected design-container gutters and template
padding remain visible because they are part of the layout being demonstrated.

Choose reading/wide/full page width, centred/start placement and a
composition:1,2,3,4,6,8 or12 equal regions, or main/sidebar. The public24-track grid
keeps its responsive spans. Specimen maximum width240..1920px constrains the grid
inside the same height region. Comparison, nested scopes, overlay, RTL and long/
enlarged content remain available; expand Nested scope specimen inside the canvas
when inspecting nested providers. Changing tools retains the iframe/content.

Height template selects one of seven catalogue recipes covering content-driven,
fixed, minimum, viewport-minimum, parent-fill and bounded sizing. For example,
Hero / half screen starts at50% of the specimen viewport. Height (% of viewport)
changes that proportion10..100. At1000px viewport/16px root,70% gives700px; at240px
the hero's20rem floor gives320px. Its60rem cap bounds the minimum target, not long
content. This is a minimum-height policy, not an instruction to clip text at70%.
Fixed slots and bounded regions scroll; content/minimum regions can grow.

By default the iframe tracks the live canvas dimensions. Simulate viewport size
exposes width240..1920px and height240..1200px controls. Width still fits the canvas;
the readout reports actual rather than requested dimensions. This is a real
same-origin iframe, so svh/dvh are resolved against its viewport, not a div's
height or the outer browser's full height including inspection chrome. Parent-fill
uses an allocated grid track between intrinsic header/footer examples, not guessed
subtractions. Overlay sizing does not implement modal interactions.

[LayoutFoundationsPage](src/pages/LayoutFoundationsPage.tsx) owns shared tool state,
sidebar and measurement readout. [PreviewControls](src/inspection/PreviewControls.tsx)
retains its optional content slot for the height controls without altering legacy
typography consumers. [RegionSizingControls](src/inspection/RegionSizingControls.tsx)
owns template parameters and optional simulation;
[RegionSizingSpecimen](src/specimens/RegionSizingSpecimen.tsx) owns frame geometry
and checked messages. [RegionSizingFrame](src/pages/RegionSizingFrame.tsx) validates
internal v2 messages and combines shared LayoutRegion with
[LayoutSpecimen](src/specimens/LayoutSpecimen.tsx), which measures the actual grid
and positions the overlay. Unknown/malformed layout settings are ignored without
logging payloads; both message origin and source are checked. Neither the app nor
its controls save these experiments into product design configuration. See the
[shared consumption guide](../../../packages/design-system/05.primitives/LayoutRegion/README.md)
for that production boundary.

The focused [layout](tests/layout-behaviour.spec.ts) and
[region](tests/region-sizing.spec.ts) browser checks cover column geometry, viewport
proportions, flush bounds, resizing, retention, nested scopes, message rejection,
keyboard scrolling and enlarged/narrow text. Automated scans supplement this
proof; they are not complete WCAG conformance or screen-reader evaluation. Shared
font/colour values and product selections are unchanged by these lab controls.

## Saving typography to a design

On [/typography](http://localhost:5189/typography), choose **Design system**, a
reference direction and a pairing. The arrows can replace eligible role fonts;
Heading 1 still controls H1–H6. Select **Save design system** in the secondary
navigation to persist the resolved typography and authoring choices together
with the other changed settings. Pairing size/leading/tracking defaults remain part of the registered
pairing; there is no new arbitrary font-size editor or font upload.

For example, cycle Banner and Heading 1, save, then open
[/showcase](http://localhost:5189/showcase). Its banner and all heading levels use
those choices alongside any independently saved colour palette. Changing a layout
or colour direction does not replace the saved typography. Showcase's Font pairing
control makes a local override and clears the role alternatives for that override;
**Reset to saved typography** restores both the saved pairing and role fonts.
Typography source can temporarily return to the direction-led catalogue pairing.
Colours and editable specimen content are retained throughout.

The typography page offers the same Reset and restores saved choices after
navigation/refresh. An explicit direction/pairing query link remains a local
starting override. Other designs have independent records. Unsaved drafts are not
retained. Like colour saving, this uses product/design-scoped sessionStorage—not
permanent product files, cross-app brochure settings or a backend. Save is not
visual approval. Invalid or stale selections fall back visibly; a failed save
leaves the previous baseline intact.

[typography-session.ts](src/typography-session.ts) stores a closed versioned record
of registered direction/pairing IDs and native font IDs/weight/style. It rejects
unknown fields, foreign designs, oversized data and unsupported faces. Its
`typographyDraft` projects workbench state to the allowed fields;
`validateSessionTypography` checks them; `saveSessionTypography` writes only a
valid record; `loadSessionTypography` returns a validated value or a notice.
`typographySessionKey` isolates designs. `resolveTypographyFonts` reconstructs
trusted font metadata and expands the single heading choice across all six levels.
The record never contains arbitrary CSS or assessment payloads.

[font-choices.ts](src/typography/font-choices.ts) supplies the same
`eligibleRoleFonts` lookup to the arrows and restoration validation. Its
`eligibilityRole` maps text roles to banner/heading/reading/interface;
`savedFontRoles` bounds editable stored keys. `typographyExperimentStyles`
projects reconstructed metadata into the existing preview-only role scope.
`RoleFontExperiment`, `EditableRole`, `Experiments` and `SavedFontRole` describe
these local structures, not a new production provider contract.
No assessment, native capability rule or font asset is changed by saving.

The [session unit cases](unit/typography-session.test.ts) exercise validation,
eligibility, heading expansion, storage failures and subset isolation. The
[browser cases](tests/typography-session.spec.ts) exercise saved custom faces with
colours/layout, reset, refresh, design isolation and corrupted-storage fallback.
They are included in `design:catalogue:browser`; the existing browser check also
runs session units. The [ownership standard](../../.agentic/03.product/design/standards/product-owned-designs.v1.md#preview-session-typography-baseline)
owns this authoring boundary. Full font-matrix and human accessibility review are
not implied by these focused checks.

## Colour composer

Open [/colour](http://localhost:5189/colour), choose a design and click a Primary,
Secondary or Accent swatch to edit it. Companions accept an exact six-digit HEX or
suggestions constrained by relationship and optional hue family. Changing a
suggestion setting refreshes candidates; choosing a swatch applies it. Accent
suggestions consider both companions. Applied-colour swatches edit source-relative
role treatments per theme, including link colour. Named colours at
[/colour/named-colours](http://localhost:5189/colour/named-colours) provides search,
filters, 96-card loading batches and HEX copying without changing catalogue data.

For example, set primary to `#224466` and select **Save design system** in the
secondary navigation.
Open [/showcase](http://localhost:5189/showcase): the selected design's saved palette
is applied through the shared ColourScope alongside its typography and layout.
Change Reference direction, Font pairing or Layout variant: those change without
replacing the saved palette or the specimen content. A saved palette is an explicit
choice, not a claim that it automatically matches every new direction.

On Showcase, change Primary colour to `#990033` or select another theme. These
page-local overrides take precedence; **Reset to saved colours** restores the saved
primary and theme. Colour source can temporarily switch back to catalogue recipes.
The composer also provides explicit Save/Reset. Without a saved record, Showcase
keeps its catalogue defaults; the composer starts from its orange/pale-blue/navy
sample, not an exact reconstruction of an authored design.

Saved anchors, all three themes' role treatments and selected design survive
navigation and refresh in the same tab session. Unsaved drafts do not. Records
are keyed by the injected catalogue product ID and selected design ID. This is
sessionStorage, not a backend, product-source write, cross-tab sync or cross-app
save to the Kanbien brochure. Old brochure-session records are not imported.
A browser restoring a session may also restore sessionStorage. Invalid, oversized
or foreign records are ignored with a notice; unavailable storage reports failure
without claiming a successful save.

### Where it is implemented

- [App.tsx](src/App.tsx) lazy-loads ComposerRoute and NamedColoursPage; the latter
  loads the compact named-colour index only on its own route.
- [ComposerRoute.tsx](src/colour/ComposerRoute.tsx) connects the selected design and
  saved baseline to [ColourComposerPage](src/colour/ColourComposerPage.tsx), which
  owns the editable draft. Relationship/specimen/contrast panels live alongside it.
- [usePreviewDesign.ts](src/colour/usePreviewDesign.ts) shares selected-design
  identity between composer and Showcase using the injected registry.
- [colour-session.ts](src/colour-session.ts) validates closed, bounded session
  records and builds a RuntimeColourwayDefinition. Shared
  [composer-runtime.ts](../../../packages/design-system/colour/composer-runtime.ts)
  resolves semantic roles and enforces contrast/theme limits without catalogue data.
- [ShowcasePage.tsx](src/pages/ShowcasePage.tsx) consumes that definition through
  public runtime scopes while keeping font and layout choices independent.
- [ColourViewNavigation.tsx](src/colour/ColourViewNavigation.tsx) keeps the preview
  destinations reachable on both colour pages; the shared header links the labs.

The [ownership standard](../../.agentic/03.product/design/standards/product-owned-designs.v1.md)
and [guard](../../scripts/03.product/design/ownership/check.mjs) keep editing in the
preview and catalogue dependencies out of the brochure. Focused
[session units](unit/colour-session.test.ts) cover validation, isolation and storage
failure; [browser cases](tests/colour-session.spec.ts) cover Save → Showcase,
font/layout changes, local override/reset and route loading. Run
`npm run design:colour:browser` or `npm run design:named-colours:browser` for the
related page checks. These establish behaviour, not aesthetic quality or complete
accessibility conformance. The [retirement record](../../docs/03.product/design/retired-colour-tools/README.md)
preserves the earlier experiments and superseded brochure migration.

## Product ownership

This app is hosted by [design-system-catalogue](../../../products/design-system-catalogue/README.md).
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
The compact notice above the specimen marks role alternatives as applied, not independently approved. Saving them is separate from visual approval.

The specimen uses the selected font's assessed native weight and style. Sizes,
line heights and other layout settings stay at the starting pairing's values;
local letter spacing resets to zero rather than carrying another face's tracking.
Computed labels and Fonts ready update as faces load. The arrow controls do not
download every font in the catalogue; only the active faces are requested.

Cycle back to the starting font to undo one change. Restoring Heading 1 also
restores all six heading levels. Restore starting
pairing clears all experiments. Choosing another Font pairing or Reference
direction also clears them. Switching Typography view retains
them for this visit. Reload/navigation clears unsaved drafts and restores an
explicitly saved session baseline, if present. They are not written to design
tokens or authored recipes. Arrow buttons support normal Tab, Enter
and Space behavior, with focus retained as the font changes.

| File | Responsibility |
| --- | --- |
| [TypographyWorkbenchPage.tsx](src/pages/TypographyWorkbenchPage.tsx) | TypographyWorkbenchPage owns local selection/sidebar state; its private TypographySheet, RoleSample and ListBranch helpers render public package components, computed labels and native nested lists. |
| [typography-workbench.css](src/pages/typography-workbench.css) | Preview-only chrome, sidebar/heading/reading constraints and responsive presentation. |
| [RoleFontMenu.tsx](src/inspection/RoleFontMenu.tsx) | Bounded previous/next cycle using the shared preview eligibility lookup; supplies registered native faces to local specimen state, not the public provider API. |
| [App.tsx](src/App.tsx), [PreviewNavigation.tsx](src/inspection/PreviewNavigation.tsx) | One public typography route, old-address alias and separated regression fixture navigation. |
| [typography-workbench.spec.ts](tests/typography-workbench.spec.ts) | Focused actual-face, nineteen-direction, controls, semantics, geometry, narrow/RTL/enlarged, alias and failed-font recovery proof. |
| [typography-font-menus.spec.ts](tests/typography-font-menus.spec.ts) | Local role isolation, eligibility, restoration, keyboard, loading and contained menu behavior. |

The page imports generated artDirection and typographyCalibrations metadata via
the package's public entry point. An existing typed DesignProvider calibration
ID selects complete generated CSS; browser code does not resolve raw source JSON,
score fonts or fabricate a recipe. The [source guide](../../../packages/design-system/README.md#proposed-typography-calibrations)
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
[package guide](../../../packages/design-system/README.md) describes its watch command.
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
| `../../../products/design-system-catalogue/frontend/index.html` | Product-owned document and mount point. |
| `../../../products/design-system-catalogue/frontend/vite.config.ts` | Product-owned React development/build setup. |
| `playwright.config.ts` | Isolated browser test server on 5178, Chromium, one local worker/two CI workers and ignored output directory. Full traces are opt-in. It refuses to reuse another server silently. |
| `../../../products/design-system-catalogue/frontend/main.tsx` | Product bootstrap imports public app/CSS and supplies its registry. |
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
| `.cache/test-results/` (ignored) | Browser artifacts, screenshots and explicitly requested traces. Keeping disposable output under `.cache` prevents browser runs from changing their own source-verification inputs. |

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

Routine runs do not record full DOM/network traces: recording every action in
the large catalogue can produce substantial memory and disk overhead even when
tests pass. For a targeted diagnosis, pass `--trace=retain-on-failure` to the
existing Playwright command. Assertions, accessibility scans and check membership
are unchanged. On memory-limited machines, run one browser command at a time;
one Playwright worker still launches several Chromium processes. Trace-off is
not a hard memory limit or proof that a broad run is safe.

Current authoring browser cases use `tests/fixtures/design-authoring.ts` to
provide per-test HTTP design records, including fresh tabs and preview frames.
They exercise the shared Save button, revision checks, retained working copies
and the saved server baseline separately. They never save into the developer's
database. Removed per-page Save/reset and preset-ZIP UI are not alternative
paths in this app; archive validation remains covered by the shared bundle
contract tests. Helpers choose visible governed options rather than dispatching
changes on the controls' hidden native mirrors. Embedded interactions also
scroll the host preview into view when its width-fit canvas extends below the
catalogue's visible content area.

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
[collection guide](../../../packages/design-catalogue/01.tokens/schema/font-personality.v1.guide.md)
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
