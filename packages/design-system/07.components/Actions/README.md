<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.actions.readme
version: 2
status: active
created_on: "2026-11-14"
updated_on: "2026-11-29"
layer: 03.product
domain: design-actions
disciplines: [frontend, architecture]
kind: readme
purpose: Explain shared native actions, scoped geometry and accessible interaction boundaries.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.package.readme
  path: packages/design-system/README.md
-->
# Buttons and links

The catalogue frontend is available again. Older brochure/retired-preview
examples and their browser results below remain historical; they are distinct
from the current catalogue consumers described here.

Use a button to change something and a link to go somewhere. Both can look like
a primary action, but they retain different native HTML behaviour. These controls
consume a design's existing colour roles and helper typography; they do not pick
fonts, save data, own routes or infer a visual style from spectra.

## Use the public components

Illustrative app code inside an existing DesignProvider and ColourScope:

```tsx
import {ActionsScope, Button, IconButton, Link} from '@kanbien/design-system';

<ActionsScope>
  <Button onClick={save} loading={saving}>Save changes</Button>
  <Button variant="secondary" disabled={!canCancel} onClick={cancel}>Cancel</Button>
  <IconButton variant="quiet" aria-label="Close panel" onClick={close}>×</IconButton>
  <Link href="/projects">All projects</Link>
  <Link href="/projects/new" variant="primary">Create a project</Link>
</ActionsScope>
```

Here the app supplies `save`, `cancel`, `close`, `saving` and `canCancel`; they
are not package functions. Import `@kanbien/design-system/styles.css` once in
the browser bootstrap. Components work without a policy scope using baseline
geometry and system-colour fallbacks; intended product use supplies colour and
typography scopes. Fallbacks are not a substitute for testing a selected design.

[Actions.tsx](Actions.tsx) implements the public controls and their prop types:

- `Button` / `ButtonProps`: a native button; default `type="button"` avoids
  accidental form submission. Opt into `submit` or `reset` explicitly. Required
  children supply the visible name. `variant` is primary (default), secondary or
  quiet. `size` is small, medium (default) or large. `fullWidth` fills its container.
  Optional `startIcon` and `endIcon` accept decorative nodes before/after the
  visible label, for example `<Button startIcon={<svg/>}>Add</Button>`. Supply
  your SVG artwork; icons are hidden from assistive technology. While busy, the
  spinner replaces the start icon and the visible text remains unchanged.
- `IconButton` / `IconButtonProps`: the same behaviour with compact icon geometry.
  Requires a nonblank `aria-label`; the supplied icon is decorative. Prefer an
  SVG over a font glyph when the selected font may not contain the character.
- `Link` / `LinkProps`: a native anchor with required `href` and children. Default
  `variant="inline"` is underlined; action variants use button geometry without
  becoming buttons. Links have no disabled/loading API. Relative, fragment,
  HTTP(S), mailto and tel destinations are supported; script/data schemes and
  whitespace/control characters are rejected. New-window links add noopener and
  noreferrer. Apps remain responsible for destination trust and meaningful text.

Native props include event handlers, ARIA attributes and React19 refs. Arbitrary
inline styles and raw HTML injection are not supported. Public enums/types
`actionVariants`, `ActionVariant`, `actionSizes` and `ActionSize` come from the
[shared pattern](../../06.patterns/actions/actions.ts), not from individual designs.

## How appearance is configured

### Activating visual content

`ActionTarget` / `ActionTargetProps`, also implemented in [Actions.tsx](Actions.tsx),
lets an app activate a container without taking over the controls inside it.
Its separate native button covers the container's non-interactive space;
inputs, labels, links and other native controls remain clickable, focusable and
exposed to assistive technology. Their clicks do not activate the container.
Supply a
nonblank `label` naming the action and an `onActivate` callback; the callback
receives that button so the app can restore focus after closing a panel.
Click, Enter and Space use native button behaviour. Its own `disabled` prop
disables activation; a disabled input displayed inside it does not disable the
inspection action. It never submits a form. With `asChild`, supply one element
that forwards `className` and `children` (for example `FieldBox`); that existing
element becomes the target boundary, preserving its grid span, padding and border.
Without `asChild`, the component supplies a plain container. Text or a fragment
is not a valid `asChild` container and rejects with `actions.props`.

The target inherits the container's radius, the surrounding action scope's
hover/pressed shadow tokens and shared mandatory focus geometry. Feedback is on
the container action, not the native field. Its fixed layering and hit-test CSS
belongs to the [action construction contract](../../contracts/src/design/action-styles.ts).
The app owns what activation does; no callback, panel destination or content is
saved as design settings. Blank names, missing callbacks and arbitrary inline
styles use the existing safe action errors.

