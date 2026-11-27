<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.standard.surfaces-v1
version: 27
status: active
created_on: "2026-11-18"
updated_on: "2026-11-27"
layer: 03.product
domain: design-surfaces
disciplines: [frontend, architecture]
kind: standard
purpose: Govern shared surface appearance, spacing and lighting reuse, and catalogue authoring boundaries.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.workflow.implementation
  path: .agentic/03.product/design/workflows/implement-design-system.md
-->
# Spacing and surfaces v1

## Navigation surface

Native page scrollbar allocation follows the owning shell's scrollBoundary
setting in application-shell.v1.md. Navigation reports actual animated bounds
and attachment, not a requested full-width label. Inset/floating navigation
does not shorten the scrollbar. Attached full-width navigation can exclude its
top/bottom band. Content reservation remains an independent existing selection.

NavigationSurface is the top/bottom bar surface, not its menu content. The
optional surfaces.navigation document family contains independent primary and
bottom policies. Contracts own defaults and all admitted settings; components
consume those settings or the existing colour, width, border, radius, shadow
and spacing foundations. No local presentation defaults in renderer CSS.
Initial appearance is complete. After-scroll appearance is a partial override;
omitted fields follow initial appearance. Transparency is an integer percentage
of background paint only, never opacity on contents. Unknown backgrounds require
contrast review rather than an opaque-background guarantee.

Each appearance may additionally select widthReference container or viewport.
Omission retains container-relative width and stays omitted during validation;
older publication meaning and existing trigger choices are not rewritten.
Exterior horizontal spacing and reading/wide maximum widths constrain that
reference. Viewport reference plus full available width and zero exterior
spacing permits an edge-to-edge attached bar. Shared layout measures width caps
and resolves both states to dimensions before animation, rather than transitioning
from a capped width to an un-animatable none value. Physical geometry must not
reverse app-owned content direction in RTL.

Selecting scroll-then-attach in the authoring editor uses the shared policy
operation to choose sticky placement and the viewport-edge trigger. The existing
second stored appearance is labelled Edge for that trigger. One edge calculation
selects both attachment and appearance; no independent timer or distance is
needed. Scrolling back restores Initial. A stable flow anchor and captured
initial height define the trigger; the animated surface does not measure itself
into and out of attachment. Preceding content changes update anchor position.
Placement switches at the edge while a separate owned surface node animates
width/offset and existing paint/padding settings. Initial/current reservation
continues to follow the chosen policy, not an implicit component rule.

The authoring viewport includes optional introductory content above an inset
navigation allocation. That toggle and viewport dimensions are inspection-only
controls in the side panel, never published design settings. The read-only
entity-smoke example uses the same component with preceding app content.

Shared bar-layout owns flow/sticky/pinned placement and measured none/initial/
current space reservation. Flow requires current; sticky requires initial or
current. Original geometry drives spacing-distance, bar-passed and viewport-edge
triggers independently of subsequent visible resizing. Top bars compare the
original top edge; bottom bars compare the original bottom edge. Layout declares
its scrolling area through ScrollLayoutScope, with owner-document viewport and
reduced-motion measurements. No discovered ancestor mutation or global polling.
The optional shared motion settings own duration values. Existing unrelated
animation implementations are not automatically migrated by adding this field.

Spacing & Surfaces hosts the editor in its properties panel and the example in
an independent viewport. Existing whole-document Save/Publish and published
consumption carry the settings without another persistence path. Existing
documents may omit navigation/motion and retain explicit version-one defaults;
opening the editor does not rewrite published rows. Entity-smoke remains a
read-only consumer and identifies absent saved navigation settings honestly.
Menu content, destinations, interaction, a Navigation authoring page and moving
existing menu logic remain outside this surface implementation.

The existing side-panel settings have the first discoverable contract under
[capability authoring v1](capability-authoring.v1.md). That additive pilot reuses
this policy/renderer and existing admission; it does not change saved schemas,
catalogue draft/Save behaviour or contrast acceptance.

