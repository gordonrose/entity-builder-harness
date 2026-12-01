<!-- agentic-artifact:
schema: agentic-artifact/v3
id: product.design.fields.readme
version: 2
status: active
created_on: "2026-11-15"
updated_on: "2026-11-27"
layer: 03.product
domain: design-fields
disciplines: [frontend, architecture]
kind: readme
purpose: Explain text and selection fields, shared appearance policy and explicit preview saves.
portability: {class: source-only, targets: []}
used_by:
- id: product.design.package.readme
  path: packages/design-system/README.md
-->

# Form fields

Application retirement (2026-11-22): brochure/preview consumer examples and their
browser results below are historical. Those apps have been removed; the shared
APIs, catalogue data and package-level tests remain.

Use these controls when someone needs to enter text or make a choice.
A visible label identifies the field; helper text gives instructions; an error
explains what needs correcting. Appearance comes from the same design palette
and helper typography as other controls, but field geometry is independent of
buttons. Components never submit, validate business data or save entered values.

## Use in an application

Import the public stylesheet once in the browser bootstrap. Inside the product's
existing design and colour scopes, illustrative application code is:

```tsx
import {FieldsScope, TextInput, TextArea} from '@kanbien/design-system';

<FieldsScope>
  <TextInput
    id="project-name"
    label="Project name"
    name="projectName"
    required
    helperText="Give the work a short, recognisable name."
    error={nameError}
    value={name}
    onChange={event => setName(event.target.value)}
  />
  <TextArea label="Description" name="description" rows={4} />
</FieldsScope>
```

The application supplies `name`, `setName` and `nameError`. It decides when
validation runs and whether to submit. For example, after a failed submission,
passing `nameError="Enter a project name."` produces `aria-invalid="true"`
and a visible `Error: Enter a project name.` paragraph. With the ID above,
helper and error IDs are `project-name-help` and `project-name-error`; both
are referenced by the input's `aria-describedby`. An existing external
description is retained before those references. Set error to undefined after
correction; do not use an empty string as an error.

## Files and public API

Each control has its own file: [TextInput.tsx](TextInput.tsx), [TextArea.tsx](TextArea.tsx),
[Checkbox.tsx](Checkbox.tsx), [Select.tsx](Select.tsx), [RadioGroup.tsx](RadioGroup.tsx),
[SimpleSelect.tsx](SimpleSelect.tsx), [MultiSelect.tsx](MultiSelect.tsx) and [Slider.tsx](Slider.tsx).
Shared label/message/option checks live in [fieldHelpers.ts](fieldHelpers.ts).

`TextInput` / `TextInputProps` and `TextArea` / `TextAreaProps` Both require a nonblank string label and accept
optional nonblank helperText/error strings. An omitted ID uses React's unique ID.
Native props include name, required, disabled, readOnly, placeholder, controlled
value/onChange, defaultValue, autocomplete and React19 refs. TextInput supports
text (default), email, URL, telephone, search and password types; it is not a
checkbox, file picker, number or date control. TextArea defaults to four rows,
accepts integer rows 1–40 and can be resized vertically.

The same file also implements these public selection controls:

- `Checkbox` / `CheckboxProps`: one independent native checkbox, with required
  visible label, checked/onChange or defaultChecked, name/value, required,
  disabled and an input ref. Clicking the label or pressing Space toggles it.
  A checked value and a defaultChecked value cannot both be supplied. Mixed/
  indeterminate checkboxes and read-only checkboxes are not implemented.
- `RadioGroup` / `RadioGroupProps`: a native fieldset/legend with one shared
  required `name`. Supply options and optionally value/onValueChange or
  defaultValue. A controlled value takes precedence only when supplied; otherwise
  the browser owns selection. Tab enters the group and arrows move among enabled
  options. Native required/disabled semantics and individual disabled options
  remain intact. A ref targets the fieldset. There is no invented read-only mode.
- `Select` / `SelectProps`: a labelled native single-choice select with options,
  value/onChange or defaultValue, required/disabled, name and a select ref. The
  browser owns popup interaction and keyboard behaviour. Native customizable
  select support enables styled open menus; otherwise the native popup remains.
  Search, multiple selection, custom JavaScript popup behaviour, size and readOnly
  are not supported. Native fallback appearance varies by OS/browser.
- `FieldOption`: shared option data: string value, nonblank string label and
  optional boolean disabled, description/group strings and a closed icon ID
  (lock, team, globe, spark or folder). Description/group must be nonblank and
  at most300 characters. Radio descriptions are associated with their input,
  separate from its accessible name. Select groups become native optgroups;
  descriptions/icons enrich supporting pickers, not selected values. Values
  must be unique; lists contain1–100 options,
  values are at most200 characters and labels at most300. Radio values cannot
  be blank. A select can include an empty value for an explicit prompt. Unknown
  option properties reject, rather than becoming arbitrary HTML attributes.

Illustrative controlled application use (the app owns the three state values
and setters):

```tsx
import {Checkbox, RadioGroup, Select} from '@kanbien/design-system';

<Checkbox label="Send updates" checked={updates}
  onChange={event => setUpdates(event.currentTarget.checked)} />
<RadioGroup label="Working style" name="workingStyle" value={workingStyle}
  onValueChange={setWorkingStyle}
  options={[{value:'solo',label:'On my own'},{value:'team',label:'With a team'}]} />
<Select label="Visibility" value={visibility}
  onChange={event => setVisibility(event.currentTarget.value)}
  options={[{value:'private',label:'Only me'},{value:'team',label:'My team'}]} />
```

