# Browser-independent design rules

A saved panel must mean the same thing in an editor, a server and a consuming app.
This nested workspace holds that shared meaning without importing React, CSS,
browser storage, catalogue data or a provider adapter. It remains inside the
design-system owner, not a second rulebook maintained by the authoring app.

## Layout

- `src/foundations/`: shared spacing, colour-role, geometry and error vocabulary.
  Original renderer imports forward to these same definitions.
- `src/capability.ts`: serialisable capability/setting description types.
- `src/surfaces-and-spaces/panel/policy.ts`: panel types, approved choices/ranges
  and the baseline. Future component families get their own directories.
- `validation.ts` beside it: the single panel checker, field issues and override
  resolution. No browser or server-specific copy exists.
- `capability.ts` beside it: the discoverable panel description built from those
  choices/ranges. The family's `index.ts` only forwards exports.
- `src/publication.ts`: bounded design identity, explicit selected version and
  the published panel document contract.
- `src/index.ts`: public forwarding entry. `package.json` exposes the root,
  `foundations` and `panel` entries. `tsconfig.json` checks source/tests.

## Using the exports

`validatePanelPolicy(completePolicy)` checks every required panel field and returns
a detached frozen value. On failure `PanelPolicyError` supplies Core validation
issues with a field path, stable code, message key and safe default explanation.
It still extends `LayoutInputError`, preserving existing renderer error handling.
The concrete legacy `shadow` input is admitted then removed; it is not editable.

`panelOverrides({width: 'quarter'})` validates and retains only supplied settings.
`resolvePanelOverrides` fills omissions from `defaultSidePanelPolicy` before the
same checker runs. `panelBaselineReference` names/version-controls that baseline.
`PanelOverrides` and `SidePanelPolicy` describe partial and resolved settings.
The panel choice arrays, range and policy types are shared by the description,
editor and renderer; `panelCapability` explains editable fields and invariants.
`CapabilitySetting` and the other description types define that discovery format.

```ts
import {panelOverrides, resolvePanelOverrides} from '@kanbien/design-system-contracts/panel';
const stored = panelOverrides({width: 'quarter'}); // {width: 'quarter'}
const rendered = resolvePanelOverrides(stored);   // quarter plus governed defaults
```

For example, `mobile: {mode: 'fullscreen-overlay', height: 'content'}` is rejected
at `['mobile', 'height']`: fullscreen must fill the viewport. Invalid submitted
values are not copied into explanations.

`designIdentifier`, `designScope` and `designVersion` check bounded identities.
`validateDesignSelection` checks the three-field `DesignSelection` declaration.
`validatePublishedDesign` checks `PublishedDesign`: schema/capability/baseline
versions, identity and authored settings. `resolvePublishedPanel(selection, doc)`
also rejects a different scope, design or version before resolving settings.
These functions do not fetch, authenticate, save, publish or render anything.

The foundation exports are the existing `colourRoles`/`colourVariable` and types,
spacing roles/steps/multipliers and types, panel-width and shadow choices,
tone-step range, and `LayoutInputError`. Their values were moved, not redesigned.
Detailed visual behavior remains in [the design-system guide](../README.md).

Fixed construction rules now also have pure contract producers. The
[construction guide](src/design/styles/README.md) explains their public exports,
generated CSS, editable-token connection and verification limits. These are
build-time stylesheet producers, not CSS imports, an arbitrary-style editor or
new saved settings. Existing policy validation remains the authoring boundary.

[Contract tests](tests/panel.test.ts) exercise admission, omission, safe field
feedback and version mismatch. Existing renderer tests also prove the descriptor
and renderer reach the same checker. The strict Node workspace build proves this
workspace can be consumed server-side without introducing React or weakening
packaging rules. That original migration covered the panel family; subsequent
contracts are described separately below.

## Shared control sizing

A toolbar may need its buttons, selects and text fields to use the same size.
The foundation now describes that size once, including its text and indicators,
rather than asking each control to invent matching dimensions. The shared button
and field families now consume it through a DOM-free `ControlSizingScope`, the
common `controlSize` prop, or the selected document's optional `controlSizing`
foundation. Unconfigured standalone controls retain their existing sizing. Top
nav and Secondary nav now establish their own shared size, editable on Navigation.