The catalogue's Text Field examples attach it to their outer `FieldBox`.
Click a sample heading or its padding to inspect settings; click the input to
edit or select text normally. Disabled fields remain disabled, while their
container can still be inspected. The existing action inspector separately
marks its visual-only specimen inert; `ActionTarget` does not impose that on
other consumers. [Action tests](../../tests/actions.test.tsx) cover the
sibling-button structure, existing-container composition and admission; the focused case in
[controls tests](../../../../apps/design-system-authoring/frontend/tests/controls.spec.ts)
covers pointer/keyboard inspection, native gallery editing and text selection.

### Existing action appearance

Optional `restInset` adds a normal-state inset edge: for example,
`{...defaultActionPolicy,restInset:2}` draws a 2px stroke inside the button,
matching that button's text colour unless a palette role is selected. Set
`colours:{rest:{primary:{inset:'border.control'}}}` to give primary buttons
an independent edge colour. Valid widths are 0–4 CSS
pixels; omission or zero disables it, preserving older policies/ZIPs. The stroke
composes with normal elevation shadows without changing layout or the outer
border. Hover/pressed/processing retain their separately configured feedback.
In Controls, click a button and enable **Appearance → Default inset edge**;
its width slider and **Inset edge colour** picker appear only while enabled.
Choose a role from the design palette, or **Match text colour** to clear the
override. Selections follow theme changes and apply to the matching variant.
**Save to design** persists it
with the action policy, and named ZIP exports retain the setting.

`ActionPolicy` is a complete `kanbien.actions/v1` record. `validateActions`
checks it; `defaultActionPolicy` provides a starting point. `actionDensities` and
`ActionDensity` name comfortable/compact. Optional `hover` defaults to `standard`
when omitted, so existing policies remain valid. `actionHoverTypes` and
`ActionHover` expose standard (primary colour change plus underline), underline,
outline (inset stroke), lift (offset plus shadow), and none. These exports are implemented in the
[pure policy](../../contracts/src/design/action-policy.ts), not this component folder. The build-time
[schema entry](../../01.tokens/schema/actions.schema.ts) re-exports that contract;
browser code never imports the build-time schema folder.

Three more optional policy fields configure state appearance without changing
behaviour. Their public arrays/types also come from the pure policy:

- `unavailable`: `muted` (default), `outline`, or `preserve` (original variant
  colours). `actionUnavailableTypes` / `ActionUnavailable` describe these values.
  Outlined uses a raised surface and dotted border; other disabled looks retain
  a dashed border. None reduces whole-button opacity or permits activation.
- `processing`: `spinner` (default), `dots`, `bar`, `double-ring`, `orbit`,
  `bounce` (bouncing dots), or `equalizer` (four bars).
  `actionProcessingTypes` / `ActionProcessing` select the decorative indicator.
  Dots and bar pulse; the bar is indeterminate, not a percentage-complete display.
  The extra designs use the same size, duration, animation and reduced-motion
  controls. All remain decorative and inherit the button's text colour.
- `pressed`: `inset` (default), `depress` (push down), `colour`, or `none`.
  `actionPressedTypes` / `ActionPressed` select transient CSS `:active` feedback.
  Enabled actions use the primary active background/foreground pair while held;
  inset and depress add an inset edge, and depress adds a small downward offset.
  None retains the applicable hover look without extra pressed feedback.

Omitted fields preserve old policies. Explicit unknown, null or undefined values
are rejected with `actions.policy`. For example, spread `defaultActionPolicy`
and set `processing:'dots', unavailable:'outline', pressed:'depress'` to try all
three. All choices compile to complete scoped builder variables.

For combinations, optional `hoverEffects` and `pressedEffects` replace the
corresponding preset's effects. Each is an `ActionInteraction` record containing
`colour` (boolean), `underline` and `outline` (0–4px), `shadow` (0–8px downward
offset), and `movement` (−4–4px vertical offset). Zero disables a numeric effect.
For example, `hoverEffects:{colour:true, underline:1, outline:2, shadow:4,
movement:-2}` combines colour, an underline, inset edge, shadow and upward movement.
Inset and outer shadows compose into one CSS declaration, not competing rules.
Custom colour effects use the semantic primary hover/active foreground-background
pair for all variants. No arbitrary HEX, opacity or unbounded CSS is accepted.

