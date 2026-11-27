/** Fixed menu-overlay construction v1. Editable appearance continues to consume
 * its existing policy tokens; standalone and accessibility requirements remain fixed. */
export function menuOverlayStyles():string{
 return '/* Generated from @kanbien/design-system-contracts/construction-styles#menuOverlayStyles; do not edit. */\n'+String.raw`.ds-menu-overlay .ds-dialog-body,.ds-menu-overlay .ds-side-panel-body{display:grid;grid-template-rows:minmax(0,1fr);padding:0;gap:0;overflow:hidden;}
.ds-menu-overlay .ds-side-panel-body{padding:var(--ds-side-panel-padding);gap:var(--ds-side-panel-gap);}
.ds-menu-overlay .ds-dropdown-surface{position:static;inset:auto;margin:0;inline-size:100%;max-inline-size:100%;block-size:100%;min-block-size:0;max-block-size:none;border:0;border-radius:0;box-shadow:none;}
.ds-menu-overlay .ds-dropdown-surface[data-dropdown-scroll=surface]{overflow:auto;}
`;
}
