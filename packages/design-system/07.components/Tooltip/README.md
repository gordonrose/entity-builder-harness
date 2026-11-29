# Tooltip explanations

A CSS property name such as `padding-inline` needs an explanation without
adding another visible paragraph to every row. `Tooltip` makes that name
keyboard reachable and shows supporting text using the selected design's
existing bubble surface. It does not edit the property or save any settings.

## Files and use

- [Tooltip.tsx](Tooltip.tsx) implements `Tooltip` and its `TooltipProps` input:
  non-interactive `children` (the name) and a non-empty `description` string.
- [session.ts](session.ts) implements internal `createTooltipSession` and
  `tooltipSession`: one active explanation and a remembered browsing window
  per owning document. Different preview frames do not share that window.
- [placement.ts](placement.ts) implements internal `placeTooltip`: it measures
  the trigger and bubble, calls the shared geometry functions, then applies the
  returned position and size bounds. No caller supplies raw CSS settings.
- [Tooltip.css](Tooltip.css) consumes construction values from the shared
  contract. [index.ts](index.ts) only re-exports the component and props.
- [README.md](README.md) explains this reusable module and its current limits.

Illustrative code inside an existing design provider:

```tsx
import {Tooltip, Code} from '@kanbien/design-system';

<Tooltip description="Space inside the field on the left and right.">
  <Code>padding-inline:</Code>
</Tooltip>
```

The app supplies the sentence, not colours or timers. The current consumer is
[TextFieldSettings](../../../../apps/design-system-authoring/frontend/src/inspection/TextFieldSettings.tsx),
whose [declaration metadata](../../../../apps/design-system-authoring/frontend/src/inspection/text-field-declarations.ts)
contains descriptions beside each supported property. Other non-interactive
labels can use the same component. Do not wrap a button, link or input: this
version supplies its own focus target. Rich interactive help needs a different
popup, not a tooltip containing controls.

## From hover to explanation

The first hover waits 1500ms. Leaving before it opens cancels the timer. Once
one opens, moving to another is immediate; after all tooltips have closed for
1500ms, the first-hover wait returns. A separate 150ms crossing grace lets the
pointer move from the name into the bubble. All three values come from
`DesignSettings.tooltip`, validated by [interaction.ts](../../contracts/src/surfaces-and-spaces/tooltip/interaction.ts).
`defaultTooltipPolicy`, `tooltipDelayValues` and `validateTooltipPolicy` are the
single default, allowed-choice list and admission function; `tooltipCapability`
describes those choices for discovery. Missing older settings use defaults;
present malformed settings reject through existing presentation validation,
projected as `design.settings` by whole-document admission. Nothing auto-saves.

The catalogue exposes these choices at **Spacing & Surfaces → Tooltip**.
Its existing Save/Publish route carries them with the complete document.
Appearance remains separately owned by `surfaces.tooltip` and
[TooltipSurface](../../05.primitives/Surface/README.md#tooltip-bubble-surface).

```text
Property description + selected settings
  → Tooltip timing and document session
  → native manual popover in that document's top layer
  → TooltipSurface paint, typography, arrow and bounded scrolling
```

The browser top layer keeps the bubble above clipped panel content without
moving it out of its design providers. The shared
[placement functions](../../contracts/src/surfaces-and-spaces/tooltip/placement.ts)
first choose a fitting side with the greatest available area, or the largest
area if none fits. They then clamp the measured bubble inside the viewport and
aim the arrow at the name. `TooltipRect` and `TooltipPlacement` describe these
internal measurements; the functions return geometry, not saved settings.
`tooltipViewportBounds` accounts for viewport offsets and the selected inset;
`tooltipAvailableSize` and `tooltipPixels` turn measured room into CSS lengths.
The surface's maximum size, viewport inset and arrow size remain authoritative.

Keyboard focus opens immediately. Escape dismisses without moving focus.
The trigger refers to the complete description with `aria-describedby`; the
bubble has `role="tooltip"` and receives no focus. Pointer users can enter and
scroll long content. With focus on the name, Page Up/Down and Home/End scroll
the bubble. Pointer-only explanations close on page scrolling; focused ones
reposition, or close if their trigger leaves the viewport.
Touch hover is ignored; this is supplementary help, never the sole place for
required instructions. Native Popover API support is required, as for the
existing shared dropdown overlay.

This follows the dismissible, hoverable and persistent behaviour described by
[WCAG's hover/focus guidance](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html).
Automated checks are not a screen-reader or touch-device acceptance certificate.

## Proof and limits

[Surface tests](../../tests/surfaces.test.tsx) cover timing admission, browsing
sessions and geometry; [bundle tests](../../tests/bundles.test.tsx) cover stored
settings. The authoring app's [controls browser tests](../../../../apps/design-system-authoring/frontend/tests/controls.spec.ts)
exercise the real CSS labels without writing saved designs. See the session
log for actual execution results and remaining broader verification debt.
The [design-system workflow](../../../../.agentic/03.product/design/workflows/implement-design-system.md)
owns component work; this guide adds no separate rules or check machinery.
