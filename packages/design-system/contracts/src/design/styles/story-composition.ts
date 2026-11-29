/** Fixed story-composition construction v1. Editable appearance continues to consume
 * its existing policy tokens; standalone and accessibility requirements remain fixed. */
export function storyCompositionStyles():string{
 return '/* Generated from @kanbien/design-system-contracts/construction-styles#storyCompositionStyles; do not edit. */\n'+String.raw`/* Opt-in shared page composition. Values remain relative to selected profile/type roles. */
.ds-page-layout[data-page-composition=story] {font-size:clamp(1.125rem,var(--ds-typography-paragraph-font-size),1.25rem);}
.ds-page-layout[data-page-composition=story] .ds-page-section {padding-block:clamp(2.5rem,var(--ds-page-section-space),6rem);}
.ds-page-layout[data-page-composition=story] .ds-page-section[data-page-section=hero] {padding-block:clamp(2rem,calc(var(--ds-page-section-space)*.75),4rem);}
.ds-page-layout[data-page-composition=story] .ds-page-section[data-page-section=intro] {padding-block:clamp(3rem,calc(var(--ds-page-section-space)*1.25),7rem) clamp(3rem,calc(var(--ds-page-section-space)*1.5),8rem);}
.ds-page-layout[data-page-composition=story] .ds-page-section[data-page-section=closing] {padding-block:clamp(1.5rem,calc(var(--ds-page-section-space)*.5),3rem);}
.ds-page-layout[data-page-composition=story] .ds-page-section-content[data-page-width=reading] {max-inline-size:min(100%,var(--ds-container-maximum-reading),68ch);}
.ds-page-layout[data-page-composition=story] .ds-page-section[data-page-text-align=center] .ds-page-section-content[data-page-width=reading] {margin-inline:auto;}
.ds-page-layout[data-page-composition=story] .ds-page-section[data-page-text-align=end] .ds-page-section-content[data-page-width=reading] {margin-inline-start:auto;}
.ds-page-layout[data-page-composition=story] .ds-page-section-content > .ds-type {margin-block-end:1.125rem;}
.ds-page-layout[data-page-composition=story] .ds-page-section-content > :last-child {margin-block-end:0;}
.ds-page-layout[data-page-composition=story] .ds-type--paragraph {font-size:clamp(1.125rem,var(--ds-type-size),1.25rem);line-height:max(1.65,var(--ds-type-leading));max-inline-size:68ch;}
.ds-page-layout[data-page-composition=story] .ds-type--eyebrow {font-size:min(var(--ds-type-size),.75rem);letter-spacing:max(var(--ds-type-tracking),.08em);line-height:1.4;}
.ds-page-layout[data-page-composition=story] .ds-page-section-content > .ds-type--eyebrow {margin-block-end:1rem;}
.ds-page-layout[data-page-composition=story] .ds-type--banner {font-size:min(var(--ds-type-size),clamp(2.75rem,7.5cqi,5.25rem));line-height:clamp(1.05,var(--ds-type-leading),1.15);max-inline-size:16ch;text-wrap:balance;margin-block-end:1.5rem;}
.ds-page-layout[data-page-composition=story] .ds-type--subtitle {font-size:clamp(1.0625rem,var(--ds-type-size),1.25rem);line-height:1.55;max-inline-size:44ch;}
.ds-page-layout[data-page-composition=story] .ds-type--heading-2 {font-size:min(var(--ds-type-size),clamp(1.75rem,3.2cqi,2.25rem));line-height:clamp(1.15,var(--ds-type-leading),1.3);max-inline-size:28ch;text-wrap:balance;margin-block-end:1.5rem;}
.ds-page-layout[data-page-composition=story] .ds-type--heading-3 {font-size:min(var(--ds-type-size),1.5rem);line-height:1.3;text-wrap:balance;margin-block-end:1rem;}
.ds-page-layout[data-page-composition=story] .ds-page-card .ds-type--eyebrow {margin-block-end:1.25rem;}
.ds-page-layout[data-page-composition=story] .ds-page-card .ds-type--paragraph {margin-block-end:1rem;}
.ds-page-layout[data-page-composition=story] .ds-page-card > :last-child {margin-block-end:0;}
.ds-page-layout[data-page-composition=story] .ds-quote {font-size:min(var(--ds-type-size),1.25rem);line-height:1.6;margin-block-start:2rem;padding-inline-start:1.25rem;border-inline-start:2px solid currentColor;max-inline-size:52ch;}
.ds-page-layout[data-page-composition=story] .ds-page-section[data-page-text-align=center] :is(.ds-type--banner,.ds-type--subtitle) {margin-inline:auto;}
.ds-page-layout[data-page-composition=story] .ds-page-section:is([data-page-text-align=end],[data-page-text-align=right]) :is(.ds-type--banner,.ds-type--subtitle) {margin-inline-start:auto;}

.ds-page-layout[data-page-composition=story] .ds-page-section[data-page-text-align=right] :is(.ds-type--banner,.ds-type--subtitle,.ds-page-section-content[data-page-width=reading]) {margin-left:auto;margin-right:0;}
.ds-page-layout[data-page-composition=story] .ds-page-section[data-page-text-align=left] :is(.ds-type--banner,.ds-type--subtitle,.ds-page-section-content[data-page-width=reading]) {margin-left:0;margin-right:auto;}

.ds-page-layout[data-page-composition=story] .ds-page-tag {display:inline-block;max-inline-size:100%;padding:.4em .7em;border-radius:.25rem;}
.ds-page-layout[data-page-composition=story] .ds-page-actions {display:flex;flex-wrap:wrap;gap:.75rem;margin-block-start:2rem;}
.ds-page-layout[data-page-composition=story] .ds-page-actions > a {display:inline-flex;align-items:center;justify-content:center;padding:.7em 1em;max-inline-size:100%;box-sizing:border-box;border-radius:.3rem;font:inherit;text-decoration:none;}
.ds-page-layout[data-page-composition=story] .ds-page-actions > .ds-colour-action {color:var(--ds-colour-action-primary-foreground);}
.ds-page-layout[data-page-composition=story] .ds-page-actions > .ds-colour-secondary {color:var(--ds-colour-action-secondary-foreground);}
`;
}