RadioGroup puts its visible group name in a legend, generates unique input/label
IDs and associates helper/error messages with both group and options. Checkbox
and Select use the same ID/description/error contract as text fields. Changing
the controlled value does not submit. The app decides whether and how to handle
a selected value. Supplying controlled and default values together, a value absent
from options (apart from an empty unselected radio group), missing labels/name,
duplicate values, unsupported native escapes or malformed options fails with
fields.props. Use an actual empty-valued option for a required select prompt.

Labels retain their accessible names; the optional in-field presentation can
visually yield to placeholder text or float into the border as described below.
The components own aria-invalid from the error prop; direct aria-label,
aria-labelledby and aria-invalid overrides are not supported. Arbitrary inline
style, raw HTML and children are rejected with the fixed fields.props error.
Disabled fields retain native disabled behaviour; read-only values remain
focusable/selectable. Native browser required/type constraints are not replaced
by a form framework. When opting out of native validation, the app must supply
its error explanation and focus/announcement behaviour.

Supporting responsibilities:

- [TextControl.tsx](../../05.primitives/TextControl/TextControl.tsx) implements
  internal NativeTextInput/NativeTextArea and native element/escape checking.
  These primitives are not additional public package exports.
- [SelectionControl.tsx](../../05.primitives/SelectionControl/SelectionControl.tsx)
  implements internal NativeChoice and NativeSelect. Both primitive families
  reuse [fieldProps.ts](../../05.primitives/fieldProps.ts) for native escape checks.
- [FieldFrame.tsx](../../06.patterns/fields/FieldFrame.tsx) is the internal shared
  label/helper/error structure. It registers its own frame/body refs with
  [FieldSizing.ts](../../06.patterns/fields/FieldSizing.ts), the internal sizing
  pattern. TextArea supplies only its native control ref and an allocation-change
  notification for auto-grow; it never discovers or resizes ancestors.
  FieldBox explicitly supplies its own box ref and the grid allocation ref
  through FieldBoxSizingContext. The sizing pattern fits those registered nodes
  using layout pixels, keeping manual resize separate from text auto-grow.
  Without FieldBox it fits only the field's own frame and merely measures the
  containing allocation. Neither helper is a new public package API.
  [fields.css](../../06.patterns/fields/fields.css)
  consumes generated builder variables, semantic colours and helper typography.
  [constructions.css](../../06.patterns/fields/constructions.css) implements
  layered indicators, row/card/tile/segment composition and native picker styling.
- [fields.ts](../../contracts/src/design/fields.ts) implements FieldPolicy, defaultFieldPolicy,
  validateFields, fieldVariables, compileFields, fieldStates / FieldState and
  fieldColourParts / FieldColourPart. These are re-exported by the package root,
  not reimplemented in this folder. The same owner also exports FieldAppearance,
  fieldKinds / FieldKind, fieldSizeRanges / FieldSize, fieldMotionParts /
  FieldMotionPart, fieldMotionEffects / FieldMotion / FieldMotionEffect,
  fieldMotionEffectsOf, fieldIndicatorShapes / FieldIndicators and
  resolveFieldAppearance, plus fieldAnatomies / FieldAnatomy for structural choices.
  The effect helper reads a validated legacy singular
  effect or new effect list; the shape registry lists each control's vocabulary.
- [field-symbols.ts](../../contracts/src/design/field-symbols.ts) owns one private closed geometry map
  used by both mask generation and actual drawn SVGs. Only known paths and validated stroke sizes enter
  its output; it does not accept uploaded SVG or export a second icon API.
- [FieldsScope.tsx](../../04.providers/FieldsScope.tsx) implements FieldsScope.
  It applies a complete validated policy synchronously; no catalogue JSON,
  remote fonts or storage is read by a component.
  Internal [fieldContext.ts](../../04.providers/fieldContext.ts) supplies each
  field kind's variables to the shared frame or radio fieldset. It is not a
  second public policy/provider API.

## Configuring appearance

FieldPolicy is a closed `kanbien.fields/v1` record. Its required fields are:

- radius: literal 0–2rem; default 0.375rem.
- borderWidth: literal 0.0625–0.1875rem; default 0.0625rem.
- paddingInline: literal 0.5–2rem; default 0.875rem.
- density: comfortable (default) or compact. Comfortable uses minimum height
  2.75rem and block padding 0.75rem; compact uses 2.5rem and 0.5rem. Height can grow.
- focusWidth: finite 2–4 CSS pixels; default 2. Focus cannot be disabled by policy.

Optional colours maps rest, hover, focus, active, invalid, disabled, readOnly or checked
to surface, text, border, placeholder, label, helper, error, indicator, innerRing, chevron and
focusRing semantic roles. Placeholder applies to text controls, indicator to
choices, innerRing to the optional radio ring, chevron to native selects, and
focusRing to normal/focus paint. For example:

```tsx
import {defaultFieldPolicy, FieldsScope, TextInput} from '@kanbien/design-system';

const policy = {
  ...defaultFieldPolicy,
  radius: '1rem',
  colours: {rest: {surface: 'surface.page' as const}}
};
<FieldsScope policy={policy}><TextInput label="Name" /></FieldsScope>;
```

validateFields returns a detached frozen record; unknown fields, explicit
undefined/null optional colours, raw HEX, CSS expressions and invalid units or
bounds fail with fields.policy, without echoing rejected values. fieldVariables
returns the complete frozen builder map; compileFields returns its deterministic
CSS declaration body, not a selector or a file write. Missing state colour roles
reset to CSS fallbacks, preventing a nested scope inheriting another policy.
An outer scope can inherit portable settings.fields; nested FieldsScope or
settings="local" applies its own complete policy. Without a scope, shared CSS
fallbacks provide the same baseline.

