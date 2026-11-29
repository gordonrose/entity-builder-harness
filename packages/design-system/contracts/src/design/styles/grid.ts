/** Fixed grid construction v1. Editable appearance continues to consume
 * its existing policy tokens; standalone and accessibility requirements remain fixed. */
export function gridStyles():string{
 return '/* Generated from @kanbien/design-system-contracts/construction-styles#gridStyles; do not edit. */\n'+String.raw`.ds-grid-frame { min-inline-size: 0; inline-size: 100%; container: ds-grid / inline-size; }
.ds-grid {
  display: grid;
  grid-template-columns: repeat(24, minmax(0, 1fr));
  column-gap: min(var(--ds-layout-grid-column-gap), calc(100cqi / 48));
  row-gap: var(--ds-layout-grid-row-gap);
  min-inline-size: 0;
}
.ds-grid-item { grid-column: span var(--ds-item-span, 24); min-inline-size: 0; overflow-wrap: anywhere; }
.ds-grid[data-composition] > .ds-grid-item { grid-column: span var(--ds-composition-span, 24); }

`;
}
