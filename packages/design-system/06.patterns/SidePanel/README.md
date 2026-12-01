# Shared attached side panel

A properties editor may reserve workspace space, or hold focus above the app for
a blocking task. Docked/squeeze and non-modal overlay are labelled asides; modal
overlay is a native dialog. All read the same validated design
appearance rather than implementing app-local drawers.
The panel is an attached rectangular layout region: square corners, no exterior
gap and no shadow. It is not a floating card. That geometry is independent of
the selected card radius and lighting; those settings still apply to cards.

## Source and public API

[SidePanel.tsx](SidePanel.tsx) implements SidePanel and SidePanelLayout.
Its focus/native-dialog lifecycle and reference-counted owning-document scroll
lock delegate to the internal [shared overlay hook](../overlays/useSurfaceOverlay.ts),
also used by [Dialog](../../07.components/Dialog/README.md). Geometry and narrow
panel presentation remain with SidePanel and the shell, not that hook.
SidePanelProps requires controlled open, onOpenChange, title and children;
optional id/className, triggerRef and initialFocusRef support composition.
No raw style or arbitrary props are accepted. Title must be nonempty and at
most 120 characters. SidePanelLayoutProps replaces panel content with panel,
keeps children for the workspace and optionally names it with mainLabel.

SidePanelLayout reuses the internal renderer of
[ApplicationShell](../ApplicationShell/ApplicationShell.tsx) and its existing
resolver, tracks, reading order and readable stacking thresholds. Its internal
sidePanelShell helper is not a package-root API. No second grid engine or
temporary registry is required. ApplicationShell's selected-shell public API
is unchanged; side-panel content owns its own landmark, avoiding duplicate
nested complementary landmarks.

[SidePanel.css](SidePanel.css) consumes shared border, spacing and palette pairs.
Its header uses the shared [PanelHeader](../PanelHeader/PanelHeader.tsx), also
used by Dialog and the side menu panel. `surfaces.panelHeader` selects its
typography (heading-3 by default), colours, spacing, minimum height and border
edges. Border width, style and colour inherit the shared Border foundation.
The title remains a semantic h2; no catalogue CSS overrides its font size.
`surfaces.panel.showHeader` defaults to true. False removes the whole visible
header, its button and its layout row; an off-screen title preserves the name.
The [surfaces policy](../../contracts/src/design/surfaces.ts) optionally adds SidePanelPolicy: width,
logical side, mode, padding/gap steps and tone. defaultSidePanelPolicy is
third/end/docked, surfaceInset/contentGap and raised tone (a colour role, not elevation).
Modes are docked, overlay-nonmodal and overlay. The existing serialized overlay
value keeps its modal meaning so older sessions/ZIPs do not change behaviour.
Omission retains these defaults; invalid/unknown fields reject with the existing
fixed surfaces.policy error. Existing shellPanelWidths supplies all seven widths.
The previously saved panel.shadow field is accepted only at validation boundaries:
known presets are checked and removed from the normalized policy. This keeps
existing tab sessions and ZIPs readable without keeping a meaningless elevation
control. New saves/exports omit it; invalid legacy values still reject. Card
elevation and shared shadow classes are unchanged.

## Consumer example

Illustrative code inside existing design/colour/spacing/surface providers:

```tsx
const [open, setOpen] = useState(false);
const trigger = useRef<HTMLButtonElement>(null);

<Box blockSize="32rem">
  <SidePanelLayout open={open} onOpenChange={setOpen} title="Project properties"
    triggerRef={trigger} panel={<label>Name<input name="name" /></label>}>
    <Box padding={5}>
      <Button ref={trigger} onClick={() => setOpen(true)} aria-expanded={open}>
        Edit project
      </Button>
    </Box>
  </SidePanelLayout>
</Box>;
```

The app owns content, field values and open state. Changing width/side/mode reads
SurfacesScope's panel settings; configuration is not application state. Keep
important draft values in the caller when changing mode because the native
container changes. The standalone SidePanel fills an allocation supplied by its
parent; SidePanelLayout additionally reserves/returns docked space and frames
the two regions once. Box supplies the definite 32rem allocation in this example;
the app may instead use an existing selected LayoutRegion or another layout
parent. Main and panel meet without exterior padding; supply internal workspace
padding with Box rather than nesting a floating card. In a definite-height
parent the panel reaches its top/bottom, its body scrolls and its header stays
reachable. A content-sized parent can grow naturally.

