/** Fixed menu construction v1. Editable appearance continues to consume
 * its existing policy tokens; standalone and accessibility requirements remain fixed. */
export function menuStyles():string{
 return '/* Generated from @kanbien/design-system-contracts/construction-styles#menuStyles; do not edit. */\n'+String.raw`.ds-menu-surface{block-size:100%;min-block-size:0;padding:0;}
.ds-menu-surface>.ds-surface-content{block-size:100%;min-block-size:0;display:grid;grid-template-rows:minmax(0,1fr);gap:0;}
.ds-menu-surface[data-menu-header-fixed=true]>.ds-surface-content{grid-template-rows:auto minmax(0,1fr);}
.ds-menu-body{min-inline-size:0;min-block-size:0;overflow:auto;overscroll-behavior:contain;padding:var(--ds-menu-padding);display:flex;flex-direction:column;gap:var(--ds-menu-gap);}
.ds-menu-body>*{flex-shrink:0;}
.ds-menu-header{display:flex;align-items:start;justify-content:space-between;gap:var(--ds-menu-gap);padding:var(--ds-menu-padding);background:var(--ds-surface-paint);color:var(--ds-surface-ink);min-inline-size:0;}
.ds-menu-title,.ds-menu-section-title{margin:0;min-inline-size:0;overflow-wrap:anywhere;}
.ds-menu-title--hidden{position:absolute;inline-size:1px;block-size:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0;}
.ds-menu-header[data-menu-visible=false][data-menu-has-action=false]{display:contents;}
.ds-menu-header[data-menu-visible=false][data-menu-has-action=true]{justify-content:flex-end;}
.ds-menu-body>.ds-menu-header{padding:0;}
.ds-menu-section{min-inline-size:0;}
.ds-menu-section-heading{min-inline-size:0;padding-block:var(--ds-spacing-caption-gap);background:var(--ds-surface-paint);color:var(--ds-surface-ink);z-index:1;}
.ds-menu-section-heading[data-menu-sticky=true]{position:sticky;inset-block-start:0;}
summary.ds-menu-section-heading{cursor:var(--ds-cursor-pointer,pointer);min-block-size:2.75rem;}
summary.ds-menu-section-heading>.ds-menu-section-title{display:inline;}
.ds-menu-section-items{display:flex;flex-direction:column;gap:var(--ds-menu-gap);min-inline-size:0;}
@media(forced-colors:active){.ds-menu-header,.ds-menu-section-heading{background:Canvas;color:CanvasText;}}
`;
}
