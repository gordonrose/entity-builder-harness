# Shared surfaces

The current catalogue runs in `apps/design-system-authoring/frontend`. Older
brochure/preview examples below are historical; the Tooltip section describes
the restored authoring app and the current shared surface.

## Tooltip bubble surface

A short explanation needs a readable bubble with an arrow; a long explanation
also needs a bounded scrolling area. [TooltipSurface.tsx](TooltipSurface.tsx)
implements that material using the selected design system's `surfaces.tooltip`
settings. [TooltipSurface.css](TooltipSurface.css) consumes the variables emitted
by the [tooltip contract](../../contracts/src/surfaces-and-spaces/tooltip/policy.ts).
It does not itself open on hover or take focus. The shared
[Tooltip interaction](../../07.components/Tooltip/README.md) composes this
surface with delayed opening, automatic placement and tooltip semantics.

In the catalogue, choose **Spacing & Surfaces → Tooltip**. Changes in its side
panel update the working design through the existing Save/Publish route. Long
content and arrow direction are preview-only controls. **Tooltip scrollbar** is
a third foundation entry beside Major and Minor; all use the existing native
scrollbar renderer and contrast resolver.

Illustrative use inside an existing design provider:

```tsx
import {TooltipSurface} from '@kanbien/design-system';

<TooltipSurface arrowSide="bottom" scrollLabel="Supporting information">
  Save your changes before publishing.
</TooltipSurface>
```

`TooltipSurfaceProps` accepts content and ordinary div attributes, a ref, an
optional physical `arrowSide` (top/right/bottom/left; default bottom), and an
optional `scrollLabel`. Supplying the label makes the content a named,
keyboard-focusable scrolling region; the surface never moves focus itself.
Inline `style` is rejected. The arrow is a sibling of the scrolling content,
so scrolling does not move or clip it.

`defaultTooltipSurfacePolicy` supplies raised background, primary text, helper
typography, control-gap padding, shared radius, no border, floating shadow,
24rem maximum width, 16rem maximum height, spacing-step-2 arrow/inset and the
Tooltip scrollbar. `TooltipSurfacePolicy` describes this complete saved recipe.
`validateTooltipSurfacePolicy` returns a detached, frozen value; it rejects
unknown keys, invalid references and maxima outside the whole-rem bounds in
`tooltipSizeBounds` (width8–48, height4–40), using the existing `surfaces.policy`
error with safe field issues. Omitted settings on old designs remain omitted;
rendering uses the default recipe without saving it automatically.

For example, selecting maximum height8 stores `maxHeight: 8`. The renderer's
`tooltipSurfaceVariables` uses that cap or the smaller viewport allowance.
Short text remains short; longer text scrolls. Colour and readable text resolve
against the actual theme; typography, spacing, border and lighting reuse their
shared owners. `tooltipBorderValues`, `tooltipArrowSides` and
`defaultTooltipArrowSide` expose the editor/renderer choices.
`tooltipSurfaceCapability` describes these same settings for discovery, rather
than maintaining a second validator. The public contracts entry additionally
exports the fixed SVG `tooltipArrowArtwork` used by the renderer.

The current preview is in normal document flow. Width/height caps account for
its viewport; the separate Tooltip interaction supplies anchor collision
avoidance and top-layer placement. Native scrollbars vary with OS preferences.
The focused cases in [surface tests](../../tests/surfaces.test.tsx) and
[bundle tests](../../tests/bundles.test.tsx) cover policy admission, old-document
preservation and published consumer rendering; browser evidence is recorded in
the chat session. This surface alone is not an accessible interactive tooltip.

Different products can use rounded/elevated or square/flat containers without
changing their content or React components. Surface renders the same native
container using validated settings. This slice supplies card and navigation
appearances, not interactive popup menus, hover cards or modals. For a blocking
task use the [shared Dialog](../../07.components/Dialog/README.md), which composes
these foundation settings with native modality and its own saved surface recipe.
Interactive docked/native-modal side panels are supplied separately by the
[SidePanel composition](../../06.patterns/SidePanel/README.md), using these same
surface settings and the existing shell geometry.

## Files and public exports