[`src/foundations/control-sizing.ts`](src/foundations/control-sizing.ts) implements
the definitions and checking below. The existing `foundations` entry re-exports
them; no extra contract package entry or persistence table is introduced. The
React provider lives in the rendering package, not in these browser-independent
contracts.

- `controlSizes` / `ControlSize`: the frozen `small`, `medium`, `large` choices
  and their TypeScript type.
- `controlSizeSelections` / `ControlSizeSelection`: those choices plus `inherit`.
  A component may inherit; the policy's `defaultSize` must be a concrete size.
- `controlSizingRanges` / `ControlSizeMetrics`: the allowed metric ranges and
  checked metric shape. Height, font size, padding and icon/choice dimensions are
  numbers in rem (relative to the root font size); `lineHeight` is a unitless
  multiplier of font size. No pixels, CSS expressions or arbitrary strings enter
  this contract. The ranges are frozen at their owning definition.
- `ControlSizingPolicy` / `defaultControlSizingPolicy`: a complete default-size
  choice and three coordinated presets. The deeply frozen baseline uses the
  existing comfortable button heights of 2.25, 2.75 and 3.25rem and font sizes of
  .875, 1 and 1.125rem. Text, padding and glyph metrics are coordinated, not a
  visual transform applied after layout.
- `validateControlSizeSelection(value)`: checks an explicit/inherited selection.
  Its optional path argument lets a calling contract identify the setting.
- `validateControlSizingPolicy(value)`: requires the complete closed shape,
  validates each choice and finite metric against its owner range, and returns
  detached, frozen presets. It also rejects text/indicators plus vertical padding
  that exceed the nominated height. This check does not establish that future
  rendered borders, insets, enlarged text or focus indicators fit; that requires
  the later control integration and browser proof.
- `resolveControlSizing(selection, inherited, policy)` / `ResolvedControlSizing`:
  checks all inputs, then returns `{size, metrics}` using explicit selection,
  otherwise the supplied parent size, otherwise `policy.defaultSize`. Omitted
  arguments use `inherit`, `inherit` and the shared baseline respectively. The
  caller passes its nearest resolved parent; the function never searches a DOM.
- `controlSizingVariables(resolved)` converts a checked resolution to shared CSS
  variables. `controlSizingRecipe` owns its fixed border-box sizing requirement;
  controls do not add their own dimensional constants.

For example, this is consumer code, not an automatically installed size scope:

```ts
import {resolveControlSizing} from '@kanbien/design-system-contracts/foundations';
const toolbar = resolveControlSizing('small');
const field = resolveControlSizing('inherit', toolbar.size);
// field.size === 'small'; field.metrics.height === 2.25;
// field.metrics.fontSize === .875; field.metrics.paddingBlock === .25.
const exception = resolveControlSizing('large', toolbar.size);
// exception.size === 'large': the explicit selection wins.
```

Direct validation uses the existing `PresentationPolicyError` and safe field
issues. For example, an unsupported default produces a `design.presentation.choice`
issue at `['controlSizing', 'defaultSize']`; rejected values are not copied into
the message. Missing keys, extra keys, nonnumeric/range errors and impossible
content height retain their distinct existing presentation-issue reasons.

[`src/design/settings.ts`](src/design/settings.ts) now accepts optional
`DesignSettings.controlSizing`, delegating to this same checker. Complete
settings validation retains the existing `design.settings` error boundary.
Omission remains omission; older documents are not filled or rewritten. A
supplied policy survives saved-snapshot capture, ZIP export/import and published
design-system admission using their existing whole-document paths. These
functions do not write or publish anything themselves.

The focused cases in [the existing bundle tests](../tests/bundles.test.tsx) cover
all size/parent/default combinations, exact baselines, detached/frozen output,
safe rejection, old-document omission and those document roundtrips. Field-size
mapping remains at [the fields contract owner](src/design/fields.ts):
`applyFieldControlSizing` supplies omitted physical metrics, preserving authored
numeric overrides; `fieldControlSizingVariables` includes owned borders/insets
inside the nominated single-row height. Oversized explicit text/padding may grow
the control rather than being clipped. These helpers consume checked policies
and sizing results; they are not a second admission path.