Surface padding/gaps additionally admit the five semantic spacing roles defined in
[layout foundations](layout-foundations.v1.md#semantic-spacing-roles-2026-11-20-extension).
Card, panel and modal padding/gap, per-class divider before/after spacing and
resize gap accept role references or numeric overrides. Optional menu spacing
uses the same SurfaceSpacing pair; omitted old menu recipes retain steps3/2.
New shared card/panel/modal defaults follow surfaceInset/contentGap; new menu
defaults follow controlGap/contentGap. Persisted numeric recipes retain their
meaning and precedence. New default menu item spacing is intentionally roomier;
no product preset file is rewritten. Modal exterior gutters stay integer1–9 and
existing viewport safety caps remain, as do fixed resize hit targets.
The catalogue reuses SpacingChoice for source or explicit-step selection. Never
replace a saved numeric override when the global role changes. Active catalogue
chrome/content layouts consume roles; PageLayout treatments, region/shell
geometry, sizing demos and retired diagnostic fixtures retain intentional
explicit dimensions rather than being repainted through a blanket override.

## Approved colour editor and offsets

Follow [catalogue colour selection](colour-foundations.v1.md#catalogue-colour-selection)
for every colour editor on this page and for new catalogue elements. The
modal-backdrop pilot is approved; do not retain parallel role-button lists here.
Existing action/field editors elsewhere remain outside this rollout.

Optional integer−25..25 offsets use the shared adjustment function. SurfaceLine
(including each divider weight), page decoration and ShadowPolicy use
colourSteps. Cursor recipes use fillSteps/borderSteps. Resize uses colourSteps,
hoverColourSteps and trackSteps. Scrollbars use thumbSteps/trackSteps and their
appearance uses hoverSteps. Card/panel/modal may override their paired background
with colour plus toneSteps; omission retains the legacy tone. An explicit Surface
tone prop remains an instance override. PageBackground additionally admits
baseColour/baseSteps; kind changes retain the base, not unrelated decoration.
Solid backgrounds do not admit decoration colourSteps. Existing defaults and
old session/ZIP policies stay valid and are not rewritten just by opening a page.
Explicit undefined, nonfinite/fractional/out-of-range steps and unknown roles
reject safely through the existing policy error. No new diagnostic predicate.

Actual shared consumers resolve against their colour scope before decoration
strength/backdrop opacity. Colour-aware variable emission requires resolved roles
for nonzero offsets; without that context it retains the source-role fallback.
Solid paired surfaces protect text/links and contextual focus through the shared
nearest-tone relationship resolver; backgrounds retain their requested paint.
Resize handles and filled cursor strokes now also use declared relationships;
see the canonical component-contrast section in colour-foundations.v1.md.
Decorative colours and text over patterns still need review, not a false opaque
contrast pass. Scrollbar thumb/hover relationships follow the enforced rule below.
The receiving-surface inspection picker is local and never saved.

Shared surface appearance belongs to design-system, not preview CSS or a design
ID branch. A closed surfaces policy owns radius, decorative borders/dividers and
content-card spacing, palette tone and elevation. Reuse LayoutPrimitivesPolicy
for spacing scale/scaling and ShadowPolicy for lighting; do not copy them into
another shape or renderer. Validators bound dimensions, steps, roles and presets
and reject unknown fields with fixed safe errors.

Surface is a noninteractive native container. Card/menu variants describe
appearance, not popup/menu keyboard or dismissal semantics. Unlabelled Divider
uses hr; a labelled Divider is a named horizontal separator with decorative
segments and a wrapping text label, not a heading or interactive widget.
Tones pair existing background/foreground roles. Logical spacing and natural
height/reflow are invariant. Authoring controls sit outside application
primitives. Grid overlays are decorative. Follow accessibility.v1.md;
configuration validity is not an AA certificate.

MenuSurface/MenuHeader/MenuSection add shared navigation structure above the
decorative menu Surface; they do not add popup or application routing behaviour.
The selected surfaces.menu policy retains padding/gap and optionally adds
header {visible, sticky, typography} and sections {visible, sticky, typography,
collapsible}. Typography selects existing heading roles, not new font values;
defaults are heading-3 for the menu and heading-4 for sections. Menu headers are
shown/pinned by default; section headers are shown, unpinned and not collapsible
by default. Older spacing-only menu policies remain valid without being rewritten.
The optional menu border flag defaults to off, including for older documents
that omit it. When enabled, menu surfaces and side menu panels use the shared
surface border width, style and colour, not a separate border recipe. A side
menu's border belongs to its panel, not the surrounding page or a second inner
menu skin.

A pinned menu header is outside the bounded scrolling body. An unpinned title
scrolls with its items; pinned section headings are constrained to their own
sections. Native details/summary owns optional section disclosure and its keyboard
behaviour. Hidden section headers always expose every item, regardless of stored
disclosure preference. A hidden menu title retains accessible naming and does
not remove a side menu overlay's Close action. App-owned labels, destinations and
expanded state do not enter the saved design policy. Side menu panels consume
these menu rules rather than storing a second set. Editor placement follows
[the authoring UI rule](capability-authoring.v1.md#catalogue-navigation-and-settings-placement).

Divider has surface/container/menu variants and independently editable
before/after spacing steps per variant. In shared stacks those distances replace
the ordinary stack gap at the separator, not double-count it. Container extends
through only its direct owning Surface padding to inner border edges; surface
and menu remain inset. Only surface supports a label. Variants remain instances,
not a saved global choice. Preserve logical RTL geometry and natural reflow.

Divider has independently editable subtle/strong line recipes and flat/inset/
raised depth. Reuse existing shadow material/tint and lighting parameters with
divider-sized geometry; inset is a crisp recessed edge/highlight, not a blurred
card trench. Optional bounded divider depth scales strength. Labels and weight are
instance content, not global saved copy. Keep text in the paired foreground,
not the decorative line colour; preserve separators in forced colours.
Each weight may choose a palette role or a derived hue-preserving darker shade
of its actual shared surface. Save the relationship, not a resolved hex. Label
ink remains independent. Dark-on-dark decorative shades do not establish
essential grouping contrast; retain an explicit palette-role alternative.

Optional nestedRadius opts into outer = inner + padding + border thickness.
The configured radius is the inner/standard radius; Surface's nested flag marks
the outer member of a directly nested, same-policy pair. Derive its radius with
the actual spacing variables and its own border, never a viewport heuristic.
Do not count sibling gap as corner inset or silently analyse arbitrary trees.
Unmarked surfaces retain their ordinary radius. Old saved shapes omit these
additions and retain flat/uniform behaviour; validation remains closed.

Preview explicitly saves validated surfaces per product/design/preset in the tab
session, preserving the baseline on failure. Drafts affect only the editor.
Spacing, surfaces and lighting remain independently saved subsets. Retain existing
shadow keys. Imported settings may add optional surfaces; older ZIPs keep defaults.
Capture saved baselines, not draft metadata. Save never rewrites product sources
or synchronizes apps. Migrate legacy app-local cards explicitly, not by globally
overriding arbitrary HTML. Runtime consumers use the same public API.

Page navigation covers spacing, page backgrounds, border, radius, divider,
shadows, content card, side panel, resize bar and major/minor scroll areas.
Group shared foundations, cursors, resize and scroll settings before the page,
card and side-panel surfaces; preserve existing section URLs and native links.
The old shadow URL remains a bookmark redirect to the consolidated editor;
do not add a parallel lighting engine. Popup menus remain a later core-action
slice; navigation and toolbars have a separate authoring page after those
dependencies. General modal appearance follows the Dialog contract below.

## Modal surface

Optional modal is a closed appearance recipe, omitted by legacy policies.
Width chooses reading or wide using existing container maxima; height chooses
content (capped by owning viewport) or viewport. Mobile chooses inset or
fullscreen at the existing xs breakpoint; fullscreen fills that viewport and
has square corners independently of the desktop height. Padding/gap are integer
spacing steps0–9, gutter1–9. Tone uses existing paired roles, shadow an existing
class; border/radius and optional visible container dividers reuse shared owners.
Effective padding caps at8dvw, gap at4dvw and exterior gutter at min(5dvw,5dvh)
so large spacing steps leave useful narrow-screen room. Record requested and
rendered values separately; these responsive caps are not another saved scale.
Backdrop opacity is finite0–80%; optional backdropColour is a palette role,
omission neutral black. Only the backdrop is translucent, never dialog content.
Use per-instance code-owned CSS with safe resolved six-digit HEX and bounded
opacity, not assumed pseudo-element inheritance or arbitrary input CSS. Provide
an optional nonce for the consumer's CSP, without managing their CSP policy.

Dialog is controlled native dialog/showModal, not a role plus raw z-index.
Require nonempty title up to120 characters and onOpenChange/open; optional short
description up to500 characters is separate from complex body content. The app
owns content, footer, values and open state. Share owning-document scroll lock,
focus lifecycle and native cancel/close handling with SidePanel. Initially focus
the title or an explicitly supplied descendant. Preserve native background
inertness, close/Escape and connected-trigger focus restoration; nested dialogs
must not close ancestors or release their scroll lock. Backdrop clicks do not
silently dismiss drafts. No positive tabindex, custom focus trap, default motion
or configurable removal of accessibility semantics. Header/close/footer remain
reachable with native body/outer overflow and text growth. Use logical spacing
and existing palette/typography in all three themes and RTL. Saved recipes use
existing surface/session/ZIP paths, not application state or resolved paint.

The catalogue's Modal surface is a real shared Dialog; edit its appearance from
inside the modal so the background stays properly blocked. Exact viewport mode
uses its owning iframe document, not the outer catalogue. Keep raw automated
findings and manual/AT/browser review limits; this contract is not certification.
Reference review2026-11-19: [WAI modal dialog](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/),
[HTML dialog](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog)
and [backdrop](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::backdrop).

## Page-background decoration

Optional pageBackground is a closed solid/gradient/pattern union. Solid has
kind plus the optional base binding above. Gradient has a palette colour role, strength0–30% and integer
physical angle0–360deg. Pattern has dots/grid/diagonal, a role, strength0–30%
and integer tile size16–128CSSpx. All finite values; no arbitrary CSS, HEX,
image URL or executable assets. Omission retains the existing solid fallback.
Store relationships and follow the selected theme's roles, not resolved paints.
The public PageBackground native div consumes emitted variables, retaining
surface.page underneath decoration and disabling it in forced colours. No
opacity on the content subtree, positioning layer, animation or pointer capture.
Physical angles and decorative motifs do not automatically mirror in RTL.
Reading content remains on paired solid Surfaces; base colour contrast alone
does not certify text painted directly over a pattern/gradient. The catalogue
demonstrates this distinction with actual shared cards/menu/layout, selected
typography, three themes and real viewport inspection. Draft/save/session/ZIP
use the existing surfaces path. Saved settings do not automatically repaint
all catalogue or brochure pages; consumers explicitly opt into PageBackground.
Built-in CSS patterns are examples, not uploaded assets. Upload/storage/asset
ZIP portability requires a separately governed bounded asset contract later.

## Resize and scroll primitives

ResizeBar is a controlled, named, focusable separator. The app owns a bounded
percentage size and applies it to the target container; the primitive owns
pointer capture, logical-direction deltas, arrows, Home/End and Escape rollback.
The target ID, name and current/min/max values must be exposed. Keep a 24px
interaction strip independent of the visible line. Every composition must also
provide a non-drag pointer alternative, such as increase/decrease buttons or a
numeric input. Runtime sizes/content do not automatically save into design
appearance. Do not add a second shell engine or a browser-wide drag handler.

Major/minor scrollbars are two reusable native treatments, not custom simulated
thumbs. Optional surfaces settings own each treatment's auto/thin size and
palette thumb/track roles. Never hide a scrollbar or disable wheel, touch,
keyboard or OS accessibility behaviour. ScrollArea is a labelled native scroll
region; consumers supply an actual bounded allocation. Apply major treatment to
panel body and minor treatment to catalogue settings; native platform policies
may override visible thickness/visibility. Forced colours restore native auto.

## Cursor and appearance additions

Optional cursors is a complete closed map of the12 exported cursorChoices roles.
Each role admits only its listed task-appropriate native CSS keywords as its
native choice/fallback; never accept URLs, none, uploaded images or arbitrary CSS.
Native OS pointer art/size/colour and device overrides remain authoritative by
default. Scope emits --ds-cursor-*; shared actions/links/
resize bars consume corresponding variables and ds-cursor--ROLE utilities support
explicit adoption elsewhere. Cursor choice never implements application state,
dragging, focus or accessible semantics. Do not convey busy/disabled state only
through a pointer. Omission preserves previous native cursor meanings.

Optional cursorAppearance is a closed partial map of the same12 roles. Each
entry requires integer size24–64px, fill/border palette roles, finite borderWidth
0–4px and solid/outline/two-tone style (outline requires positive borderWidth).
Default remains native; opting into one role must not customize the others.
Shared code-owned static SVG silhouettes preserve task identity and accurate
hotspots; encode only validated dimensions and resolved six-digit palette HEX.
Do not accept SVG markup, paths, URLs, scripts, animation or external assets.
Keep a contrasting double halo; custom colour alone is not visibility proof.
Use32px as the suggested size; larger choices are progressive browser support.
Resolve colours at the actual consumer's nearest colour scope, not once at an
outer theme. Missing colour context or unsupported/blocked images fall back to
the saved native keyword. Forced colours and coarse pointers use native cursors.
Provide an obvious authoring reset to native, plus a public native-cursor class
for consumer user preferences. Never hide the system pointer or replace it with
a pointer-following DOM overlay. Custom art does not preserve OS pointer artwork
preferences; its default-off status/fallback is a limit, not an AA certificate.
Retain settings as role/dimension recipes through Save/session/ZIP, not data URLs
or duplicate asset files. The bounded session record may grow to8192 characters
to cover all12 recipes together; reject oversized reads and saves safely.

Resize adds optional line/pill/grip/double appearance, integer length24–128px,
radius0–12px and palette-role track (omit for transparent). Legacy line/thickness/
colour/hoverColour stay valid. Centred handle length is bounded by its allocation;
24px interaction strip, pointer capture, keyboard/RTL and non-drag alternatives
are unchanged. Forced colours render a visible system-colour handle.
Optional resizeBar.gap is a spacing step0–9, default0. Apply it as logical margin
on the controlled-pane side of the24px strip, following orientation and edge.
Align the visible handle to that side of the strip, not its cross-axis centre:
step0 is flush with the controlled surface, without an implicit half-strip gap.
Keep short handles centred along their length. The full24px target extends away
from the controlled surface, occupies reserved layout space and never overlays
neighbouring controls to fake a smaller gap.
Emit --ds-resize-gap through the existing spacing scale/scaling. The caller must
reserve this spacing in its allocation; the catalogue demo subtracts it from the
controlled pane and reserves the full strip in remaining space so the handle's
controlled-edge percentage-position/delta remain aligned. Clamp
empty allocations safely and keep native overflow and non-drag alternatives.
Do not put this exterior gap inside/reduce the hit strip or mutate shell geometry.

Scrollbar adds optional appearance: integer thickness8–24px, radius0–12px,
integer inset0–6px and hover palette role. Require thickness minus twice inset
at least6px. These shape the real native thumb through WebKit pseudo-elements
only where supported, never a simulated scrollbar or hidden native control.
In that supported custom-shape branch set standard width/colour auto so they do
not override the pseudo-elements; elsewhere retain standard selected weight and
palette colours. Without appearance, retain the standard native treatment.
Forced colours skip custom shaping and restore native auto. Browser/OS choices
may override paint/size; exact shape is progressive, not cross-browser parity.
All optional values use existing closed validation, surfaces.policy, Save/Reset/
session/ZIP and independent major/minor settings. Current open/scroll/drag state
is never saved.

Major/minor scrollbar resolution follows
[component contrast relationships](colour-foundations.v1.md#component-contrast-relationships).
Keep the resolved track fixed; thumb and custom hover each require3:1 against it.
Correct only the component's effective tones, preserving requested role/steps and
unrelated palette values. Native standard colours and custom WebKit thumb/hover
use the same result. Derive native light/dark colour-scheme from the track's
stronger black/white contrast so browser-owned arrow chrome follows its surface;
browser/OS paint still needs human review. Forced colours retain native auto.
With no resolved colour context the old CSS-token fallback remains, not proof of
contrast; consumers must supply ColourScope for guaranteed calculated pairs.
Show requested/effective swatches and ratio in the editor and concrete reference.
Thresholds are invariants, not author-adjustable settings. No new saved fields.

Reviewed2026-11-19: [MDN cursor](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/cursor)
and [native WebKit scrollbar selectors](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::-webkit-scrollbar).
Only code-generated cursor artwork is admitted; uploaded assets and a
cross-browser scrollbar widget remain unimplemented.

## Responsive panel additions

Panel and side menu heightLimits select minimum/maximum from the shared
content / viewport / available-viewport / available-layout / available-container
foundation in region-sizing.v1.md. Available layout ends above reserved shell
bars; available container also preserves surrounding top/bottom padding. Both
consume the shared allocated-boundary measurement, not component-specific
subtraction. Content cards use these same optional saved height selections and
major/minor scrollbar choice. Omission retains natural content height; existing
selections and published rows are not rewritten.
Defaults are content minimum and available-viewport maximum. Each component
stores its own selections; its layout allocation is measured once by shared
machinery in the owning document. The maximum wins if bounds conflict, and the
body scrolls inside it while the header/Close remain separately allocated.
No implicit stacked-row minimum is permitted. The old 12rem floor is removed.

Concrete stored height content/parent/viewport and mobile.height values retain
their legacy reader until heightLimits are authored. Editors visibly indicate
that compatibility state and show only new minimum/maximum controls. New limits
take precedence and admission omits replaced legacy height fields. Never rewrite
published rows or store measured pixels. Missing unspecified height modes inherit
the declared new defaults; old explicit modes are not silently reinterpreted.

Optional mobile settings apply at the existing xs breakpoint in the owning
document. Top-push renders a non-modal aside before main content and reserves
its height. Side-overlay is a native modal side sheet; fullscreen-overlay is a
native modal occupying the viewport. Shared height limits apply in mobile modes;
fullscreen always resolves viewport minimum/maximum and viewport origin. A
supplied legacy mobile.height must be viewport for fullscreen. Content-sized
native modals cap at the viewport, scrolling their bodies. Mode transitions retain
caller content and drafts, switch native focus/scroll ownership cleanly, and
preserve a visible close control. Omission keeps the existing responsive rules,
so older presets remain compatible. Save/Reset/session/ZIP carry optional policy,
not current viewport, open state or resized specimen size.

Optional mobile.widthPercent is an integer50–100, admitted only for
side-overlay. It selects that preferred percentage of the owning viewport (dvw),
subject only to the component's declared width minimum and viewport cap; the
border is inside that width. Omission uses the named fraction and declared width
limits. Desktop width is independent,
top-push remains full allocation and fullscreen remains full viewport.100% side
width does not override content/viewport height. The editor discloses this option
only for mobile side-overlay and removes it when changing presentation mode.
Preserve native modality, logical attachment, scrolling and reachable close
control. This bounded authoring value is not an accessibility approval for
arbitrary consumer content; check narrow content reflow in the chosen width.

Reference review2026-11-19: WAI window-splitter APG (still marked under review),
WCAG2.5.7 dragging movements and MDN scrollbar-width/scrollbar-color. Keyboard
operation alone is not the non-drag pointer alternative. Configuration validity
and automated checks do not establish WCAG conformance.

## Side-panel interaction slice

Optional panel settings own logical start/end, existing shell panel-width names,
docked/overlay defaults, spacing steps and paired tone. Omission
uses the shared default. The shell remains the owner of docked track allocation,
reading order, explicitly selected minima and narrow stacking; reuse its renderer and
resolver, not a second grid engine. Docked fractions use the containing workspace.
Modal overlays use the same fractional choices against the viewport, bounded
only by the declared component minimum and that viewport. Without an explicit mobile
presentation they use full width below the existing xs breakpoint; explicit
mobile presentation follows the responsive additions above.

Side panels are attached layout regions, not floating cards. Use square corners,
zero exterior gap/margin and no elevation, independent of the card radius/shadow.
The shared composition frames the workspace and panel once and draws a single
joining edge. Docked panels fill their allocation at top/bottom; on narrow
stacking that joining edge moves to the block axis in resolved DOM order. Keep
existing shell tracks and governed threshold resolution. A definite parent controls height;
main and panel content remain scrollable without losing the header/close control.
The panel body uses the minor scrollbar treatment and a labelled focusable native
scroll region. Its shell side wrapper must not add a competing scroll area;
preserve the shell's combined workspace scrolling when narrow content stacks.
Modal panels attach squarely to the viewport edge. Do not add a parallel floating
variant or new positioning engine. Retire the panel elevation editor/public field.
For concrete existing session/ZIP compatibility only, accept the previously valid
panel.shadow enum on read, validate it, and strip it from the normalized policy;
new saves/exports omit it. Unknown legacy values still reject safely. The shared
card and shadow policies are unchanged. No new diagnostic predicate is introduced.

Panel modes are docked (squeeze), overlay-nonmodal and overlay (modal). Preserve
the existing serialized overlay meaning for saved session/ZIP compatibility.
Non-modal overlay reuses the shell's overlay allocation: main retains its width,
the panel covers its start/end edge within the same frame, and the page remains
interactive. Apply only its declared width minimum, bounded by the parent, with no backdrop, inertness,
focus trap or scroll lock; it is a labelled aside with the same close/inside-Escape
and focus-return contract as docked. Do not create a second allocation engine.

Panel and side menu panel each optionally store widthLimits {minimum,
mainMinimum}, whole rem values admitted by the shared width contract. Minimum
defaults to zero (no floor); mainMinimum defaults to 24rem. Each selected surface
owns its own values: changing ordinary panel limits must not change side menu
limits. Missing fields inherit the declared contract defaults without rewriting
stored documents. No 16rem docked or 18rem overlay floor remains in a renderer.
Docked layouts use these explicit minima through the shared shell resolver;
overlays use the selected floor capped by their parent/viewport. Fullscreen
mobile remains viewport-wide. Editors disclose both limits and use existing
whole-design validation/Save/Publish. The menu surface has no independent
viewport/container width; it continues to consume its allocated container.

SidePanel is controlled by the app. Open state, titles/content, triggers and
callbacks never save. Docked panels are nonmodal labelled asides: move focus on
open, Escape only within the panel, close and restore to a connected trigger;
never trap focus or inert the page. Overlay is a native dialog opened showModal,
with a visible title/close button, initial heading focus, native inertness and
page focus containment (native navigation may visit browser chrome, never inert
page controls), cancel/Escape handling, retained document scroll ownership and
focus restoration. Backdrop clicking does not implicitly discard work. No
parallel JavaScript focus-trap or raw z-index illusion of modality. Preserve
focus indication, content scrolling, RTL, theme pairs and reduced-motion defaults.

The first catalogue consumer is the Side panel section's actual properties
editor; other existing editors migrate explicitly later. Appearance and layout
choices use the existing surfaces Save/Reset/session/ZIP contract, while local
drafts and open state remain excluded from capture. New validation predicates
use the existing safe surfaces.policy failure; no runtime diagnostics expansion.
Prove closure/bounds, old saved shapes, shell geometry/reading order, viewport
overlay width, focus/Tab/Escape/return, scroll restoration, narrow text growth,
three themes and actual Save/import. Manual/AT review remains required.

The catalogue demonstrates a real shared content Surface on surface.page, not a
section-coloured stand-in for the page. Reuse LayoutViewport and the extracted
ViewportSettings from Layout Foundations under Design and inspection. Exact
inspection uses an actual iframe viewport with inherited React design contexts
and explicitly reapplied DOM colour/type/spacing/surface/action scopes. Responsive
panel media, document scroll ownership and focus must use the owning document,
not the outer editor window. Keep workspace field values and drafts in the caller
across inspection remounts. Size/presets/scale are local inspection, never saved
settings. In exact mode native modal blocking is scoped to the iframe document;
outer catalogue controls remain inspection chrome. Prove real dimensions, width
response, themes/RTL, modal focus, non-modal interaction and saved-only capture.

Interaction references: [WAI modal dialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)
and [HTML dialog](https://html.spec.whatwg.org/multipage/interactive-elements.html#the-dialog-element),
reviewed2026-11-19. Native behaviour is a mechanism, not an accessibility certificate.
