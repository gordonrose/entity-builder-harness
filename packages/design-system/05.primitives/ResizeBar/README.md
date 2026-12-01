# Resize bar

Application retirement (2026-11-22): brochure/preview consumer examples and their
browser results below are historical. Those apps have been removed; the shared
APIs, catalogue data and package-level tests remain.

A pane can change size without supplying its own mouse/keyboard implementation.
[ResizeBar.tsx](ResizeBar.tsx) implements ResizeBar and ResizeBarProps, exported
through the package root. It is a controlled separator, not a layout engine:
the app applies the percentage to its pane and keeps its content/state.

## Inputs and behaviour

value is the current percentage; min/max default to15/85 within0–100, and step
defaults to1. All numbers must be finite, min must precede max, and value must
be in range. label names the pane; controls identifies its DOM ID. Both are
required nonempty strings up to120 characters. onValueChange receives a bounded
percentage rounded to two decimals. className is optional; raw styles and unknown
props reject with the fixed surfaces.policy error.

orientation is vertical (width) or horizontal (height). edge is end by default,
or start when the controlled pane comes after the bar in logical flow. The edge
names the edge of the controlled pane meeting the bar. Vertical movement/arrows
follow logical direction in RTL. The
immediate parent's measured rectangle supplies the available size. Consumers
must account for the24px interaction strip when applying the percentage.

Optional surfaces.resizeBar.gap adds exterior spacing on that controlled-pane
side. It is an integer spacing step0–9, default0, not raw pixels; the active
spacing unit/scaling resolves --ds-resize-gap. Step4 at the default scale is
1rem/16px, or1.5rem/24px when the spacing unit is.375rem. The shared bar applies
logical inline/block margin according to orientation and edge. The visible
handle meets the controlled side of its unchanged24px interaction strip, rather
than sitting halfway across it. Step0 is flush; step1 is4px at the default scale.
The grab area extends away from the controlled surface in reserved layout space,
not over neighbouring controls. Short handles stay centred along their length.
Gap saves with appearance, not the current size.

The caller reserves that space in the split allocation. The catalogue's flex
example uses max(0px, calc(percentage - var(--ds-resize-gap))) for its first
pane, so increasing the gap shrinks that pane rather than shifting the bar's
controlled-edge percentage position. The full24px strip is reserved before
remaining content, which keeps native overflow. Do not subtract a half-strip
from the controlled pane or centre the handle across it: that would reintroduce
an unconfigurable visual gutter. The controlled element is the Surface itself,
not a scrolling wrapper around it, so native scrollbar gutters stay inside its
border rather than adding another exterior gap. This is one
composition, not a universal split-layout formula; consumers must account for
their own pane order/minima and avoid unusable allocations at narrow widths.

Arrow keys change step, Shift multiplies it by10, Home/End reach the bounds.
Primary-pointer drag captures only that pointer. Escape during a drag or pointer
cancellation restores its starting value; capture cleanup ends the operation.
The app must also supply buttons or another simple pointer alternative: keyboard
access alone does not replace a non-drag pointer route.

Illustrative consumer inside the existing design/colour/surface providers:

```tsx
const [size, setSize] = useState(45);
<div className="my-split-layout">
  <section id="details">Details</section>
  <ResizeBar label="Details" controls="details" value={size}
    onValueChange={setSize} />
  <section>Remaining content</section>
</div>;
```

Here the caller must implement my-split-layout and apply size to details, plus
provide decrease/increase or numeric controls. See the real
catalogue composition (retired app example)
for both axes and the non-drag controls. Its current size is inspection state,
not an automatically saved design dimension. Existing shell panels are not
silently replaced with a new sizing engine or made draggable by this primitive.

Appearance comes from optional surfaces.resizeBar: thickness1–4px and palette
colour/hoverColour roles. Optional appearance selects line (the old full-length
line), pill (a centred handle), grip (dots) or double (two lines).
resizeAppearances exports these choices. Optional length is an integer24–128px
for centred handles; radius is0–12px (dots retain their round construction).
Optional track is a palette role for the full interaction strip; omit it for
transparent. The visible shape is independent of its24px hit strip.
For example, add appearance:'pill', length:72, radius:4 and track:'surface.section'
to the existing recipe. The resulting handle is72px long when its allocation
allows, with4px corners; its hit target stays24px. Invalid dimensions, arbitrary
colours and unknown appearance names reject with surfaces.policy. Old recipes
keep line appearance without adding new serialized fields.
ResizeBarPolicy and defaultResizeBarPolicy are implemented in
[surfaces.ts](../../contracts/src/design/surfaces.ts); the default is2px with border.control ink and
focus.ring hover/focus ink. The package root re-exports them.
The [shared stylesheet](../../03.foundations/surface-interactions.css) retains
focus indication and system colours. Forced colours flatten the decorative
shape to a visible system-colour handle. Resize width/height cursors consume
the shared --ds-cursor-resize-inline/block settings, including optional generated
art described in the [surface guide](../Surface/README.md#cursor-foundations).
Native fallbacks retain the resize task. No entrance/drag animation
is added. Save/session/ZIP carry appearance, not the current pane size.

See [surface contracts](../../tests/surfaces.test.tsx),
browser interactions (retired app example)
and [surface governance](../../../../.agentic/03.product/design/standards/surfaces.v1.md).
The [APG window-splitter guidance](https://www.w3.org/WAI/ARIA/apg/patterns/windowsplitter/)
remains under review; the [WCAG dragging guidance](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html)
requires the additional non-drag pointer route. This implementation does
not claim automatic AA conformance. Actual assistive-technology review remains
required alongside keyboard, pointer, themes and reflow proof.
