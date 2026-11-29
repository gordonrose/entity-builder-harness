/** Fixed surface-interactions construction v1. Editable appearance continues to consume
 * its existing policy tokens; standalone and accessibility requirements remain fixed. */
export function surfaceInteractionsStyles():string{
 return '/* Generated from @kanbien/design-system-contracts/construction-styles#surfaceInteractionsStyles; do not edit. */\n'+String.raw`.ds-scrollbar--major{color-scheme:var(--ds-scrollbar-major-scheme,normal);scrollbar-width:var(--ds-scrollbar-major-width,auto);scrollbar-color:var(--ds-scrollbar-major-thumb,var(--ds-colour-text-secondary)) var(--ds-scrollbar-major-track,var(--ds-colour-surface-page));scrollbar-gutter:var(--ds-scrollbar-major-gutter);}
.ds-scrollbar--minor{color-scheme:var(--ds-scrollbar-minor-scheme,normal);scrollbar-width:var(--ds-scrollbar-minor-width,thin);scrollbar-color:var(--ds-scrollbar-minor-thumb,var(--ds-colour-text-secondary)) var(--ds-scrollbar-minor-track,var(--ds-colour-surface-raised));scrollbar-gutter:var(--ds-scrollbar-minor-gutter);}
.ds-scrollbar--tooltip{color-scheme:var(--ds-scrollbar-tooltip-scheme);scrollbar-width:var(--ds-scrollbar-tooltip-width);scrollbar-color:var(--ds-scrollbar-tooltip-colours);scrollbar-gutter:var(--ds-scrollbar-tooltip-gutter);}
/* Non-scrolling shell wrappers must not reserve a second scrollbar gutter.
 * Keep this alongside scrollbar styling: ds-composition outranks ds-layout. */
.ds-shell[data-shell-scroll-boundary]>.ds-shell-body,.ds-shell-region[data-scroll-boundary-owner=true]{scrollbar-gutter:var(--ds-scroll-boundary-owner-gutter);}
.ds-scroll-area{box-sizing:border-box;min-inline-size:0;min-block-size:0;max-block-size:100%;overflow:auto;overscroll-behavior:contain;}
.ds-scroll-area:focus-visible,.ds-resize-bar:focus-visible{outline:3px solid var(--ds-surface-focus,var(--ds-colour-focus-ring));outline-offset:-3px;}
.ds-surfaces{cursor:var(--ds-cursor-default,auto);}
.ds-cursor--default{cursor:var(--ds-cursor-default,auto);}
.ds-cursor--pointer{cursor:var(--ds-cursor-pointer,pointer);}
.ds-cursor--text{cursor:var(--ds-cursor-text,text);}
.ds-cursor--help{cursor:var(--ds-cursor-help,help);}
.ds-cursor--wait{cursor:var(--ds-cursor-wait,wait);}
.ds-cursor--progress{cursor:var(--ds-cursor-progress,progress);}
.ds-cursor--unavailable{cursor:var(--ds-cursor-unavailable,not-allowed);}
.ds-cursor--move{cursor:var(--ds-cursor-move,move);}
.ds-cursor--grab{cursor:var(--ds-cursor-grab,grab);}
.ds-cursor--grabbing{cursor:var(--ds-cursor-grabbing,grabbing);}
.ds-cursor--resize-inline{cursor:var(--ds-cursor-resize-inline,col-resize);}
.ds-cursor--resize-block{cursor:var(--ds-cursor-resize-block,row-resize);}
/* Native preference and accessibility/device escape; never a pointer overlay. */
.ds-native-cursors{cursor:var(--ds-cursor-native-default,auto);}
.ds-native-cursors,.ds-native-cursors :is(.ds-surfaces,.ds-surface,.ds-page-background,.ds-divider,.ds-resize-bar,.ds-scroll-area,.ds-side-panel,.ds-side-panel-frame){--ds-cursor-default:var(--ds-cursor-native-default,auto)!important;--ds-cursor-pointer:var(--ds-cursor-native-pointer,pointer)!important;--ds-cursor-text:var(--ds-cursor-native-text,text)!important;--ds-cursor-help:var(--ds-cursor-native-help,help)!important;--ds-cursor-wait:var(--ds-cursor-native-wait,wait)!important;--ds-cursor-progress:var(--ds-cursor-native-progress,progress)!important;--ds-cursor-unavailable:var(--ds-cursor-native-unavailable,not-allowed)!important;--ds-cursor-move:var(--ds-cursor-native-move,move)!important;--ds-cursor-grab:var(--ds-cursor-native-grab,grab)!important;--ds-cursor-grabbing:var(--ds-cursor-native-grabbing,grabbing)!important;--ds-cursor-resize-inline:var(--ds-cursor-native-resize-inline,col-resize)!important;--ds-cursor-resize-block:var(--ds-cursor-native-resize-block,row-resize)!important;}
@media(forced-colors:active),(pointer:coarse){:is(.ds-surfaces,.ds-surface,.ds-page-background,.ds-divider,.ds-resize-bar,.ds-scroll-area,.ds-side-panel,.ds-side-panel-frame){--ds-cursor-default:var(--ds-cursor-native-default,auto)!important;--ds-cursor-pointer:var(--ds-cursor-native-pointer,pointer)!important;--ds-cursor-text:var(--ds-cursor-native-text,text)!important;--ds-cursor-help:var(--ds-cursor-native-help,help)!important;--ds-cursor-wait:var(--ds-cursor-native-wait,wait)!important;--ds-cursor-progress:var(--ds-cursor-native-progress,progress)!important;--ds-cursor-unavailable:var(--ds-cursor-native-unavailable,not-allowed)!important;--ds-cursor-move:var(--ds-cursor-native-move,move)!important;--ds-cursor-grab:var(--ds-cursor-native-grab,grab)!important;--ds-cursor-grabbing:var(--ds-cursor-native-grabbing,grabbing)!important;--ds-cursor-resize-inline:var(--ds-cursor-native-resize-inline,col-resize)!important;--ds-cursor-resize-block:var(--ds-cursor-native-resize-block,row-resize)!important;}}
.ds-resize-bar{box-sizing:border-box;position:relative;display:flex;align-items:center;justify-content:center;flex:none;touch-action:none;user-select:none;color:var(--ds-resize-colour,var(--ds-colour-border-control));background:var(--ds-resize-track,transparent);}
.ds-resize-bar[aria-orientation=vertical]{inline-size:24px;min-block-size:44px;align-self:stretch;cursor:var(--ds-cursor-resize-inline,col-resize);}
.ds-resize-bar[aria-orientation=horizontal]{block-size:24px;min-inline-size:44px;align-self:stretch;cursor:var(--ds-cursor-resize-block,row-resize);}
.ds-resize-bar[aria-orientation=vertical][data-resize-edge=end]{margin-inline-start:var(--ds-resize-gap,0px);justify-content:flex-start;}
.ds-resize-bar[aria-orientation=vertical][data-resize-edge=start]{margin-inline-end:var(--ds-resize-gap,0px);justify-content:flex-end;}
.ds-resize-bar[aria-orientation=horizontal][data-resize-edge=end]{margin-block-start:var(--ds-resize-gap,0px);align-items:flex-start;}
.ds-resize-bar[aria-orientation=horizontal][data-resize-edge=start]{margin-block-end:var(--ds-resize-gap,0px);align-items:flex-end;}
.ds-resize-bar>span{display:block;background:currentColor;border-radius:var(--ds-resize-radius,12px);pointer-events:none;}
.ds-resize-bar[aria-orientation=vertical]>span{inline-size:var(--ds-resize-line-width,2px);block-size:100%;}
.ds-resize-bar[aria-orientation=horizontal]>span{block-size:var(--ds-resize-line-width,2px);inline-size:100%;}
.ds-resize-bar:is(:hover,:focus-visible,:active){color:var(--ds-resize-hover-colour,var(--ds-colour-focus-ring));}
.ds-resize-bar[data-resize-appearance]:not([data-resize-appearance=line])[aria-orientation=vertical]>span{block-size:min(100%,var(--ds-resize-length,48px));}
.ds-resize-bar[data-resize-appearance]:not([data-resize-appearance=line])[aria-orientation=horizontal]>span{inline-size:min(100%,var(--ds-resize-length,48px));}
.ds-resize-bar[data-resize-appearance=double][aria-orientation=vertical]>span{inline-size:calc(var(--ds-resize-line-width,2px) * 2 + 4px);background:linear-gradient(90deg,currentColor 0 var(--ds-resize-line-width,2px),transparent var(--ds-resize-line-width,2px) calc(var(--ds-resize-line-width,2px) + 4px),currentColor calc(var(--ds-resize-line-width,2px) + 4px));}
.ds-resize-bar[data-resize-appearance=double][aria-orientation=horizontal]>span{block-size:calc(var(--ds-resize-line-width,2px) * 2 + 4px);background:linear-gradient(currentColor 0 var(--ds-resize-line-width,2px),transparent var(--ds-resize-line-width,2px) calc(var(--ds-resize-line-width,2px) + 4px),currentColor calc(var(--ds-resize-line-width,2px) + 4px));}
.ds-resize-bar[data-resize-appearance=grip]>span{background:radial-gradient(circle,currentColor calc(var(--ds-resize-line-width,2px) / 2),transparent calc(var(--ds-resize-line-width,2px) / 2 + .5px));background-size:calc(var(--ds-resize-line-width,2px) + 4px) calc(var(--ds-resize-line-width,2px) + 4px);border-radius:0;}
.ds-resize-bar[data-resize-appearance=grip][aria-orientation=vertical]>span{inline-size:calc((var(--ds-resize-line-width,2px) + 4px) * 2);}
.ds-resize-bar[data-resize-appearance=grip][aria-orientation=horizontal]>span{block-size:calc((var(--ds-resize-line-width,2px) + 4px) * 2);}
@media(forced-colors:none){@supports selector(::-webkit-scrollbar){
 .ds-scrollbar--tooltip{scrollbar-width:var(--ds-scrollbar-tooltip-webkit-width);scrollbar-color:var(--ds-scrollbar-tooltip-webkit-colours);}
 .ds-scrollbar--tooltip::-webkit-scrollbar{width:var(--ds-scrollbar-tooltip-thickness);height:var(--ds-scrollbar-tooltip-thickness);}
 .ds-scrollbar--tooltip::-webkit-scrollbar-track,.ds-scrollbar--tooltip::-webkit-scrollbar-corner{background:var(--ds-scrollbar-tooltip-track);}
 .ds-scrollbar--tooltip::-webkit-scrollbar-thumb{background:var(--ds-scrollbar-tooltip-thumb);border:var(--ds-scrollbar-tooltip-inset) var(--ds-scrollbar-tooltip-inset-style) var(--ds-scrollbar-tooltip-inset-colour);background-clip:var(--ds-scrollbar-tooltip-clip);border-radius:var(--ds-scrollbar-tooltip-radius);}
 .ds-scrollbar--tooltip::-webkit-scrollbar-thumb:hover{background-color:var(--ds-scrollbar-tooltip-hover);}
 .ds-scrollbar--major{scrollbar-width:var(--ds-scrollbar-major-webkit-width,auto);scrollbar-color:var(--ds-scrollbar-major-webkit-colours,var(--ds-colour-text-secondary) var(--ds-colour-surface-page));}
 .ds-scrollbar--minor{scrollbar-width:var(--ds-scrollbar-minor-webkit-width,thin);scrollbar-color:var(--ds-scrollbar-minor-webkit-colours,var(--ds-colour-text-secondary) var(--ds-colour-surface-raised));}
 .ds-scrollbar--major::-webkit-scrollbar{width:var(--ds-scrollbar-major-thickness,auto);height:var(--ds-scrollbar-major-thickness,auto);}
 .ds-scrollbar--minor::-webkit-scrollbar{width:var(--ds-scrollbar-minor-thickness,auto);height:var(--ds-scrollbar-minor-thickness,auto);}
 .ds-scrollbar--major::-webkit-scrollbar-track,.ds-scrollbar--major::-webkit-scrollbar-corner{background:var(--ds-scrollbar-major-track,var(--ds-colour-surface-page));}
 .ds-scrollbar--minor::-webkit-scrollbar-track,.ds-scrollbar--minor::-webkit-scrollbar-corner{background:var(--ds-scrollbar-minor-track,var(--ds-colour-surface-raised));}
 .ds-scrollbar--major::-webkit-scrollbar-thumb{background:var(--ds-scrollbar-major-thumb,var(--ds-colour-text-secondary));border:var(--ds-scrollbar-major-inset,0px) solid transparent;background-clip:padding-box;border-radius:var(--ds-scrollbar-major-radius,0px);}
 .ds-scrollbar--minor::-webkit-scrollbar-thumb{background:var(--ds-scrollbar-minor-thumb,var(--ds-colour-text-secondary));border:var(--ds-scrollbar-minor-inset,0px) solid transparent;background-clip:padding-box;border-radius:var(--ds-scrollbar-minor-radius,0px);}
 .ds-scrollbar--major::-webkit-scrollbar-thumb:hover{background-color:var(--ds-scrollbar-major-hover,var(--ds-colour-text-secondary));}
 .ds-scrollbar--minor::-webkit-scrollbar-thumb:hover{background-color:var(--ds-scrollbar-minor-hover,var(--ds-colour-text-secondary));}
}}
@media(forced-colors:active){.ds-scrollbar--tooltip{scrollbar-color:var(--ds-scrollbar-tooltip-forced-colours);scrollbar-width:var(--ds-scrollbar-tooltip-forced-width);}.ds-scrollbar--major,.ds-scrollbar--minor{scrollbar-color:auto;scrollbar-width:auto;}.ds-resize-bar{color:ButtonText;}.ds-resize-bar>span{background:currentColor!important;}.ds-resize-bar:is(:hover,:focus-visible,:active){color:Highlight;}}
`;
}