### Connecting controls to the shared size

Consumer code imports React components from `@kanbien/design-system`:

```tsx
<ControlSizingScope size="small">
  <Button>Save</Button>
  <SimpleSelect label="Theme" presentation="inline" options={themes}/>
  <TextInput label="Search"/>
  <Checkbox label="Include archived"/>
  <Button controlSize="large">Explicit exception</Button>
</ControlSizingScope>
```

Here `themes` is application-supplied option data. All inherited controls follow
small; the last button explicitly chooses large. The same scope covers icon
buttons, links, text areas, native selects, thumbnail selects, radio groups and
both multi-select presentations, including their shared checkbox rows. Text
areas retain rows/resize/grow rules rather than becoming single-line boxes.

[`ControlSizingScope`](../04.providers/ControlSizingScope.tsx) adds context, not a
DOM element, background or scroll container. `ControlSizingScopeProps` accepts a
size, optional complete policy, and children; it does not accept arbitrary CSS.
An explicit `controlSize` wins over an inherited size. Existing button/link
`size` is an explicit fallback when no `controlSize` is supplied. Outside an
active scope or saved foundation, existing `size` and field policies keep their
legacy behavior. Saved numeric field overrides still win over supplied preset
metrics; nondefault field inline padding is retained too.

With `DesignSettings.controlSizing` present, controls use its default and presets
without requiring a local scope. A new `DesignSettingsScope`, even with null
settings, isolates surrounding size inheritance. Native field nodes are kept
when per-control choices appear/disappear, preserving value and focus.

The [field unit cases](../tests/fields.test.tsx) cover the family wiring, overrides
and inset calculation. One focused [independent browser case](../../../apps/design-system-authoring/frontend/tests/controls.spec.ts)
checks actual heights/fonts at all three sizes and a changed foundation, square
icon buttons, choice hit areas, text-area growth, native input identity, focus,
keyboard selection and multi-select form values. That bounded observation is not
full browser/assistive-technology coverage or accessibility conformance.

### Navigation settings

[`TopNavPolicy`](src/navigation/top-nav-policy.ts) and
[`SecondaryNavPolicy`](src/navigation/secondary-nav.ts) accept optional
`controlSize`: `inherit`, `small`, `medium` or `large`. Their checkers delegate to
the same foundation choice validator. On Navigation, select the component and
use **Control sizing → Control size**. The choice changes the working design;
ordinary Save and Publish remain explicit user actions.

Both components establish a `ControlSizingScope` around their content. Top nav's
links, overflow selector and accessory controls consume it; Secondary nav's slot
controls do too. Their sizes are independent. Inherit uses a surrounding size
if present, otherwise the selected document's default, otherwise the shared
medium baseline. The catalogue's Menu, Save, Publish and settings buttons no
longer supply a conflicting explicit small size.

Secondary nav's new `control` allocation unit measures the same shared height,
including custom presets. Columns may widen to fit their labels without making
the controls taller. Existing saved `action-small`, `action-medium` and
`action-large` column sources remain accepted: the
`resolveSecondaryNavControlSize` function reads their named size only when
`controlSize` is omitted. `resolveSecondaryNavAllocation` maps those sources to
the shared control measurement. An explicit size, including inherit, wins.
Spacing-based column sources retain their independent column measurements.
These read-time rules do not rewrite stored rows or change the 24-slice content
assignments. Other standalone allocation consumers keep their previous action
unit behavior. No new CSS measurement constants or persistence path is added.

The navigation case in [bundle tests](../tests/bundles.test.tsx) covers saved
roundtrips, inherited and legacy choices, actual component markup and rejected
selections. The focused navigation case in [browser tests](../../../apps/design-system-authoring/frontend/tests/controls.spec.ts)
checks actual heights/fonts, square controls, changed presets, independent nav
sizes, dropdown keyboard/focus and overflow switching. It does not establish
full browser/assistive-technology or physical-trackpad coverage.
