import {layoutBreakpoints} from '../layout-breakpoints';

/** Fixed page-layout construction v1. Editable appearance continues to consume
 * its existing policy tokens; standalone and accessibility requirements remain fixed. */
export function pageLayoutStyles():string{
 return '/* Generated from @kanbien/design-system-contracts/construction-styles#pageLayoutStyles; do not edit. */\n'+String.raw`.ds-page-layout {font-family:var(--ds-typography-paragraph-font-family);font-size:var(--ds-typography-paragraph-font-size);line-height:var(--ds-typography-paragraph-line-height);min-inline-size:0;overflow-wrap:anywhere;}
.ds-page-section {min-inline-size:0;padding-block:var(--ds-page-section-space);box-sizing:border-box;}
.ds-page-section[data-page-section=hero] {min-block-size:var(--ds-page-hero-minimum);display:grid;align-content:end;}
.ds-page-section-content {min-inline-size:0;container:ds-grid/inline-size;}
.ds-page-card {min-inline-size:0;block-size:100%;box-sizing:border-box;padding:var(--ds-page-card-padding);overflow-wrap:anywhere;}
.ds-page-section-content .ds-type--banner {font-size:min(var(--ds-type-size),clamp(2.5rem,8cqi,12rem));}
.ds-page-card :is(input,textarea) {inline-size:100%;max-inline-size:100%;min-inline-size:0;box-sizing:border-box;font:inherit;}
.ds-page-layout :focus-visible {outline:3px solid currentColor;outline-offset:3px;}

/* Enlarged rem padding must leave room for content in a narrow allocation. */
@container ds-grid (max-width:${layoutBreakpoints.xs}rem) {
 .ds-page-card {padding:min(var(--ds-page-card-padding),var(--ds-spacing-content-gap));}
}

.ds-page-section[data-page-text-align=start] {text-align:start;}
.ds-page-section[data-page-text-align=end] {text-align:end;}
.ds-page-section[data-page-text-align=left] {text-align:left;}
.ds-page-section[data-page-text-align=right] {text-align:right;}
.ds-page-section[data-page-text-align=center] {text-align:center;}
.ds-page-section[data-page-section=hero][data-page-text-align=center] {align-content:center;}
`;
}
