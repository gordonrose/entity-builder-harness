# Shared modal dialog

Application retirement (2026-11-22): brochure/preview consumer examples and their
browser results below are historical. Those apps have been removed; the shared
APIs, catalogue data and package-level tests remain.

Use Dialog for a focused task that temporarily blocks the rest of its document.
It combines the selected design's surface with native dialog behaviour; it is
not a floating card or a shell side panel.

## Files and public API

[Dialog.tsx](Dialog.tsx) implements Dialog and DialogProps; the package root
re-exports them. [Dialog.css](Dialog.css) supplies the structural layout and
forced-colour treatment through the shared stylesheet. Appearance is validated
by [surfaces.ts](../../contracts/src/design/surfaces.ts), which implements ModalPolicy,
defaultModalPolicy and modalWidths (also re-exported at the root).

The application supplies open, onOpenChange, a nonempty title (up to 120
characters) and children. Optional description is short plain text up to 500
characters; complex body content keeps its own headings/lists rather than being
flattened into aria-describedby. Optional footer holds application-owned actions;
omit it or pass false/null for no application footer. The component always
supplies a visible Close button: in the header when shown, or in a footer when
`surfaces.modal.showHeader` is false. Hiding removes the header and its layout
space; an off-screen title preserves the accessible name. id/className are optional; arbitrary styles/event handlers and
backdrop-dismiss settings are not exposed. Invalid props use surfaces.policy.

Illustrative consumer, inside the app's existing design/colour/layout/surface/
lighting/action providers:

```tsx
import {useRef, useState} from 'react';
import {Button, Dialog, Text} from '@kanbien/design-system';

function Task() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return <>
    <Button ref={trigger} onClick={() => setOpen(true)}>Open task</Button>
    <Dialog open={open} onOpenChange={setOpen} title="Review your task"
      triggerRef={trigger}
      footer={<Button onClick={() => setOpen(false)}>Done</Button>}>
      <Text>Your task content stays in the application.</Text>
    </Dialog>
  </>;
}
```

The ref identifies the opening control for focus return. initialFocusRef may
identify a descendant that should receive initial focus; otherwise the title
receives focus. The internal
[useSurfaceOverlay](../../06.patterns/overlays/useSurfaceOverlay.ts) shares native
showModal/cancel/close, focus lifecycle and reference-counted document scroll
locking with SidePanel. Nested modals keep the underlying document locked until
the final modal closes. Backdrop clicks do not dismiss the task. Native inertness
prevents hidden background focus; there is no JavaScript focus trap or z-index
substitute. Closed/SSR markup does not set open: the browser effect opens the
native modal after mounting. Actual platform navigation may visit browser chrome.
The body is the existing labelled, keyboard-focusable
[ScrollArea](../../05.primitives/ScrollArea/README.md), not a second scrollbar
widget. Page keys and platform scrolling shortcuts work when it is focused. Native gutters appear only when
needed, so idle scroll allocations do not inset header/footer dividers.

## Appearance and responsive sizing

Optional surfaces.modal has these defaults:

Header appearance comes from the shared `surfaces.panelHeader` settings, not
the modal body's spacing or colour. Its border selects none (default), top,
bottom, both or all edges, using shared border width/style/colour. The modal's
dividers setting controls the body/footer boundary, not an extra header line.

| Setting | Default | Allowed |
| --- | --- | --- |
| width | reading | reading / wide, using existing container maxima |
| showHeader | true when omitted | true / false; false moves Close to the footer |
| height | content | content / viewport |
| mobile | inset | inset / fullscreen below the shared xs breakpoint |
| padding / gap / gutter | steps 5 / 4 / 4 | integer 0–9 / 0–9 / 1–9 |
| tone / shadow | raised / floating | existing paired tones / shadow classes |
| colour / toneSteps | omitted / omitted (0) | optional background role and integer −25..25; omission follows tone |
| dividers | true | shared container dividers on/off |
| backdropOpacity | 48 | finite 0–80 percent |
| backdropColour | omitted | optional palette role; omission means neutral black |
| backdropToneSteps | omitted (0) | optional integer −25..25, using the shared colour lightness increment |

