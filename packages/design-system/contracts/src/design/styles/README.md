# Fixed component construction

A button's colour can change with a design, but its layout still needs rules:
how its label fits, where an indicator sits, and how forced colours work. These
files own those fixed rules. They do not accept arbitrary CSS from the editor
or add settings to saved designs.

Editable values still use the existing policy tokens, such as
`var(--ds-field-radius)`. A recipe is the pure function that combines those
references with fixed construction requirements and returns a complete CSS
string. Browser components import the generated stylesheet, not these functions.

## Files and exports

[`index.ts`](index.ts) only re-exports the following functions through
`@kanbien/design-system-contracts/construction-styles`. Each takes no arguments,
performs no I/O and returns its stylesheet, including its producer header.

| File / exported function | Fixed responsibility |
| --- | --- |
| [base.ts](base.ts) / `baseStyles` | Border-box sizing and intrinsic-size reset; reuses the layout requirements. |
| [colour.ts](colour.ts) / `colourStyles` | Semantic colour classes and their required link/focus presentation. |
| [surfaces.ts](surfaces.ts) / `surfacesStyles` | Card, divider, page-background and dropdown construction. |
| [surface-interactions.ts](surface-interactions.ts) / `surfaceInteractionsStyles` | Scrollbars, resize handles and pointer/forced-colour presentation. |
| [grid.ts](grid.ts) / `gridStyles` | The shared grid's tracks and intrinsic-size containment. |
| [application-shell.ts](application-shell.ts) / `applicationShellStyles` | Shell bands, stacking and owned scroll allocations. |
| [menu.ts](menu.ts) / `menuStyles` | Menu sections, headers and content flow. |
| [side-panel.ts](side-panel.ts) / `sidePanelStyles` | Panel frame, body scrolling and mobile construction. |
| [side-menu-panel.ts](side-menu-panel.ts) / `sideMenuPanelStyles` | The menu-specific panel wrapper. |
| [page-layout.ts](page-layout.ts) / `pageLayoutStyles` | Page section and card placement. |
| [story-composition.ts](story-composition.ts) / `storyCompositionStyles` | The existing opt-in story composition. |
| [fields.ts](fields.ts) / `fieldsStyles` | Shared field parts, selection popups and interaction-state connections. |
| [field-constructions.ts](field-constructions.ts) / `fieldConstructionsStyles` | Choice/select construction variants and accessible fallback presentation. |
| [text-field.ts](text-field.ts) / `textFieldStyles` | Text-field surface, label, icon and construction variants. |
| [slider.ts](slider.ts) / `sliderStyles` | Slider track, fill, segments, marks, step text, value bubble and native thumb. |
| [grid-compositions.ts](grid-compositions.ts) / `gridCompositionsStyles` | Named grid compositions and their containing-width transitions. |
| [region-sizing.ts](region-sizing.ts) / `regionSizingStyles` | The existing content/fixed/minimum/fill region mechanics. |
| [menu-overlay.ts](menu-overlay.ts) / `menuOverlayStyles` | Popup/modal content wrapping, not selection or focus logic. |
| [typography.ts](typography.ts) / `typographyStyles` | Role classes, lists, code and narrow-container readability rules. |
| [dialog.ts](dialog.ts) / `dialogStyles` | Modal frame, body and footer construction. |
| [page-container.ts](page-container.ts) / `pageContainerStyles` | Full/reading/wide content placement and outer gutters. |

Responsive recipes reuse [`layoutBreakpoints`](../layout-breakpoints.ts).
`choiceGridStackWidth` in the choice recipe and `listMarkerStackWidth` in the
typography recipe separately own their existing 16rem transitions; equal numbers
do not make them the same requirement. They are not saved settings or exports
of the public entry. Action, layout-primitive and shadow generators remain at
[action-styles.ts](../action-styles.ts), [layout-styles.ts](../layout-styles.ts)
and [shadow-styles.ts](../shadow-styles.ts).

## From source to the page

For example, build/test code outside this module can call:

```ts
import {baseStyles} from '@kanbien/design-system-contracts/construction-styles';
const stylesheet = baseStyles();
```

The function reads `layoutStyleRequirements.boxSizing` and
`minimumInlineSize`. Its result contains the following declarations (excerpt):

```css
.ds-design, .ds-design *, .ds-design *::before, .ds-design *::after { box-sizing: border-box; }
.ds-design { min-inline-size: 0; }
```

The build tool follows imports from the existing public
[styles.css](../../../../styles.css), reads each generated file's declared
contract function, and writes its exact result back to that file. There is no
second output-path registry. From the repository root:

```sh
npm run design:styles:generate
npm run design:styles:check
```

The first command updates generated CSS; the second is read-only and fails on
stale output. Neither saves/publishes designs nor builds browser bundles. The
existing layout/shadow-specific generation commands remain supported.

The [ownership guard](../../../../../../scripts/03.product/design/ownership/policy.mjs)
requires an actual public contract producer and exact output equality. A forged
producer, changed declaration or failed producer is a failure, not an exemption
for a generated comment. Unmarked component CSS retains the ordinary value
checks. The [negative fixtures](../../../../../../scripts/03.product/design/ownership/policy.test.mjs)
exercise these failures.

The [mandatory ownership standard](../../../../../../.agentic/03.product/design/standards/capability-authoring.v1.md)
also requires source/consumer review. Exact generation proves where these bytes
come from; it does not establish that a token is meaningful, every state is
accessible, or the page is visually correct. Existing component/browser tests
and human accessibility review retain those separate responsibilities.