[Surface.tsx](Surface.tsx) implements Surface, Divider and PageBackground. Surface defaults to a
div; as also accepts article/section/nav. variant selects card/menu. Optional tone picks
a palette pair. SurfaceProps types those public props; SurfaceTone is the closed
tone union. Surface's nested flag marks the outer member of a directly nested
pair using the same policy. DividerProps adds weight (subtle/strong), optional
text label and optional effect (flat/inset/raised). Without a label Divider
renders hr; with one it renders a named horizontal separator with two decorative
line segments. Neither primitive accepts raw CSS through style.
Divider's variant selects surface (default), container or menu, exposing the
classes surface-divider, container-divider and menu-divider respectively.
Only surface accepts a label. DividerVariant and dividerVariants expose those
choices; DividerSpacing types each class's before/after spacing steps.

[surfaces.ts](../../contracts/src/design/surfaces.ts) implements SurfacesPolicy, SurfaceLine,
defaultSurfacesPolicy, validateSurfaces, surfacesVariables and surfacesFieldGuide.
SurfaceDivider extends SurfaceLine: its original width/style/colour describe the
subtle line, optional strong describes the heavier line, and optional effect
selects shared depth. DividerWeight, DividerEffect and dividerEffects expose the
closed choices. Legacy saved lines still validate; omitted strong uses2px solid
text.primary, omitted effect stays flat, and omitted nestedRadius stays off.
DividerLine adds optional colourMode (role/surface-shade) and shade
(soft/deep/ink). DividerShade and dividerShades expose those choices and their
black fractions25/55/80%. SurfaceDivider and its strong line both support them.
surfaceTones and surfaceToneRoles define six paired backgrounds/foregrounds.
Validation detaches/freezes closed records and rejects unknown fields or invalid
bounds with fixed LayoutInputError code surfaces.policy, without rejected values.

[SurfacesScope](../../04.providers/SurfacesScope.tsx) applies those values to
descendants: explicit policy, inherited scope, imported/product settings, then
defaults. Surface/Divider also read settings/defaults without a scope.
[surfaces.css](../../03.foundations/surfaces.css) maps variables to appearance.
The package root re-exports the APIs; implementations never consult a catalogue.

## Worked consumer example

### Shared spacing with explicit overrides

Card, panel and modal padding/gap now accept a spacing-role name or an integer
step0–9. New defaults follow surfaceInset/contentGap, so changing the selected
design's role assignment changes all role-bound consumers. Existing saved
padding:5 or gap:4 stays an explicit override. Per-class divider before/after
spacing and the resize gap accept the same references. Resize hit targets do
not scale; modal exterior gutter remains a bounded numeric step1–9.

Optional SurfacesPolicy.menu uses the exported SurfaceSpacing shape
(`padding`, `gap`). New shared defaults use controlGap/contentGap. An older
policy omitting menu retains the exported defaultSurfaceMenuSpacing steps3/2,
preserving its original compact geometry. The catalogue's Menu surface section
edits this actual recipe, including the left menu; it does not implement popup
menu behaviour. Role choices use the same catalogue SpacingChoice editor as cards,
panels, modals and dividers, with explicit numeric sliders still available.

Illustrative policy change inside an existing LayoutPrimitivesScope:

```tsx
<SurfacesScope policy={{
  ...defaultSurfacesPolicy,
  card: {...defaultSurfacesPolicy.card, padding: 'surfaceInset', gap: 2},
  menu: {padding: 'controlGap', gap: 'contentGap'},
}}>
  <Surface>Padding follows the design; the gap stays step2.</Surface>
</SurfacesScope>
```