Normal fields use raised surface, primary text, control border and secondary
placeholder roles. Read-only/disabled use the section surface; invalid uses
the error-foreground border. Active means focus engaged in an editable field,
not a pressed mouse button. It lasts through typing and pointer release, and
ends on blur. Active inherits Focus role/step settings unless explicitly
overridden, then resting defaults. The separate focus.ring outline remains,
including on an invalid field. Disabled and read-only retain their own paint;
error text remains present independently of focus or colour.
No style setting changes required/read-only/disabled behaviour. Existing semantic
role contrast checks do not establish that every custom cross-role combination
is readable; selected combinations need review.

Optional `elements` contains overrides keyed by text, textarea, checkbox, radio
or select. Its FieldAppearance entries accept the same geometry, colours, sizes
motion, indicators, radioRing and anatomy as the shared defaults, but cannot contain schema or more elements.
`resolveFieldAppearance(policy, kind)` validates and merges one kind over the
shared policy, including individual state/part colours and size/motion entries.
Anatomy entries merge by key as well.
`fieldVariables(policy, kind)` and `compileFields(policy, kind)` emit that same
complete result; omit kind for shared values. FieldsScope and the shared frame
apply this automatically, so future apps need no inspector-specific CSS.

For example, this illustrative policy makes checkbox labels larger and animates
their indicators without changing text inputs or radio groups:

```tsx
const policy = {
  ...defaultFieldPolicy,
  elements: {checkbox: {
    sizes: {choice: 2, indicator: 0.5, label: 1.25},
    indicators: {checkbox: 'cross' as const},
    colours: {checked: {indicator: 'action.primary.foreground' as const}},
    motion: {indicator: {effects: ['lift', 'grow'] as const,
      lift: 0.125, scale: 1.1, duration: 200, easing: 'ease-out' as const}}
  }}
};
```

The checkbox is2rem wide; its label is1.25 times the field typography size and
its indicator size is0.5 times the checkbox size. `sizes` supports controlText,
label, placeholder, helper and error (0.75–2 times field text size); choice (1–3rem); indicator (0.25–0.75 times
choice); gap/optionGap/paddingBlock (0–2rem); minHeight (2–6rem). Height is a
minimum, not clipping. fieldSizeRanges publishes those bounds/defaults; omitted
minHeight/paddingBlock follow density. Placeholder size is independent of entered
text size: the builder compensates for the input's own size multiplier.
Clickable choice labels
still provide a minimum2.75rem target even with a smaller indicator.

`indicators` selects the inner symbols, independently of outer control styling:
checkbox uses tick (default), cross, dash or square; radio uses dot (default), ring
or diamond; select uses chevron (default), triangle or plus. fieldIndicatorShapes
publishes these closed choices; FieldIndicators is their type. Radios default to
a circular outer control; graphic constructions may use brackets or stamped frames.
The indicator colour role
paints checkbox/radio marks; chevron paints the select symbol, with state overrides
and text-role fallbacks. indicatorStroke/chevronStroke are0.0625–0.25rem (default
0.125rem); chevron size is0.5–2rem (default1rem). Stroke affects outlined shapes,
not solid dot/square/diamond/triangle. Masks stay inside the symbol's size box;
very thick strokes can fill that box. The inspector hides inapplicable controls.

An optional `radioRing: true` adds a separate circular stroke inside the outer
radio border, visible whether selected or not. It is off when omitted; an
explicit false in elements.radio overrides a shared true. This is distinct from
`indicators.radio: 'ring'`, which changes only the selected mark's shape.
The existing dot/mark remains in the centre. `sizes.innerRing` is0.35–0.9 times
the control size (default0.8); `sizes.innerRingStroke` is0.0625–0.1875rem
(default0.0625rem). CSS caps the ring inside the outer border; large marks/thick
strokes can overlap, so review those combinations. `colours.<state>.innerRing`
selects its palette role, falling back to the control's text colour (disabled:
control-border role). Checked uses its own role when set; an unchecked hover
does not inherit that checked role. Forced colours hides this decorative ring
and restores the native control. No selection state is introduced by the ring.

The real select owns option selection, focus, labels, values and native form
data in every construction. Its chevron is a pointer-transparent decoration;
padding reserves space for it, and forced colours restores the native arrow.

## Structural constructions

Optional anatomy contains five closed choices. fieldAnatomies publishes their
allowed values and first/default entries; FieldAnatomy is the corresponding type:

- choice: flat, cutout, inset, raised, stroke, stamp, paper, bracket, glow, bare.
- presentation: inline, row, card, tile, segmented.
- indicatorPosition: start, end, corner.
- selectTrigger: outline, underline, filled, split, inset, raised, minimal.
- selectMenu: native, plain, divided, soft, rich, grid.

Missing anatomy preserves flat inline controls and a native outlined select.
For example, an application's policy can set
elements.checkbox.anatomy to {choice:'stroke', presentation:'card',
indicatorPosition:'end'}. The frame becomes a clickable card, its helper text
moves beneath its label, and the real SVG tick can draw on selection when smooth
indicator motion is enabled. Existing indicator sizes/colours and combined
motion still apply. The native input and ref stay mounted when construction
changes, so an uncontrolled checked value is not reset by that change.
Decorative SVGs never consume focus or input. Reduced motion removes animation;
forced colours restores native indicators.

