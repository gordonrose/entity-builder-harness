/** Fixed side-panel construction v1. Editable appearance continues to consume
 * its existing policy tokens; standalone and accessibility requirements remain fixed. */
export function sidePanelStyles():string{
 return '/* Generated from @kanbien/design-system-contracts/construction-styles#sidePanelStyles; do not edit. */\n'+String.raw`.ds-side-panel{box-sizing:border-box;min-inline-size:0;min-block-size:0;margin:0;color:var(--ds-surface-ink);background:var(--ds-surface-paint);border:var(--ds-surface-border-width) var(--ds-surface-border-style) var(--ds-surface-border-colour);border-radius:0;box-shadow:none;overflow-wrap:anywhere;}
.ds-side-panel[hidden]{display:none;}
.ds-side-panel-body{display:flex;flex-direction:column;gap:var(--ds-side-panel-gap);padding:var(--ds-side-panel-padding);min-inline-size:0;min-block-size:0;overflow:auto;--ds-shadow-receiver:var(--ds-surface-paint);}
.ds-side-panel:is([data-panel-mode=docked],[data-panel-mode=overlay-nonmodal]){display:grid;grid-template-rows:auto minmax(0,1fr);block-size:100%;}
.ds-side-panel:is([data-panel-mode=docked],[data-panel-mode=overlay-nonmodal])[hidden]{display:none;}
.ds-side-panel-body>*{min-inline-size:0;flex-shrink:0;}
.ds-side-panel[data-panel-mode=overlay]{position:fixed;inset:0;margin:0;inline-size:var(--ds-side-panel-width);max-inline-size:var(--ds-side-panel-viewport-max-width);block-size:100dvh;max-block-size:100dvh;padding:0;}
.ds-side-panel[data-panel-mode=overlay][open]{display:grid;grid-template-rows:auto minmax(0,1fr);}
.ds-side-panel[data-panel-mode=overlay]>.ds-side-panel-body{overflow:auto;}
.ds-side-panel[data-panel-mode=overlay][data-panel-side=end]{inset-inline-start:auto;}
.ds-side-panel[data-panel-mode=overlay][data-panel-side=start]{inset-inline-end:auto;}
.ds-side-panel::backdrop{background:rgb(0 0 0 / .48);}
.ds-side-panel :focus-visible{outline:3px solid var(--ds-surface-focus,var(--ds-colour-focus-ring));outline-offset:2px;}
.ds-side-panel-frame{box-sizing:border-box;display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr);block-size:100%;min-inline-size:0;min-block-size:0;border:var(--ds-surface-border-width) var(--ds-surface-border-style) var(--ds-surface-border-colour);border-radius:0;background:var(--ds-colour-surface-page);}
.ds-side-panel-layout.ds-shell{block-size:auto;grid-template-rows:auto minmax(0,1fr) auto;min-block-size:0;}
/* Content regions own scrolling; the composition wrapper is not another scroll area. */
.ds-side-panel-layout>.ds-shell-body{overflow:clip;}
.ds-side-panel-layout>.ds-shell-body>.ds-shell-region[data-shell-slot=main]{padding:0;overflow:auto;}
.ds-side-panel-layout>.ds-shell-body,.ds-side-panel-layout>.ds-shell-body>.ds-shell-region{scrollbar-gutter:auto;}
.ds-side-panel-layout>.ds-shell-body>.ds-shell-region[data-shell-slot=primary-panel]{overflow:visible;}
.ds-side-panel-frame[data-panel-height=parent]>.ds-side-panel-layout>.ds-shell-body>.ds-shell-region{min-block-size:0;}
.ds-side-panel-layout .ds-side-panel[data-panel-mode=docked]{border-width:0;}
.ds-side-panel-layout .ds-side-panel[data-panel-side=end]{border-inline-start-width:calc(var(--ds-surface-border-width) * var(--ds-shell-anchor-scale,0));border-block-start-width:calc(var(--ds-surface-border-width) * (1 - var(--ds-shell-anchor-scale,0)));}
.ds-side-panel-layout .ds-side-panel[data-panel-side=start]{border-inline-end-width:calc(var(--ds-surface-border-width) * var(--ds-shell-anchor-scale,0));border-block-end-width:calc(var(--ds-surface-border-width) * (1 - var(--ds-shell-anchor-scale,0)));}
.ds-side-panel-layout>.ds-shell-body>.ds-shell-region[data-shell-mode=overlay]{inline-size:var(--ds-side-panel-overlay-width);}
.ds-side-panel-layout .ds-side-panel[data-panel-mode=overlay-nonmodal]{border-width:0;}
.ds-side-panel-layout .ds-side-panel[data-panel-mode=overlay-nonmodal][data-panel-side=end]{border-inline-start-width:var(--ds-surface-border-width);}
.ds-side-panel-layout .ds-side-panel[data-panel-mode=overlay-nonmodal][data-panel-side=start]{border-inline-end-width:var(--ds-surface-border-width);}
.ds-side-panel-frame[data-panel-height=content]{block-size:auto;}
.ds-side-panel-frame[data-panel-height=viewport]{block-size:100dvh;}
.ds-side-panel[data-panel-height=content]{block-size:auto;align-self:start;}
.ds-side-panel[data-panel-height=parent]{block-size:var(--ds-region-size,100%);}
.ds-side-panel[data-panel-height=viewport]{block-size:100dvh;max-block-size:100dvh;}
.ds-side-panel[data-panel-mode=overlay][data-panel-height=content]{inset-block-end:auto;max-block-size:100dvh;}
.ds-side-panel-top-push{display:flex;flex-direction:column;min-inline-size:0;}
.ds-side-panel-top-push>.ds-side-panel{inline-size:100%;border-width:0;border-block-end-width:var(--ds-surface-border-width);flex:none;}
.ds-side-panel-top-push>section{min-inline-size:0;}
.ds-side-panel>.ds-side-panel-body[data-panel-scroll=always]{overflow-y:scroll;}
.ds-side-panel[data-panel-fixed-header=false][data-panel-mode]{grid-template-rows:minmax(0,1fr);}
.ds-side-panel[data-panel-dismissal=true][data-panel-mode]{grid-template-rows:var(--ds-panel-dismissal-rows);}
.ds-side-panel[data-height-limits],.ds-side-panel-frame[data-height-limits]{block-size:var(--ds-height-size);min-block-size:var(--ds-height-minimum);max-block-size:var(--ds-height-maximum);}
.ds-side-panel[data-height-limits][data-panel-mode=overlay]{inset-block-start:var(--ds-height-origin-inset);}
@media(forced-colors:active){.ds-side-panel,.ds-side-panel-frame{border-color:CanvasText;border-style:solid;}.ds-side-panel::backdrop{background:Canvas;opacity:.7;}}
`;
}