With the default scale and surfaceInset assigned step6, that card has2rem
padding and .5rem gaps. Save stores those source references, not rendered pixels;
responsive role assignments work through the existing generated media rules.
The [layout guide](../Box/README.md#spacing-roles-instead-of-repeated-step-choices)
explains the common role/scale contract. Actual accessibility reviewer tasks
remain open in the [review handoff](../../../../.agentic/03.product/design/plans/implementation/accessibility-baseline-v1.md#catalogue-spacing-reviewer-handoff--2026-11-20).

### Brighter or darker colours without changing the palette

A card can follow the design's secondary background but use it two steps darker.
Set `card.colour: 'action.secondary.background'` and `card.toneSteps: -2` inside
the existing surfaces policy. `Surface` reads that recipe unless its caller
supplies an explicit `tone`. The original `card.tone` remains the fallback pair.
No design-specific component or literal HEX is saved.

[surfaces.ts](../../contracts/src/design/surfaces.ts) validates optional offsets as integers−25..25.
Its `surfaceColourVariables(policy, pair, resolvedRoles)` export returns `paint`
and `ink`, `link` and `focus` CSS values. For example, one negative step subtracts0.04 from OKLCH
lightness through [adjustColourTone](../../colour/tones.ts), then clamps and
reduces chroma to fit sRGB. The result depends on the selected theme's role.
Zero preserves the assigned HEX. The background stays requested. Reading text
and links retain their authored colours when they meet4.5:1; otherwise the shared
resolver finds the nearest passing governed tone. Focus uses3:1. This also runs
for default and explicit instance tones, not only edited backgrounds. Buttons
and fields still own their internal states and surfaces; these are not silently
migrated by changing a surrounding Surface.

Surface, SidePanel and Dialog use that helper through their shared scopes;
`surfacesVariables(policy, resolvedRoles)` emits border/divider/decoration/scroll
and resize paint. Without resolved roles, nonzero offsets retain source-role CSS
fallbacks. ColourScope must surround the actual consumer to resolve adjustments.
PageBackground can use `baseColour`/`baseSteps`; non-solid decoration separately
uses `colour`/`colourSteps`, before its existing strength mix. Card, panel and
modal use optional `colour`/`toneSteps`. Lines use `colourSteps`; cursor fill and
border use `fillSteps`/`borderSteps`; resize hover/track use `hoverColourSteps`/
`trackSteps`; scroll thumb/track/hover use `thumbSteps`/`trackSteps`/`hoverSteps`.
The lighting policy separately supports `colourSteps` in selected-role mode.
ShadowScope carries that recipe; shared surface casters re-resolve its offset
against their nearest colour scope, including nested theme scopes.

The catalogue's PaletteTonePicker (retired app example)
and adapters (retired app example)
edit those shared recipes. They show one preview row per current HEX and retain
semantic aliases, so choosing equal colours does not lose theme-following intent.
Darken/Original/Lighten change a local draft. Save stores relationships; Reset
restores the saved design. Existing session and ZIP paths carry the same policy,
not the popup state or resolved paint. Old policies omit all additions and remain
valid. Invalid steps reject with `surfaces.policy` (lighting: `shadows.policy`).
See the [owning standard](../../../../.agentic/03.product/design/standards/surfaces.v1.md)
for the complete contract and accessibility limits. This paragraph is a focused
colour-offset extension, not a new walkthrough of unrelated exports.

### Inspecting the same contrast relationships as the renderer

The package root re-exports three functions implemented in
[surfaces.ts](../../contracts/src/design/surfaces.ts). The caller supplies the current, complete role
map from its colour scope, not a catalogue or saved report:

- `resolveSurfaceColours(recipe, pair, roles)` keeps the requested `paint` tone
  and returns independent `ink`, `link` and `focus` contrast reports. The pair is
  a two-item background/foreground role tuple, such as `surfaceToneRoles.raised`.
- `resolveResizeColours(recipe, roles, receiving?)` returns `track` (null when
  transparent), `line`, `hover` and `focus`. Its track stays fixed; each handle
  report requires3:1. A transparent track uses the supplied opaque receiving
  colours, defaulting to `surface.page`. Shared nested Surfaces pass their actual
  paint through React context; arbitrary external CSS is not sampled or certified.
- `resolveCursorColours(recipe, roles)` returns the requested `fill` and a
  `border` report at3:1 against that fill for filled art with a positive stroke.
  Outline-only or borderless art returns null for that internal relationship.
  The fixed black/white silhouette halo and native fallbacks remain in either
  case; a moving cursor has no single known background.

Reports use the existing [contrast resolver](../../colour/README.md#component-contrast-resolution),
including requested/effective tones, unrounded ratio, explicit failure and safe
darker/lighter neighbours. The editor and runtime call these same functions.
Never write a derived report over the saved recipe; theme changes recompute it.
Invalid surface recipes use `surfaces.policy`; invalid colour math inputs use
the existing `colour.invalid`. Unknown or decorated receivers require review.

For a concrete example outside the module:

```ts
import {resolveSurfaceColours, surfaceToneRoles} from '@kanbien/design-system';
import {resolveComposerPreview} from '@kanbien/design-system/colour';

const roles = resolveComposerPreview('#EB7E00', '#D4EAFF', '#002E51', 'light').roles;
const report = resolveSurfaceColours({colour:'text.primary'}, surfaceToneRoles.raised, roles);
// Projection of the returned report:
// paint #111111; ink requested #111111 → effective #858585 (5.1173:1)
// focus requested #1F2937 → effective #5E697A (3.3968:1)
```

Here the intentionally dark background uses the text role as its source. The
foreground must therefore move, while the saved background role remains intact.
This illustrative composer result is not a rewrite of Design one's preset.
Decorative borders/dividers/shadows/page tint/backdrops are not forced to3:1;
they must not be the only essential boundary or focus cue. Solid PageBackground
protects its own ink; patterns/gradients carry a review marker and reading content
belongs on a solid Surface. This does not certify alpha composition, images,
arbitrary consumer styles, native OS artwork or complete WCAG conformance.

Illustrative code inside the product's existing DesignProvider and ColourScope:

```tsx
import {LayoutPrimitivesScope, ShadowScope, SurfacesScope, Surface, Divider,
  defaultSurfacesPolicy} from '@kanbien/design-system';

<LayoutPrimitivesScope>
  <ShadowScope>
    <SurfacesScope policy={{...defaultSurfacesPolicy, radius:1}}>
      <Surface as="article" aria-labelledby="idea-title">
        <h2 id="idea-title">Room for an idea</h2>
        <Divider />
        <p>The content decides the height.</p>
      </Surface>
    </SurfacesScope>
  </ShadowScope>
</LayoutPrimitivesScope>;
```

At a16px root radius1 means16px. Default card padding follows surfaceInset (step5), referencing the existing
spacing scale:1.5rem/24px. A spacing unit of.375 instead of.25rem gives2.25rem/36px
without changing the card recipe. Outside a spacing scope, code-owned defaults
provide fallback values. The content gap owns direct paragraph/heading rhythm;
their margins are reset rather than counted twice. Borders accept0–4px,
dividers1–4px, radius0–2rem and spacing steps0–9.

For aligned nested corners, enable nestedRadius and mark the outer container:

```tsx
<SurfacesScope policy={{...defaultSurfacesPolicy, radius:1, nestedRadius:true}}>
  <Surface nested tone="section">
    <Surface tone="raised">
      <p>Inner card</p>
      <Divider weight="strong" label="Next steps" effect="inset" />
    </Surface>
  </Surface>
</SurfacesScope>
```

With a16px root, default24px card padding and1px border, the inner radius is16px
and the outer radius is41px (16 +24 +1). CSS derives the outer value from the
active spacing scale, so scaling/padding/border changes follow without measuring
the viewport or hardcoding pixels. Menu outer containers use their own step3
padding. The0–2rem bound applies to the inner radius; the derived outer radius
may exceed it. A zero inner radius still allows a rounded outer gap. Turning
the rule off restores uniform corners. Mark only the outer member of a directly
nested, equally padded pair; this is not automatic arbitrary-depth tree analysis
and it does not account for additional child margins, wrappers or independently
overridden child radii. Normal CSS corner overlap constraints still apply.

Divider defaults to subtle. Each weight has its own width/style/palette role;
effect defaults to the policy and can be overridden per instance. Raised uses
the existing contact shadow caster/tint with divider-sized offsets and blur;
inset uses crisp dark/highlight edges without a thick trench or blurred inset
card shadow. Both use ShadowScope lighting direction/softness/strength and tint.
Optional divider.depth (0–2, default1) scales their strength independently.
The label inherits foreground text, wraps
naturally and names the separator once for assistive technology. Labels are
instance content, not saved global copy. Empty/whitespace labels render hr;
labels over256 characters or unsupported weights/effects fail with surfaces.policy.
Forced-colour mode removes lighting and keeps a system-colour separator.

Surface-shade uses OKLab colour mixing against the nearest shared Surface's
actual paint, preserving hue rather than switching to an unrelated role.
For example deep retains45% surface colour and adds55% black. It is a derived
shade, not a guarantee of an existing named palette stop. Outside Surface it
uses the declared shadow receiver, then surface.page. The mode follows theme
and tone changes; labels keep foreground text and do not darken. On very dark
surfaces darker lines may be barely visible: use a contrast-appropriate palette
role when a separator conveys essential grouping. Raw external backgrounds
must declare their receiving material; no DOM pixel sampling is performed.

### Divider spacing and reach

Optional divider.spacing defines a closed surface/container/menu map, each with
before and after steps0–9. Defaults are6/6 (32/32px),4/4 (16/16px) and2/2 (8/8px)
at the default spacing scale and16px root. Old settings use those defaults.
The active spacing scale/scaling still owns conversion to lengths.

Inside a shared Surface content stack these are actual distances to neighbouring
items: the renderer cancels that boundary's ordinary stack gap, rather than
double-counting it. First/last separators keep their spacing inside the padding;
adjacent separators count the stack gap only once. Outside shared stacks the
settings are normal block margins in the containing layout.

Surface dividers align with padded content and may include labels. A container
divider, placed directly inside Surface, extends through its inline padding to
the inner border edges using logical margins. It does not cross the border or
escape unrelated wrappers/Grid cells. Menu dividers retain the menu's inline
inset and use their own compact spacing; they do not implement popup behaviour.

```tsx
<Surface as="section">
  <h2>Project details</h2>
  <Divider variant="container" />
  <p>Body content</p>
</Surface>
```

Here the content stays padded, while the separator reaches both inner edges.
For menu appearances use Surface variant="menu" and Divider variant="menu".

page/section/raised tones pair with primary text; primary/secondary/accent pair
with their corresponding foregrounds. Product colour choices still need contrast
acceptance. Lighting uses the existing ShadowScope/shadowClass engine. The caster
binds its actual paint; its inner content wrapper supplies that paint as the
receiver for descendants. No second spacing or shadow engine is introduced.

For navigation use Surface as="nav" variant="menu" with an aria-label and native
anchors with className="ds-menu-link" and appropriate aria-current. It is document
navigation, not an ARIA menu widget. Layout grows naturally and follows logical
spacing; authoring never installs click handlers on application containers.

## Page backgrounds

A repeating pattern or soft gradient can give a page atmosphere without changing
its reading surfaces. PageBackground is a native div that opts into the selected
design's optional surfaces.pageBackground recipe. PageBackgroundProps accepts
native div attributes, children and className, but not arbitrary style. It does
not supply application landmarks, a fixed height, padding or content layout;
the consuming page owns those. Put reading content on a solid paired Surface.

PageBackgroundPolicy is the closed recipe type in [surfaces.ts](../../contracts/src/design/surfaces.ts).
pageBackgroundKinds lists solid/gradient/pattern. pageBackgroundDefaults supplies
frozen starting recipes for the editor; backgroundPatterns lists dots/grid/
diagonal. These are public root re-exports, not a catalogue-specific renderer.

Illustrative code within the product's existing colour and design providers:

```tsx
import {SurfacesScope, PageBackground, Surface,
  defaultSurfacesPolicy} from '@kanbien/design-system';

<SurfacesScope policy={{...defaultSurfacesPolicy,
  pageBackground:{kind:'gradient', colour:'accent.background', strength:16, angle:135}}}>
  <PageBackground className="application-page">
    <Surface tone="raised"><p>A clear place for the words.</p></Surface>
  </PageBackground>
</SurfacesScope>;
```

validateSurfaces checks/detaches the recipe. surfacesVariables emits a135-degree
gradient from16% accent.background mixed with84% surface.page to surface.page.
The underlying background remains surface.page; the content has opacity1 and
its raised/text.primary pair. Strength is0–30%; gradient angle is an integer
0–360 degrees. Patterns use a palette role and strength plus integer tile size
16–128CSSpx. Solid accepts only kind. Unknown fields, raw HEX/URLs, missing
required fields and invalid/non-finite values reject with surfaces.policy.
Omission and explicit solid render without decoration. Roles follow the active
theme; physical angles/patterns do not automatically mirror in RTL. Forced colours
remove decoration. There is no animation or separate event-capturing overlay.

Save/Reset/session/ZIP carry the recipe through the existing surfaces setting.
Importing/saving does not repaint other pages automatically: a consumer must use
PageBackground. Contrast must be assessed for any content placed directly on
decoration; the base colour alone does not prove it. Uploaded images, external
assets and portable image ZIPs are **not yet implemented**; this slice uses static
CSS patterns. Their future asset boundary is recorded in the existing phased plan.

## Cursor foundations

Optional surfaces.cursors gives each task a native pointer shape. CursorRole
names the12 tasks in cursorChoices; CursorPolicy is their complete typed map.
cursorChoices lists allowed task-compatible CSS keywords, and defaultCursors
is the frozen starting map. These are implemented in [surfaces.ts](../../contracts/src/design/surfaces.ts)
and made available from the public package root, not a catalogue renderer.
The UI shows one task/appearance pair at a time; all choices share the same
validated surfaces Save/Reset/session/ZIP path.

Illustrative provider configuration:

```tsx
<SurfacesScope policy={{...defaultSurfacesPolicy,
  cursors:{...defaultCursors, pointer:'default', 'resize-inline':'ew-resize'}}}>
  <Button>Action with the selected native cursor</Button>
  <input className="ds-cursor--text" aria-label="Note" />
</SurfacesScope>
```

surfacesVariables emits --ds-cursor-pointer:default and
--ds-cursor-resize-inline:ew-resize. Shared actions (including disabled/processing
states), menu links and resize bars consume their variables. The stylesheet also
provides ds-cursor--ROLE utilities for explicit adoption by other components.
A custom drag component can use grab/grabbing utilities, but they never implement
dragging or change accessible/application state. Native cursor art, colour and
size remain with the browser/OS. Unknown/missing keys, images in the native map,
none and keywords
outside each task's allowed choices reject with surfaces.policy. Omission
preserves existing native defaults. Do not convey busy/unavailable state only
through the cursor; keyboard/touch users still need normal semantics and text.

For a designed pointer, optional surfaces.cursorAppearance supplies a partial
map of the same roles. CursorAppearance types one recipe, CursorAppearances
types the map, cursorStyles lists solid/outline/two-tone, and
defaultCursorAppearance supplies32px, text.primary fill, surface.raised border
and1px border width. These are implemented in surfaces.ts and re-exported by
the package root. Omission means native, not an invisible cursor.

Illustrative configuration inside an existing ColourScope:

```tsx
<SurfacesScope policy={{...defaultSurfacesPolicy,
  cursorAppearance:{pointer:{...defaultCursorAppearance,
    size:48, fill:'accent.background', borderWidth:2, style:'two-tone'}}}}>
  <Button>The designed pointer appears here</Button>
</SurfacesScope>
```

The validator checks integer size24–64px, palette-role fill/border, finite
borderWidth0–4px and a listed style; outline requires positive border width.
Shared [cursor-art.ts](../../contracts/src/design/cursor-art.ts) supplies static task silhouettes,
scaled hotspots and a black/white contrast halo. Two-tone splits fill/border
colours diagonally. Filled inner strokes use `resolveCursorColours` above before
art generation; the requested fill/border roles and steps remain unchanged.
No input supplies markup, paths, scripts, fonts or URLs.
surfacesVariables(policy, resolvedRoles) returns a generated SVG data URL and
native keyword fallback per configured role. Its optional second argument is
the already resolved role-to-HEX palette. Missing or unsafe six-digit paints
retain the native keyword. The internal useSurfaceVariables hook samples the
nearest ColourContext in scopes and primitives, so nested themes regenerate
art rather than inheriting an outer theme's bytes.

cursorArtwork(role, recipe, resolvedRoles), implemented in surfaces.ts with the
same renderer, validates the recipe and returns a frozen CursorArtwork with
url, size and a two-number hotspot, or null without safe paints. The catalogue
uses this helper for the inline preview. It is not a second renderer or an asset
upload API. For example48px pointer art uses hotspot19/9 (rounded from the
code-owned geometry with its halo padding). Only recipes enter Save/session/ZIP; generated data
URLs are reconstructed, not archived. Surface session records are bounded to
8192 characters to support all12 custom roles together.

32px is the suggested size; browser/OS support for larger art varies. Native
remains the default and mandatory fallback. Forced-colour and coarse-pointer
media use native keywords. Consumers can honour a user preference by adding
className="ds-native-cursors" to a containing element; descendant shared scopes
and primitives also reset to their native choices. The editor can switch each
role back to native or reset all roles. Custom busy artwork is static. Custom
art does not preserve OS pointer artwork/size preferences, and cursor visibility,
actual hotspot feel and assistive-technology usability still require review;
the contrast halo is not a certificate for every background. No hidden pointer,
pointer-following DOM overlay, animation or external asset is introduced.

Browser constraints: [MDN cursor image support](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/cursor#usage_notes).

See the [resize guide](../ResizeBar/README.md) and
[scroll-area guide](../ScrollArea/README.md) for their independent appearance
settings and browser-support limits.

## Authoring and proof

The preview (retired app example) has local drafts
and explicit tab-session Save/Reset. Optional surfaces travel through named ZIP
settings; older presets retain defaults. Controls demonstrates a migrated shared
card. Legacy page-local cards require explicit migration, not global HTML/CSS
overrides. Buttons and fields retain their own appearance policies.

[Unit](../../tests/surfaces.test.tsx), [types](../../tests/surfaces-types.test.tsx),
[bundle](../../tests/bundles.test.tsx) and browser (retired app example)
tests cover the connected boundary. Follow [surface governance](../../../../.agentic/03.product/design/standards/surfaces.v1.md)
and the [phased plan](../../../../.agentic/03.product/design/plans/implementation/catalogue-foundations-and-controls.md).
Remaining surface families/overlays and manual accessibility acceptance are
separate milestones; passing automated checks is not an AA certificate.