Anatomy is validated/frozen with the existing policy. Shared components turn it
into checked data attributes and actual markup; the builder also emits its closed
identifier variables. compileFields alone does not create structural HTML.
FieldContext's internal appearance/attribute helpers are not a second public API.
Choice rows/cards use current raised/accent surface and text roles; construction
shadows derive from current text/surface roles. Native semantics, not visual shape,
determine whether a choice is single or multiple selection.

Select menus other than native opt into appearance:base-select and ::picker(select)
only inside an @supports guard. This exposes the browser's top-layer picker:
plain/divided/soft rows, rich icon/description rows or a two-column grid. The
existing native select ref, onChange, name, disabled, required and form reset
remain in use; no fabricated events, portal framework or custom keyboard engine
is introduced. Unsupported browsers retain native popup behaviour rather than
the enhanced visual design. It is a progressive enhancement, not a cross-browser
promise. For search and consistent custom popup styling use SimpleSelect below;
these features do not change the existing native Select API.
The closed selected text stays the explicit option label, not its description.

Mechanics and limits follow [MDN customizable selects](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Customizable_select)
and [Chrome picker layouts](https://developer.chrome.com/docs/modern-web-guidance/guides/forms/custom-select-picker-layouts),
reviewed2026-11-18. Original visual recipes and inspiration references belong to
the catalogue, not this shared runtime. Visual approval, arbitrary palette
contrast and real assistive-technology review remain separate.

`motion` has separate control, label, helper, error, indicator, innerRing and chevron entries.
Each new FieldMotion requires `effects`, duration (finite0–500 milliseconds) and
easing (ease, ease-out or linear). Combine smooth, lift, grow and rotate using a
list; an empty list means no animation. Duplicate/unknown effects or a mixture
of effects and the older singular effect key reject. Lists are saved in the
registry's stable order, not click order. Existing singular-effect policies and
ZIPs still validate unchanged; the editor writes lists when changed. Optional
lift is0–0.5rem (default0.125), scale is1–1.25 (default1.04), rotate is−180–180
degrees (default15). Only enabled effects use their amounts; timing is shared
by the selected part's combined effects. No motion is enabled by default.

Colour transitions and transforms activate on hover/focus; checkbox/radio marks
transition when checked. Chevron effects do not assert whether the native popup
is open. Reduced motion removes all
transitions and movement, without hiding checked state or focus. Labels/messages
keep native associations and visible error content. No arbitrary CSS/keyframes,
repeated animation or flashing is accepted.

Checked control mappings apply only to checkbox/radio controls; checked label/
message mappings also follow a selected choice or group. By default indicators
use the primary-action background and foreground pair. Focus/hover retain that fill
unless explicitly overridden; invalid/disabled styling and the separate focus
outline remain available. Choice controls default to1.25rem with a clickable label
at least2.75rem tall. Checkbox corner radius follows the policy up to0.375rem;
flat radios stay circular. Required selection errors include visible text, not
only colour. In forced colours, choices return to the browser's native indicator.
Text/select padding and corners use the existing geometry; native Select menus
remain browser-owned. SimpleSelect below owns its custom popup.

## Shared field layout

### Text area dimensions and a styled single select

For notes that need room to grow, set `elements.textarea.textarea` on the saved
FieldPolicy. [field-elements.ts](../../contracts/src/design/field-elements.ts) owns TextAreaSettings,
FieldAxis, defaultTextAreaSettings and validateTextAreaSettings; the package root
re-exports them. For example, inside an existing form policy:

```tsx
elements: {textarea: {textarea: {
  height: {unit:'lines', min:3, initial:4, max:12},
  width: {unit:'grid', min:1, initial:24, max:24},
  grow:true
}}}
```

Each axis has one unit and ordered finite min <= initial <= max. Height supports
1–200 lines or1–100 percent of dynamic viewport height; width supports integer
grid spans1–24 (default24, full width),1–300
character columns or1–100 percent of dynamic viewport width. `viewport` selects
the latter unit on either axis. Lines use the actual textarea line height;
character width uses ch. Wrap a grid-sized TextArea in FieldBox kind="textarea"
inside FieldGrid: its preferred initial span overrides the global form width,
and the control fills100% of that box.24 spans fills the grid;12 requests half.
Explicit FieldBox span wins. The existing narrow-container rule stacks at full
width for readability. Min/max bound the preferred configured span; they do not
remove this responsive safety fallback. Non-grid width modes retain the global
field allocation and clamp within it.
Auto-grow starts at initial height, expands with entry/wrapping, shrinks back
when text is removed and scrolls after max. Optional `resize` selects the native
corner grip: `none`, `vertical`, `horizontal` or `both`. Omitted means vertical
with grow=false, otherwise none. Dragged dimensions stay within the height
bounds and allocated width; a framed field's border follows horizontal resizing.
With auto-grow enabled, subsequent entry recalculates height; turn it off to
retain a dragged height while typing. Disabled/read-only fields have no grip.
Configured height takes precedence over
native rows; omitting textarea settings preserves existing rows behaviour.
TextArea retains its native ref, value/onChange, form reset and error semantics.

[SimpleSelect.tsx](SimpleSelect.tsx) implements the additional SimpleSelect /
SimpleSelectProps API. It keeps the native Select API unchanged. An illustrative
application can render:

```tsx
<SimpleSelect label="Plan" name="plan" required
  value={plan} onValueChange={setPlan}
  options={[{value:'starter',label:'Starter'},
    {value:'team',label:'Team'},
    {value:'enterprise',label:'Enterprise',disabled:true}]} />
```

The application owns plan/setPlan. An empty value means no choice. Options use
the existing FieldOption shape, but values must be nonblank; description is
shown below its label. This first custom popup does not render option group/icon
decorations. A hidden native select supplies name/value, form reset and required
validation; an invalid submission focuses the visible trigger and shows an error.
Supply value/onValueChange or defaultValue, not both. Disabled choices cannot
commit; readOnly leaves the existing value focusable without opening the popup.
No raw style/HTML escape is accepted.

### Multi-select: Simple and Panel

Use `MultiSelectSimple` when several checkbox choices fit a dropdown. Use
`MultiSelectPanel` for the same choices in a modal side panel. Both exports and
their shared `MultiSelectProps` are implemented in [MultiSelect.tsx](MultiSelect.tsx).
They use the `select` appearance policy and shared Checkbox component, rather
than defining a second set of colours, borders or label settings.

Illustrative application code (the app owns `plans` and `setPlans`):

```tsx
import {MultiSelectSimple} from '@kanbien/design-system';

<MultiSelectSimple label="Plans" name="plans" value={plans}
  onValueChange={setPlans}
  options={[{value:'studio',label:'Studio'}, {value:'team',label:'Team'}]} />
```

Supply a readonly string array as `value` or `defaultValue`, never both. Empty
means no selection; duplicate/unknown values, unsupported props and malformed
options fail with `fields.props`. The callback receives the next readonly array;
the app decides what to do with it. Selections commit immediately, and Done,
Close or Escape does not undo them. Native checkboxes support Tab and Space;
arrows/Home/End also move among enabled choices. A hidden native multiple select
supplies repeated form entries such as `plans=studio` and `plans=team`. Required
empty selections show an error and focus the trigger. Reset restores uncontrolled
defaults; controlled state remains the app's responsibility. Disabled choices
cannot change, and a read-only control cannot open its picker.

The optional `elements.select.dropdown.multiSelect` record requires two booleans:
`selectedFirst` moves checked choices to the top of the panel; `separateSelected`
partitions them into a named surface above available choices, without duplicates.
The simple variant ignores those panel-only options. Omission preserves source
order and one area. Design settings save these behaviours, not selected values.
Search and the existing arrow, row-height, colour, separator and state settings
remain shared with Simple Select. `rowLines` optionally reserves 1/2/3 text lines
in the trigger and option rows; existing padding/content are additional bounds.

### Popup menus on mobile

[MenuOverlay.tsx](../../06.patterns/overlays/MenuOverlay.tsx) implements public
`MenuOverlay` / `MenuOverlayProps` and `useMenuMobile`. This pattern coordinates
existing DropdownSurface appearance with native desktop popovers or the existing
Dialog/SidePanel modal lifecycle; it does not own selection. Its explicit
trigger/surface refs establish positioning and focus ownership. Default anchor
positioning follows the trigger; a specialised consumer can choose `custom`.
`useMenuMobile` measures that trigger's owning document at the shared xs
breakpoint (40rem), including an inspection iframe. On mobile, popup menus fill
the viewport as native modal overlays, with Close/Escape, background inertness,
scroll locking and focus restoration. Static menu/navigation surfaces do not
become modal. Simple selects, both multi-selects and the catalogue colour picker
consume this pattern. Manual screen-reader and OS/browser review remains required.

### Simple Select — Thumbnail

To choose an item by its picture and name, use `SimpleSelectThumbnail` and
`SimpleSelectThumbnailProps`, exported from the package root. They are implemented
in [SimpleSelect.tsx](SimpleSelect.tsx) using the same select engine, FieldFrame
and `select` kind as SimpleSelect—not a copied popup or an extra form policy.
For example, an application can render:

```tsx
<FieldsScope policy={{...defaultFieldPolicy, elements:{select:{dropdown:{
  ...defaultDropdownSettings, thumbnail:{lines:2, shape:'circle'}
}}}}}>
  <SimpleSelectThumbnail label="Workspace" name="workspace"
    options={[{value:'studio', label:'Studio', description:'Individual projects',
      thumbnail:'/images/studio.jpg'}]} />
</FieldsScope>
```

`ThumbnailFieldOption` extends FieldOption with a required `thumbnail` image
source. Labels/descriptions, values and URLs belong to the application; the
design saves only geometry. Sources accept relative/HTTP(S) URLs or image data
URLs, bounded to32,768 characters; invalid protocols/missing sources fail with
fields.props. This is syntax validation, not an image-content or privacy audit.
Choose trusted assets; remote images cause browser requests. Images are
decorative (`alt=""`): the visible option label must fully identify the choice.
Failed images show a decorative fallback without losing the name or allocation.

`SelectThumbnailSettings`, `defaultSelectThumbnailSettings` and the optional
`DropdownSettings.thumbnail` live in [field-elements.ts](../../contracts/src/design/field-elements.ts).
Allowed `lines` are1,2,3; shape is square or circle. Omission defaults to1line,
square, and preserves old settings without adding a stored key. Geometry applies
to both selected-value and option thumbnails; CSS uses the control's text line
height, fixes equal width/height and crops images with object-fit:cover. Rows
and the trigger grow to fit. Logical placement puts media before text in RTL
and LTR. Long labels wrap; unavailable images do not collapse the square.
Optional `border` uses SelectThumbnailBorder: width0–4px (zero hides it),
solid/dashed/dotted/double style, a palette `colour` role and integer `steps`
−25..25. Omission uses1px solid border.control. The border stays inside the
square, including circles; it is decoration, not the option's only identifier.

Every other setting—including label behaviour, states, arrow, search, surface,
separators and grid allocation—uses the same global/`elements.select` policy as
SimpleSelect. The thumbnail variant is not an independent appearance fork.
The Forms page's Thumbnail entry previews these settings live; explicit Save,
Reset and ZIP use the existing fields path. Option images and selections are
not exported. The palette editor is not automatically migrated by this addition.

### Shared dropdown settings

`elements.select.dropdown` uses DropdownSettings. The same small settings owner
exports defaultDropdownSettings, validateDropdownSettings, DropdownPaint,
DropdownState, dropdownStates and dropdownOptionPaint. The last helper returns
the requested option paint for a state, with explicit option overrides winning
over inherited form-state colours and semantic defaults. It does not resolve
theme HEX values itself. Settings include chevron/triangle, down/rotate arrow,
search, finite2–40rem ordered min/max popup heights, palette-role/−25..25 tone
surface, and enabled/colour/steps/1–3px/style separators. Hover supports fill,
underline or none; click supports fill, inset or none; disabled supports muted
colours or strike-through. State duration is0–500ms. Optional options entries
for rest/hover/active/disabled/checked each hold surface/text roles and integer
surfaceSteps/textSteps. Runtime resolves reading ink to4.5:1 against each actual
option paint; saved requests remain unchanged on theme switches.

The popup renders the public `DropdownSurface` / `DropdownSurfaceProps` from
[DropdownSurface.tsx](../../05.primitives/Surface/DropdownSurface.tsx).
It owns surface paint, border, radius, menu spacing, elevation and optional
header/body/footer regions. SimpleSelect, its thumbnail variant and the catalogue
palette picker consume it. It deliberately does not implement select/menu
semantics, keyboard selection, dismissal or anchoring: each interaction owner
supplies those, including native popover attributes and positioning through the
explicitly exposed root ref. No ancestor-node discovery or styling is needed.

For another consumer, `<DropdownSurface header={<p>Context</p>}>…</DropdownSurface>`
creates a body scroller under the fixed header. Optional footer stays attached.
Without slots, surface scrolling leaves the children unwrapped, preserving a
consumer's listbox/group structure. Explicit `scroll="body"` enables the same
body allocation without slots. The owning composition must bound its height;
this primitive supplies neither a universal popup position nor a fake overlay.

It reads existing surface border width/style/colour, radius, menu padding and
shadow classes; it does not introduce another saved foundation policy. Optional
colour/toneSteps and headerColour/headerToneSteps are validated palette bindings
with integer−25..25 offsets. Text/link/focus use existing contrast resolution;
the popup boundary seeks3:1 against the actual body paint. Saved requests remain
unchanged. `shadow` selects an existing preset (default floating); selects pass
their existing card-shadow choice. Forced colours restore system paint/edges.
The plain menu Surface remains a noninteractive, in-page container—not a popup.

The select popup uses shared menu padding, surface radius/border and card shadow.
Search sits in an attached, full-width header, not a floating field. Only the
options scroll underneath it, using the minor scrollbar. Optional
`searchHeader: {surface:'surface.section', surfaceSteps:0}` gives that header a
separate palette role and integer−25..25 tone offset; omitting it follows the
dropdown surface. The shared divider separates header and options. The component
emits `--ds-dropdown-header-surface`, `--ds-dropdown-header-ink` and
`--ds-dropdown-header-focus`: reading ink and focus resolve to4.5:1 and3:1
against the actual themed header, without changing saved requests.
An option and optional search row impose a usable-height floor on a requested
maximum; available viewport space has final precedence. Native Popover places
it in the top layer without making the page modal. Arrow
keys navigate enabled options, Enter/Space commits, Escape cancels, and typing
finds options when search is off. Search is an editable combobox in a non-modal
dialog; arrows and Enter navigate/choose its filtered list. Tab exits, outside
click dismisses, and choosing/cancelling restores trigger focus. Position and
height follow the actual viewport, including the inspection iframe and RTL.
The option list itself is focusable for direct keyboard access to its scrolling
region, with an active-descendant cue and visible focus; the same navigation
and Escape handler applies there. Ordinary Tab from the trigger still dismisses
the popup rather than adding a second mandatory stop.
Reduced motion removes transitions. Screen-reader/OS/high-contrast and broader
browser acceptance still need human review; this is not WCAG certification.
Behaviour follows [APG combobox](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/)
and [native Popover](https://developer.mozilla.org/en-US/docs/Web/API/Popover_API/Using).

Both configuration validators return detached frozen records and reject unknown
keys, unsafe roles/units, nonfinite values and reversed ranges with fields.policy.
SimpleSelect prop/option errors use fields.props. Optional settings travel through
existing fields session/ZIP saves; older policies remain valid. Older clients
need not accept these additive unpublished fields/v1 keys. The Forms page adds
Text Area and Simple Select entries with live drafts and explicit Save/Reset;
sample wording and option values are not saved design settings.

### Shared form defaults and inspection

For example, an app can share the following policy across its form controls:

```tsx
const formPolicy = {...defaultFieldPolicy,
  layout: {span:24 as const, gap:'contentGap' as const,
    minSpan:6 as const, maxSpan:12 as const, maxColumns:2 as const, boxed:true},
  borderStyle:'solid' as const, borderPlacement:'box' as const, insetEdge:true,
  labelPlacement:'replacement' as const,
  sizes:{label:1.25,placeholder:.875,helper:.8,insetGap:.25,insetWidth:.0625},
  colours:{active:{border:'accent.background' as const}},
  colourSteps:{active:{border:-2}}
};
```

The design supplies layout and visual defaults; applications still supply
labels, placeholder/helper/error wording, validation and entered values. The
Forms page has separate Global form settings menu entries for Width and boxes,
Borders, Label behaviour, Text sizes and State colours. Each previews a text
field but edits this shared policy, with a live draft and explicit Save/Reset.
Text Field edits sample wording only. The exact viewport, sample count, native
state and sample text are inspection only and do not enter exported settings.
Changing menu entries does not discard the shared draft.

`minSpan`, `maxSpan` and `maxColumns` are optional integers1–24; minimum cannot
exceed maximum. `boxed` is an optional boolean adding a bordered, padded field
box, separate from the input's own border. Setting any range/column bound opts
into container-measured range sizing. Available width and the existing12rem
nominal field budget plus the actual gaps determine a column count, capped by maxColumns and minSpan.
The resulting track span is capped at maxSpan, so a column ceiling can leave
unused tracks. A field whose maximum would fall below that reading budget uses
one full-width row instead; min/max tracks are not permission to clip content.
Thus two12-track fields fit a wide container, but stack in a narrow one.
Logical order is preserved in RTL. A FieldBox may override minSpan/maxSpan;
explicit span takes precedence. Policies without these new bounds keep the
legacy fixed-span transitions described below.

`fieldBorderStyles` publishes solid/dashed/dotted/double; borderPlacement is
box or bottom. Optional boolean insetEdge adds a separate decorative inner
stroke, not another focus outline. It follows the current state's border paint.
sizes.insetGap is0–0.5rem (default0.1875rem); insetWidth is0.0625–0.1875rem
(default0.0625rem). The shared frame reserves space and calculates the inner
radius from the outer radius minus border and gap. Bottom mode uses two bottom
lines. CSS double border style remains a distinct native rendering option.
`fieldLabelPlacements` publishes above/beside/notched/inside/replacement.
These optional FieldAppearance values inherit globally and may be overridden by
kind. Static inset labels remain in normal flow so multiple lines grow the field.
For an in-field replacement label, floatingLabel=false or omission means the
label disappears immediately on focus, allowing the placeholder to appear.
It stays visually hidden while filled; the native accessible name remains.
floatingLabel=true instead moves the label from inside the entry into its top
border when focused or filled, reducing its size. floatingLabelScale is a finite
0.75–1 multiplier of the configured label size (default0.85).
floatingLabelDuration is a finite0–500ms duration (default150); smaller is faster,
and zero is immediate. This duration applies only to upward movement; an empty
blur resets immediately, with no downward animation. Reduced-motion preferences
remove movement.
disappearingLabel additionally hides a floating label while focused or filled.
Its native label and htmlFor association remain in the accessibility tree, and
its activated space is retained. Empty blurred fields restore the label. Keep
essential instructions in persistent helper text; this is not an accessibility
conformance guarantee. These behaviours do not hide native choice/select labels.
SimpleSelect supplies its focus/open/filled state to the shared frame, so it
does inherit replacement/floating/disappearing behaviour. Its popup search
belongs to the independent dropdown-header surface, not the entry frame.
The native label stays mounted. Only the Floating option enables position and
size animation; generic field hover motion cannot override its translation.
The non-interactive, aria-hidden sizing copy shares the entry's grid row instead
of adding a header. A floating label settles across the top border on the
field's surface colour, masking both strokes when the inset edge is enabled.
Replacement places the visible label in the empty text entry; its placeholder
is hidden until focus. It never creates a visible label row above the value.
It remains the accessible name throughout. A missing/empty placeholder uses a
blank CSS sentinel, not replacement label text. Wrapped labels grow the frame.
Beside labels stack at the shared small viewport boundary. Choice controls
retain their native option-label arrangement; selects keep their label above
the selected entry inside the frame rather than hiding native option text.
These shared label choices take precedence over legacy text-only label placement.

`colourSteps` mirrors colours by state and part, accepting integer−25..25.
`resolveFieldColours(policy, roles, state, receiver, kind?)` returns requested
surface paint plus ContrastTone reports for text, placeholder, boundary, label,
helper, error and focus. `roles` is the resolved theme palette; receiver is the
actual opaque surrounding surface (defaults to page). Text/placeholder and
messages target4.5:1; required boundaries target3:1 against their receiver, and
focus targets3:1 against both the receiver and control paint. The runtime frame reads
the surrounding shared Surface context and emits resolved variables through
fieldVariables; saved roles/steps are not rewritten. Checked choice fills are
retained through hover/focus. Unknown/patterned or composited backgrounds still
need human contrast review; there is no AA certification from these reports.
Colourless consumers retain their original CSS-variable fallback path.

TextInput additionally accepts a decorative `icon` React node and logical
iconPosition start (default) or end. The application must provide a noninteractive
icon; it is hidden from assistive technology, and input padding reserves space.
It is not an embedded action button. Start/end follow RTL. Native focus, label,
error and value behaviour are unchanged.

The state gallery uses the same styles as native rest/hover/focus/active states;
its forced visual samples do not steal actual keyboard focus. Disabled samples
use the native disabled prop and errors retain aria-invalid and descriptions.
The exact viewport is a real iframe, not a percentage-width imitation.

When a form needs two columns, use the same24-track grid as the rest of the
design system rather than giving each input an unrelated percentage width.
A field box is a grid item around a labelled field and its messages; the box
stretches to its row's height, while text and controls retain natural growth.

[FieldLayout.tsx](../../06.patterns/fields/FieldLayout.tsx) implements the public
FieldGrid/FieldGridProps and FieldBox/FieldBoxProps. FieldGrid composes the shared
Grid, defaults to an accessible group and uses the current FieldsScope layout.
FieldBox composes GridItem and
chooses its explicit span first, then a configured min/max range, otherwise the
design's layout.span. GridItem and FieldBox accept native div refs for explicit
owner registration; this does not add a raw style escape. It does not make
a form, label a field, truncate text, validate business data or submit anything.
Future form families can use these same boxes; arbitrary HTML input elements
do not acquire layout merely because a policy exists.

[field-layout.ts](../../contracts/src/design/field-layout.ts) owns FieldLayoutPolicy, defaultFieldLayout
and validateFieldLayout. Optional FieldPolicy.layout contains required span
(integer1–24) and gap (integer step0–9 or a named spacing role). Omission preserves
old saved policies and uses span24/contentGap. Validation detaches/freezes the
record and rejects unknown keys, missing/undefined/null required values, non-integer spans
and raw CSS gaps with fields.policy. Kind-specific appearance entries cannot
replace the shared layout. Public APIs are re-exported from the package root.

Illustrative application code, inside its existing design/colour/spacing scopes:

```tsx
import {FieldsScope, FieldGrid, FieldBox, TextInput, TextArea,
  defaultFieldPolicy} from '@kanbien/design-system';

<FieldsScope policy={{...defaultFieldPolicy,
  layout: {span:12, gap:'contentGap'}}}>
  <FieldGrid outlines>
    <FieldBox><TextInput label="First name" /></FieldBox>
    <FieldBox><TextInput label="Last name" /></FieldBox>
    <FieldBox span={24}><TextArea label="Notes" /></FieldBox>
  </FieldGrid>
</FieldsScope>;
```

The two names request12 tracks each; Notes explicitly requests24. At a16px root,
a640px-wide container clears the shared xs threshold40rem and the nominal
two-field budget24rem, so names share a row. At480px they each use24 tracks.
The actual width includes the grid's bounded gutters, not exactly half the
outer box. RTL changes inline placement without changing DOM or tab order.

Small spans require more room before activating: the threshold is the greater
of the shared xs breakpoint and24/span ×12rem. This nominal reading budget
avoids packing many extremely narrow fields into a small editor allocation;
it is not a new global breakpoint family or a guarantee about arbitrary content.
For example, span6 activates at48rem, while span24 still waits for40rem.
Nested grid containers use their own available width, not the browser width.

The module's internal fieldLayoutStyles is included by the existing
[layout generator](../../02.resolvers/layoutPrimitiveStyles.ts); the public
stylesheet contains those rules. Do not hand-edit the generated CSS.
FieldGrid always retains24 tracks; direct columns/composition/style escapes
reject with fields.props. FieldBox accepts existing governed GridItem layout
props, but not a raw style escape. Optional outlines draws a decorative inside
edge and adds captionGap padding; it is an instance inspection flag, not saved
design data. Essential errors remain visible text, not those outlines.

## Preview saves and portability

[Forms](http://localhost:5189/forms) retains /controls and /fields aliases.
Its element menu offers Text Field, Text Area and Simple Select; Global form
settings use Text Field as an example. Edit opens the quarter-width properties panel;
the close action returns focus. With click-focus rings off, typing and caret
movement do not enable an outline. Tab navigation still shows a focus cue;
the explicit toggle enables click/typing outlines. Both actions consume shared Button/IconButton
and the saved action policy. The menu and card use shared surfaces.
Narrow authoring layouts remove the duplicate outer canvas inset; the card still
keeps its selected design inset. The page can grow vertically so enlarged
navigation text cannot collapse the field workspace.

Shared field layout edits min/max spans, column ceiling and gap as a live draft.
There is no competing column-count shortcut. Sample count, full-width example override,
box outlines, theme/direction and the text/placeholder/helper/error/state
controls only exercise the specimen; they are not saved into the design.
Labels/instructions/errors wrap without truncation. Long single-line values
remain native input content. Save to design stores the validated FieldPolicy;
Reset draft restores its saved baseline. Captures on other pages and ZIP
exports use saved fields, never the unsaved draft or entered values.

The existing Showcase form (retired app example)
uses FieldGrid/FieldBox under the same saved FieldsScope. Its application still
owns required validation, error focus and local submission. Saving is per design
and imported preset in this tab session; storage failure retains the previous
save. The unused FieldElementPanel and its legacy picker exception have been
removed; the shared selection-template data is not exposed by this page.
The next P3 slices cover additional families; the fifty-template workflow has
not been resumed.

The optional fields property extends unpublished design-settings/v1 additively.
Older ZIPs without it remain valid and use shared defaults; an explicit invalid
fields property rejects the whole import. New ZIPs carry the saved policy.
Readers predating this extension are not guaranteed to accept the added field.
The brochure preserves it through import/export but does not yet render a form.
Saving does not modify product source files or provide cross-app synchronisation.
Checked-state colours extend the unpublished fields/v1 contract additively;
older policies remain valid. Selection state, option data and form values never
enter policy/session/ZIP exports. Earlier clients may reject the new checked key.
Part colours, sizes, motion and elements are another additive unpublished v1
extension; existing policies without them still produce the original defaults.
Older clients are not promised to accept these new keys.

## Proof and remaining review

[Policy/component tests](../../tests/fields.test.tsx),
[public type fixtures](../../tests/fields-types.test.tsx) and
[ZIP tests](../../tests/bundles.test.tsx) own the shared boundaries.
The preview's field-session units and controls.spec.ts cover storage, real entry,
live/save/reset behaviour, isolation, themes, export/import and accessibility.
fields.spec.ts retains the old-URL compatibility check.
Their actual run results and manual-review limits are recorded in the
[implementation tracker](../../../../.agentic/03.product/design/plans/implementation/catalogue-foundations-and-controls.md).
Automated scans are not accessibility certification. Human assistive-technology,
real zoom/forced-colour and other-browser review remains separate.