`resolveActionInteraction(policy, 'hover' | 'pressed')`, implemented in the pure
policy file, returns frozen explicit effects or expands the selected preset for
editing. Delete the relevant effects field to return to its preset. Custom
pressed effects replace hover effects while held, then hover resumes on release.

Optional `unavailableDetails` (`ActionUnavailableDetails`) combines the chosen
surface preset with `border` (dashed/dotted/solid) and `width` (1–4px).
Optional `processingDetails` (`ActionProcessingDetails`) combines the selected
indicator with `size` (0.75–1.5×), `duration` (0.6–3 seconds per animation cycle),
`animated` (boolean) and an inset `outline` (0–4px). Reduced-motion preferences
override animation and movement even when enabled here. These are bounded
appearance controls, not changes to loading completion or disabled behaviour.
Detail records require all their fields, reject unknown keys/nonfinite numbers,
and are detached/frozen by validation. Omission uses the existing preset values;
even nested scopes emit a complete variable map rather than inheriting effects.

Optional `colours` (`ActionColours`) selects semantic colour roles per state and
variant. The pure [action-colours.ts](../../contracts/src/design/action-colours.ts) validates this
record. `actionColourStates` / `ActionColourState` name rest (normal), hover,
pressed, unavailable and processing; `actionColourParts` / `ActionColourPart`
name surface, text, border and inset. `ActionColourVariant` is primary/secondary/quiet.
For a separate pressed edge, use
`colours:{pressed:{primary:{inset:'accent.background'}}}`. The inset role colours
the normal/hover/pressed/processing inset stroke, not its text, outer border or
elevation shadow. Omission follows the button's text colour. It does not enable
an edge when that state's outline effect is disabled. The preview exposes the
Inset edge picker only for states with that feedback, and preset ZIPs retain it.
For example, add `colours:{rest:{primary:{surface:'accent.background',
text:'accent.foreground',border:'border.control'}}}` to the existing policy.
The compiler produces references such as `var(--ds-colour-accent-background)`;
ColourScope resolves them from the current theme. It stores role identities,
never the previewed HEX values. Existing policies keep their defaults.

Missing mappings use the existing state appearance; all60 mapping variables
are emitted, with missing values reset to CSS fallbacks so nested scopes isolate.
State-specific colours override preset/effect colour changes. Processing and
unavailable mappings take precedence over hover/pressed. A normal text/border
choice carries into hover unless overridden; default hover/pressed surfaces still
use their selected effect/preset. Delete a part or variant mapping to reset it.
Unknown roles/parts/states/variants, raw HEX/CSS and explicit undefined reject
with `actions.policy`. Role membership alone does not approve a text/surface pair.

Inside ColourScope, ActionsScope resolves the effective surface and text together
for every variant's normal, hover, pressed, unavailable and processing state.
The preferred text role is retained at a contrast ratio of at least4.5:1. Below
that, the builder selects the first passing foreground from the current theme's
text/action/banner/accent roles, then black or white if no palette ink passes.
For example, surface.page is light text in Default but dark text in Dark; it
cannot safely be reused on a dark button without this pairing step. The stored
role, preset JSON, palette roles, border and independently selected inset colour
do not change. Theme changes recalculate the foreground before rendering.
Native and editable specimens use the same state variables; hover is not disabled.

The pure [action-paint.ts](../../contracts/src/design/action-paint.ts) owns that pairing. An opaque
button fill is the contrast background; a transparent quiet action uses the
scoped page surface. Custom underlays, images and gradients still require their
own contrast review. Put ColourScope outside ActionsScope so the action builder
receives the current resolved theme. Without resolved theme data, compiled
variables retain their theme-relative references but cannot certify contrast.

Pressed is not selected/toggled state and never sets `aria-pressed`. Native CSS
activation handles pointer hold and browser keyboard activation (Space on a
button); release restores the resting/hover look. It is not a fake delay after
clicking. Product code still decides whether activation starts real processing.

```tsx
import {ActionsScope, defaultActionPolicy} from '@kanbien/design-system';

<ActionsScope policy={{...defaultActionPolicy, radius:'0rem', density:'compact', hover:'outline'}}>
  {/* The same Button and Link components; no design-specific forks. */}
</ActionsScope>
```

`radius` accepts 0–2rem, `borderWidth` accepts .0625–.1875rem (write a leading zero,
for example `0.125rem`), and density is a closed enum. Unknown keys, partial
policies, CSS expressions and out-of-range values fail with fixed
`LayoutInputError` codes; rejected input is not included in the message.

