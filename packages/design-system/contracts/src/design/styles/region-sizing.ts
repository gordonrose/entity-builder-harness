/** Fixed region-sizing construction v1. Editable appearance continues to consume
 * its existing policy tokens; standalone and accessibility requirements remain fixed. */
export function regionSizingStyles():string{
 return '/* Generated from @kanbien/design-system-contracts/construction-styles#regionSizingStyles; do not edit. */\n'+String.raw`.ds-region {box-sizing:border-box;min-inline-size:0;block-size:var(--ds-region-size,auto);min-block-size:var(--ds-region-minimum,0px);max-block-size:var(--ds-region-maximum,none);padding-block:var(--ds-region-padding,0px);overflow-wrap:anywhere;}
.ds-region[data-ds-region-mode="fixed"],.ds-region[data-ds-region-mode="fill-parent"],.ds-region[data-ds-region-mode="bounded"] {overflow:auto;min-block-size:0;}
.ds-region[data-ds-region-mode="fill-parent"] {flex:1 1 0;}
.ds-region:focus-visible {outline:3px solid currentColor;outline-offset:-3px;}
.ds-height-region{box-sizing:var(--ds-height-box-sizing);min-inline-size:var(--ds-height-minimum-inline);block-size:var(--ds-height-size);min-block-size:var(--ds-height-minimum);max-block-size:var(--ds-height-maximum);overflow:var(--ds-height-overflow);}
.ds-height-region-content{display:var(--ds-height-content-display);}
`;
}