For example, copy defaultModalPolicy and set padding:4 and mobile:'fullscreen'.
At the default spacing scale, padding requests 16px; fullscreen fills the owning
mobile viewport with square corners. Desktop content height still grows only as
needed. Both height modes cap at the owning viewport; native body/outer scrolling
keeps long content available. Effective padding caps at 8dvw, gap at 4dvw, and
exterior gutter at min(5dvw,5dvh), preserving room when large steps meet a narrow
screen. These are responsive caps, not a new saved spacing scale. Header, body
and footer use logical spacing and source reading order in RTL.
The body retains a minimum reading allocation of min(8rem,30dvh). If enlarged
header/footer content consumes more room, the outer dialog can also scroll
rather than collapsing the body to an invisible zero-height region.

Border and radius inherit shared foundations, while elevation uses the existing
lighting policy. Only the backdrop is translucent. A code-owned per-instance
style interpolates a safe generated identifier, validated theme HEX and bounded
alpha, avoiding dependence on ::backdrop variable inheritance. With no usable
palette context, its paint falls back to neutral black. Optional backdropToneSteps
then calls the existing [tone calculation](../../colour/tones.ts): each positive
step adds 0.04 OKLCH lightness; negative steps darken. It clamps lightness and
reduces chroma only as needed for sRGB, before applying backdrop opacity. For
example, backdropColour:'accent.background' with backdropToneSteps:2 means
“the current theme's accent, two steps lighter”, not a saved fixed HEX. Omission
leaves old recipes unchanged; this does not adjust the dialog's reading surface.
For the reading surface itself, optional colour/toneSteps use the
[shared surface-paint rule](../../05.primitives/Surface/README.md#brighter-or-darker-colours-without-changing-the-palette).
For example, colour:'surface.section' follows that role without rewriting the
legacy tone fallback. Unreadable paired ink adapts to black/white after adjustment.
The optional nonce prop
is passed to that style for apps enforcing CSP; the app owns the actual nonce
and CSP policy. No stylesheet/HEX input, asset loading or motion is accepted.
Forced colours use system paint; no animation is enabled by default.

Appearance travels in existing validated surface session saves and ZIPs. Open
state, text values, titles, footer actions and rendered HEX never save. The
catalogue specimen (retired app example)
keeps appearance controls inside the real modal, so live editing does not make
the background interactive. The viewport tool uses the iframe's own document.
Other apps opt into Dialog explicitly; this does not migrate arbitrary overlays.
The approved colour dropdown now serves both the modal surface and backdrop,
and the other Spacing & Surfaces editors. It preserves role aliases, visible
swatches, governed step controls and a native-select fallback. The
[catalogue colour-selection standard](../../../../.agentic/03.product/design/standards/colour-foundations.v1.md#catalogue-colour-selection)
requires that pattern for new elements. Existing action/field editors elsewhere
remain outside this rollout.

## Proof and limits

[Surface contracts](../../tests/surfaces.test.tsx),
[portable settings](../../tests/bundles.test.tsx) and
browser interactions (retired app example)
cover the shared owners. The
[modal standard](../../../../.agentic/03.product/design/standards/surfaces.v1.md#modal-surface)
owns requirements. Follow [WAI modal guidance](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)
and [native dialog behaviour](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog).
The [catalogue plan](../../../../.agentic/03.product/design/plans/implementation/catalogue-foundations-and-controls.md)
records current results, the unresolved traced keyboard-scroll scenario and
manual contrast-review findings. The unchanged scenario passes without tracing;
the traced suite is not recorded as green.
Automated results are not a WCAG certificate: actual AT, platform navigation,
real zoom, other browsers and chosen product/content combinations need review.
