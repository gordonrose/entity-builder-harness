/** Fixed side-menu-panel construction v1. Editable appearance continues to consume
 * its existing policy tokens; standalone and accessibility requirements remain fixed. */
export function sideMenuPanelStyles():string{
 return '/* Generated from @kanbien/design-system-contracts/construction-styles#sideMenuPanelStyles; do not edit. */\n'+String.raw`/* The frame owns the scroll allocation; the menu surface owns interior spacing. */
.ds-side-menu-panel>.ds-side-panel-body{padding:0;gap:0;overscroll-behavior:contain;}
.ds-side-menu-panel-menu{border:0;border-radius:0;}
`;
}