Docked widths are fractions of the workspace parent, using existing 24-track
shell allocation, with 24rem main and 16rem panel readable minima. These may
stack the panel at narrower container
widths; they do not promise a very thin usable form at every fraction. Start/end
mirrors physically in RTL while resolved DOM order follows the chosen side.
Overlay widths use the same fractions of the viewport, with an 18rem readable
floor bounded by that viewport. Below the existing xs breakpoint they use full
width. Overlay height is dynamic viewport height. Docked height follows its parent
allocation, not an independent viewport cap. The single joining edge switches
from inline to block axis when the shell stacks, following resolved order and
RTL. Header and close remain separate from a scrollable body.
Non-modal overlay uses the existing shell overlay region rather than subtracting
tracks from main. Its width is a fraction of the same parent, with an 18rem
readability floor bounded by that parent. It covers the chosen start/end edge;
the rest of the page remains interactive. This is independent of the native
modal's viewport allocation and background blocking.

## Focus, dismissal and portability

Opening focuses the heading, or an explicit initialFocusRef inside the panel.
Docked and non-modal overlay panels never inert the page, lock document scrolling
or trap Tab. Escape closes only when handled
inside that panel, unless a nested widget handled it first. Modal overlays call
native showModal: the browser supplies top-layer placement, background inertness
and page focus containment. Native sequential navigation may visit browser
chrome before cycling to the other panel edge; inert background controls never
join that sequence. We do not intercept access to browser controls. See the
[HTML focus rules](https://html.spec.whatwg.org/multipage/interaction.html#sequential-focus-navigation).
Escape/cancel requests controlled closure. Clicking the
backdrop does not discard work. A visible header provides a shared IconButton
with an accessible Close name. When the header is hidden, modal presentations
provide a footer Close button. Nonmodal presentations have no replacement row;
their external application controls and Escape remain available.

Closing restores a connected trigger. Document scroll locking is reference
counted and restores the prior inline value/priority; it is not an overflow
workaround for layout defects. Native-modal cleanup does not close a replacement
panel during mode changes or React StrictMode's effect replay. No entrance motion
is introduced. Modern native dialog support is required; unsupported browsers
are not silently given pretend modality.

The [authoring catalogue](../../../../apps/design-system-authoring/frontend/src/pages/SpacingSurfacesPage.tsx)
uses the Side panel section's real properties editor as the first consumer.
Its explicit Save/Reset operations use the app's PostgreSQL-backed authoring API;
publication creates a separately selected immutable version for consumers. Open
state, titles and content never save. Legacy surfaces session/ZIP documents remain
readable, but the current persisted panel is not included in the legacy ZIP export.
Other existing editors migrate separately.
The catalogue shows actual content on a shared Surface over surface.page. Its
Design and inspection menu reuses the Layout Foundations viewport tool. In exact
mode the panel uses its iframe document's media/focus/scroll context; native
modality blocks that preview document, not the outer inspection tools. Viewport
dimensions/scaling never save. Local content values stay in the caller when
switching between the normal page and the iframe preview.

## Optional height and mobile policy

height chooses content, parent or viewport independently of desktop mode.
Omission preserves the old parent-docked/viewport-modal defaults. Content grows
naturally; native modals cap it at the viewport with a scrolling body. Parent uses
the shared region sizing variables and needs a definite parent for filling.
Viewport uses100dvh, not a fixed desktop pixel height.

mobile is optional: mode is top-push, side-overlay or fullscreen-overlay; height
is content or viewport. It applies at the existing xs breakpoint in the owning
document. Top-push puts a non-modal aside before page content and reserves its
height. Side-overlay is a native modal, with its width fraction/readability floor
instead of automatically making every sheet full-width. Fullscreen-overlay is
native modal and requires viewport height; contradictory values reject.
Omission retains legacy stacking/full-width-modal rules. Explicit responsive
choices and height remain valid in legacy surfaces subsets/ZIPs and the current
persisted panel contract; current
viewport and open state remain application-owned. Body scrolling and native
focus/scroll cleanup remain in every presentation. Header visibility follows
showHeader; a headerless modal retains its footer Close action.
Panel bodies use the shared minor native scrollbar treatment. The labelled body
can receive keyboard focus and owns panel scrolling; the shell side wrapper does
not add a second scrollbar. Main content keeps its major scrollbar, and narrow
shell stacking may scroll the combined workspace. Supply a definite parent
allocation when the panel should scroll rather than grow with its content.
In parent-height mode, stacked shell rows share that allocation instead of
expanding to the panel form's full length. Each region can scroll; a short
allocation retains the shell's readable row minimum and workspace scrolling.
The package-root panelHeights and mobilePanelModes lists expose those closed
choices from surfaces.ts for authoring UIs; they do not select behaviour themselves.

See [contract tests](../../tests/side-panel.test.tsx),
[connected browser proof](../../../../products/kanbien-platform/tests/design-authoring/panel-browser.test.ts),
[surface governance](../../../../.agentic/03.product/design/standards/surfaces.v1.md)
and the [execution plan](../../../../.agentic/03.product/design/plans/implementation/catalogue-foundations-and-controls.md).
Keyboard/theme/reflow scans do not replace manual screen-reader, actual zoom,
forced-colour or other-browser review, and are not an AA certificate.
