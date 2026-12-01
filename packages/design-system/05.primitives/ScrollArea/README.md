# Native scroll areas

Application retirement (2026-11-22): brochure/preview consumer examples and their
browser results below are historical. Those apps have been removed; the shared
APIs, catalogue data and package-level tests remain.

A page's main region and a compact menu can share scroll behaviour while using
different visual weights. [ScrollArea.tsx](ScrollArea.tsx) implements ScrollArea
and ScrollAreaProps. The package-root exports these alongside the optional
surfaces scrollbar policy; no custom scrolling library or simulated thumb exists.

ScrollArea requires label, a nonempty string up to120 characters. variant is
major (default) or minor. It renders a named native region with tabindex0 and
overflow auto, preserving wheel/touch/keyboard scrolling. className and ordinary
div attributes/events are available; style, role, tabIndex and aria-label cannot
bypass the shared contract. Invalid values use the fixed surfaces.policy error.

The caller must bound the allocation. For example, a class can give the region
max-block-size:18rem; overflowing content then scrolls inside that height.
Without a bound, content grows naturally and there may be nothing to scroll.
This is not a viewport-height or application-shell policy.

Illustrative use inside existing selected design/colour/surface providers:

```tsx
<Surface>
  <ScrollArea label="Project details" variant="minor" className="project-details">
    <p>Content supplied by the app</p>
  </ScrollArea>
</Surface>;
```

The caller defines project-details geometry. Appearance comes from optional
surfaces.scrollbars.major/minor: width(auto/thin), thumb and track palette roles.
Omission uses standard major, thin minor, text.secondary thumbs and page/raised
tracks respectively. Settings are validated/detached/frozen by
[surfaces.ts](../../contracts/src/design/surfaces.ts); they use the existing Save/session/ZIP path.
ScrollbarPolicy types each treatment; defaultScrollbars exports the major/minor
defaults from that file through the package root.
With resolved ColourScope values, shared emission keeps the track at its requested
role/brightness and chooses the nearest governed thumb and hover tones with at
least3:1 contrast against it. This runs again on theme changes and in nested
colour scopes. Already-passing colours stay unchanged. Standard native colours
and custom WebKit shapes consume the same resolved paints. Native arrow chrome
uses a track-derived light/dark colour scheme; exact OS/browser artwork remains
outside our control. Forced colours still restore native rendering.

The public `resolveScrollbarColours(policy,roles)` in [surfaces.ts](../../contracts/src/design/surfaces.ts)
returns a frozen `track` tone, `thumb` and `hover` contrast reports, and `scheme`.
The editor calls this same function to show requested/effective colours and the
ratio. Runtime uses the current ColourScope role map; callers must not save this
derived report over the policy. Only source roles and requested offsets persist.
Without resolved colour context, CSS-role fallback remains, without a calculated
contrast guarantee. This protects these opaque pairs, not every focus/background
combination or complete WCAG conformance. See the
[shared resolver guide](../../colour/README.md#component-contrast-resolution).

ScrollbarAppearance, also re-exported from the package root, types optional
appearance on either treatment. It requires integer thickness8–24px,
radius0–12px, integer inset0–6px and a hover palette role. Thickness minus twice
inset must be at least6px so the visible thumb cannot vanish. For example:

```ts
// Inside the selected SurfacesPolicy, not ScrollArea instance props:
scrollbars: {
  ...defaultScrollbars,
  major: {...defaultScrollbars.major,
    appearance:{thickness:20, radius:10, inset:4, hover:'text.primary'}}
}
```

The shared variables and native WebKit pseudo-elements produce a20px scrollbar
with10px thumb corners and4px transparent inset where that styling is supported.
Its painted thumb width is12px. The other treatment stays independent. This is
progressive native shaping, not a second scrolling implementation: supporting
browsers use auto standard width/colour to allow the pseudo-element styling;
browsers without those selectors keep the selected standard weight and colours.
Omission retains the old standard native treatment. Forced-colour mode excludes
custom shaping and restores auto. Browser/OS preferences remain authoritative.
No hidden scrollbar, simulated thumb, overlay-scroll library or cursor asset is
introduced. Save/Reset/session/ZIP carry appearance but not current scroll position.

[surface-interactions.css](../../03.foundations/surface-interactions.css) supplies
ds-scrollbar--major and ds-scrollbar--minor for existing native scroll containers,
including the panel body and catalogue sidebar. Import the package stylesheet.
The browser/OS determines actual thickness, placement, visibility and overlay
policy; [auto/thin](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scrollbar-width)
is not a promise of exact pixel width. Forced colours restore
native auto styling. Nothing hides scrollbars or replaces user scrolling.

See the catalogue specimen (retired app example),
[contract tests](../../tests/surfaces.test.tsx),
browser proof (retired app example)
and [surface standard](../../../../.agentic/03.product/design/standards/surfaces.v1.md).
Native semantics and automated checks do not replace actual OS/browser/AT review.
