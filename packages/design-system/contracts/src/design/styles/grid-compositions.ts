import {layoutBreakpoints} from '../layout-breakpoints';
/** Fixed grid-compositions construction v1. Editable appearance continues to consume
 * its existing policy tokens; standalone and accessibility requirements remain fixed. */
export function gridCompositionsStyles():string{
 return '/* Generated from @kanbien/design-system-contracts/construction-styles#gridCompositionsStyles; do not edit. */\n'+String.raw`@container ds-grid (min-width: ${layoutBreakpoints.xs}rem) {
  .ds-grid[data-composition="two"],
  .ds-grid[data-composition="three"],
  .ds-grid[data-composition="four"],
  .ds-grid[data-composition="main-sidebar"] { --ds-composition-span: 12; }
  .ds-grid[data-composition="six"],
  .ds-grid[data-composition="eight"],
  .ds-grid[data-composition="twelve"] { --ds-composition-span: 6; }
}
@container ds-grid (min-width: ${layoutBreakpoints.md}rem) {
  .ds-grid[data-composition="three"] { --ds-composition-span: 8; }
  .ds-grid[data-composition="four"] { --ds-composition-span: 6; }
  .ds-grid[data-composition="six"] { --ds-composition-span: 4; }
  .ds-grid[data-composition="eight"] { --ds-composition-span: 3; }
  .ds-grid[data-composition="twelve"] { --ds-composition-span: 2; }
  .ds-grid[data-composition="main-sidebar"] > .ds-grid-item:first-child { grid-column: span 16; }
  .ds-grid[data-composition="main-sidebar"] > .ds-grid-item:last-child { grid-column: span 8; }
}
.ds-grid { --ds-composition-span: 24; }

`;
}