The pure [actions.ts](../../contracts/src/design/actions.ts) implements:

- `actionVariables(policy, roles?)`: validates and returns a complete frozen CSS-variable
  map. For compact density, small/medium/large minima are 2/2.5/3rem; comfortable
  uses 2.25/2.75/3.25rem. Controls may grow to fit wrapped text.
- `ActionTokenName`: the TypeScript union of the generated variable names.
- `compileActions(policy, roles?)`: the same map serialized as a deterministic CSS
  declaration body. A product build can wrap it in its owned design selector.
  It writes no files and accepts no arbitrary selector.

For either function, optional `roles` is the complete28-role opaque HEX map
returned by `resolveRuntimeColours`. Supplying it enables the same foreground
guard used by ActionsScope; missing/unknown roles or invalid HEX reject with
ColourInputError. Leaving it out preserves theme-relative CSS references.
The existing [colour API](../../colour/README.md) explains the role resolver;
its leaf HEX/contrast implementation is shared, not a second colour formula.

The compiler entry re-exports those functions through
[resolveActions.ts](../../02.resolvers/resolveActions.ts).
[ActionsScope](../../04.providers/ActionsScope.tsx) validates and applies the map
synchronously at a scope boundary. Nested scopes emit every variable; values
cannot accidentally leak from their parent. Its policy prop is useful for local
authoring; products can precompile the same values rather than load raw tokens.
An explicit scope overrides inherited compiled geometry, including when using
its default policy; omit that scope when intentionally inheriting product CSS.

There is no new product-source schema or automatic saved-geometry registry in
this slice. Current Controls-page choices are local experiments; the
[named preset ZIP](../../bundles/README.md) can carry their geometry and colours
between apps without writing product sources. Mapping shape to spectra is not
yet implemented.

## Behaviour and implementation boundaries

Optional `shadows` maps rest/hover/pressed to the shared preset IDs. These
references compose with existing state outline/shadow effects. A missing hover
or pressed assignment falls back to the rest elevation; omission of all three
preserves previous action appearance. Use the surrounding
[ShadowScope and shadow policy](../../README.md#shared-shadows) to define lighting.
Explicit `none` removes that elevation layer; independent hard shadow or inset
effects can still be enabled in the state configuration.

[Native primitives](../../05.primitives/Action/Action.tsx) own button/anchor
semantics, loading activation suppression and URL checks. The
[pattern CSS](../../06.patterns/actions/actions.css) maps sizes, variants and
states to builder variables, existing semantic colour roles and the readable
helper font. Colours remain under ColourScope; shape never changes behaviour.

Disabled buttons use native `disabled` and leave keyboard tab order. Busy buttons
retain focus, expose `aria-busy`/`aria-disabled`, and block repeated click/keyboard
activation. They do not automatically submit, finish or announce completion:
the app must change `loading` and supply a status region for the operation.
Visible labels remain stable while a decorative spinner appears. Reduced-motion
users get a static processing indicator and no hover/pressed translation. Hover treatments only apply
to enabled, non-busy actions; choosing none does not remove keyboard focus or
pressed feedback. Ordinary inline links keep their link-specific hover treatment.
Focus uses the selected focus role; forced-colour
mode uses system colours. Ordinary buttons activate with Enter/Space; anchors
retain normal link behaviour. Do not nest interactive elements in labels/icons.

The Controls page (retired app example)
demonstrates icons before/after text, icon-only variants, hover treatments, saved
fonts/colours and geometry. Its radius slider spans 0–2rem in 0.0625rem steps. The
Showcase (retired app example)
uses native action-shaped links and an actual Clear notes button.

## Proof and remaining review

[Contract tests](../../tests/actions.test.tsx) cover policy bounds, deterministic
generation, nesting, names, unsafe inputs and native markup.
[Type fixtures](../../tests/actions-types.test.tsx) reject unsupported public props.
Browser cases (retired app example)
exercise keyboard/busy/disabled states, saved design consumption, themes, scans,
geometry and narrow enlarged text. Existing package/boundary/browser commands
include these tests; no extra dependency or exhaustive font matrix is needed.

The [accessibility standard](../../../../.agentic/03.product/design/standards/accessibility.v1.md)
and [component rule pack](../../../../docs/03.product/rule-packs/design-system/add-design-system-component.yml)
govern this API. Browser screenshots are review evidence, not approved regression
baselines. Human visual/assistive-technology review, actual browser zoom and other
browsers remain separate; passing checks is not an accessibility certification.
