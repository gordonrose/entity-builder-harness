import {layoutBreakpoints} from '../layout-breakpoints';
/** Fixed typography construction v1. Editable appearance continues to consume
 * its existing policy tokens; standalone and accessibility requirements remain fixed. */
export const listMarkerStackWidth=16;
export function typographyStyles():string{
 return '/* Generated from @kanbien/design-system-contracts/construction-styles#typographyStyles; do not edit. */\n'+String.raw`/* Shared role recipe; values come only from generated design scopes. */
.ds-type {
  margin: 0;
  margin-block-end: var(--ds-type-space);
  min-inline-size: 0;
  max-inline-size: 100%;
  font-family: var(--ds-type-family);
  font-size: var(--ds-type-size);
  font-weight: var(--ds-type-weight);
  font-style: var(--ds-type-style);
  letter-spacing: var(--ds-type-tracking);
  font-kerning: var(--ds-type-kerning);
  line-height: var(--ds-type-leading);
  overflow-wrap: anywhere;
}
.ds-type--eyebrow { text-transform: var(--ds-typography-eyebrow-text-transform); }
/* Profile scales are upper targets; narrow grid containers retain readable caps. */
@container ds-grid (max-width: ${layoutBreakpoints.xs}rem) {
  .ds-design[data-ds-typography] .ds-type--title { font-size: min(var(--ds-type-size), 3rem); }
  .ds-design[data-ds-typography] .ds-type--heading-1 { font-size: min(var(--ds-type-size), 2.5rem); }
  .ds-design[data-ds-typography] .ds-type--heading-2 { font-size: min(var(--ds-type-size), 2rem); }
}
.ds-quote { padding-inline-start: var(--ds-typography-quote-padding); margin-inline: 0; border-inline-start: 2px solid var(--ds-colour-border-control,currentColor); }
.ds-code-block { overflow-x: auto; padding: var(--ds-typography-code-padding); white-space: pre; overflow-wrap: normal; background:var(--ds-colour-surface-section,Canvas);color:var(--ds-colour-text-primary,CanvasText);border:1px solid var(--ds-colour-border-control,currentColor);border-radius:var(--ds-surface-radius,0); }
.ds-code-block > code { font: inherit; }
.ds-code-block:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }
.ds-list-scope {
  container: ds-list / inline-size; inline-size: 100%; min-inline-size: 0;
  margin-block-end: var(--ds-typography-paragraph-space-after);
  font-family: var(--ds-typography-paragraph-font-family);
  font-size: var(--ds-typography-paragraph-font-size); line-height: var(--ds-typography-paragraph-line-height);
  font-weight: var(--ds-typography-paragraph-font-weight);
  font-style: var(--ds-typography-paragraph-font-style);
  letter-spacing: var(--ds-typography-paragraph-letter-spacing);
  font-kerning: var(--ds-typography-paragraph-font-kerning);
  overflow-wrap: anywhere;
}
.ds-list { margin: 0; padding-inline-start: var(--ds-typography-list-indent); }
.ds-list-item { min-inline-size: 0; }
.ds-list-item + .ds-list-item { margin-block-start: var(--ds-typography-list-item-gap); }
.ds-list .ds-list-scope { margin-block: var(--ds-typography-list-item-gap) 0; }
@counter-style ds-hollow-square { system: cyclic; symbols: "\25A1"; suffix: " "; fallback: square; }
.ds-list[data-list-marker="disc"] { list-style-type: disc; }
.ds-list[data-list-marker="circle"] { list-style-type: circle; }
.ds-list[data-list-marker="square"] { list-style-type: square; }
.ds-list[data-list-marker="hollow-square"] { list-style-type: ds-hollow-square; }
.ds-list[data-list-marker="decimal"] { list-style-type: decimal; }
.ds-list[data-list-marker="lower-alpha"] { list-style-type: lower-alpha; }
.ds-list[data-list-marker="lower-roman"] { list-style-type: lower-roman; }
@container ds-list (max-width: ${listMarkerStackWidth}rem) {
  .ds-list { list-style-position: inside; padding-inline-start: min(0.5rem, 4cqi); }
}
.ds-type--title {
  --ds-type-family: var(--ds-typography-title-font-family);
  --ds-type-style: var(--ds-typography-title-font-style);
  --ds-type-tracking: var(--ds-typography-title-letter-spacing);
  --ds-type-kerning: var(--ds-typography-title-font-kerning);
  --ds-type-size: var(--ds-typography-title-font-size);
  --ds-type-weight: var(--ds-typography-title-font-weight);
  --ds-type-leading: var(--ds-typography-title-line-height);
  --ds-type-space: var(--ds-typography-title-space-after);
}
.ds-type--subtitle {
  --ds-type-family: var(--ds-typography-subtitle-font-family);
  --ds-type-style: var(--ds-typography-subtitle-font-style);
  --ds-type-tracking: var(--ds-typography-subtitle-letter-spacing);
  --ds-type-kerning: var(--ds-typography-subtitle-font-kerning);
  --ds-type-size: var(--ds-typography-subtitle-font-size);
  --ds-type-weight: var(--ds-typography-subtitle-font-weight);
  --ds-type-leading: var(--ds-typography-subtitle-line-height);
  --ds-type-space: var(--ds-typography-subtitle-space-after);
}
.ds-type--eyebrow {
  --ds-type-family: var(--ds-typography-eyebrow-font-family);
  --ds-type-style: var(--ds-typography-eyebrow-font-style);
  --ds-type-tracking: var(--ds-typography-eyebrow-letter-spacing);
  --ds-type-kerning: var(--ds-typography-eyebrow-font-kerning);
  --ds-type-size: var(--ds-typography-eyebrow-font-size);
  --ds-type-weight: var(--ds-typography-eyebrow-font-weight);
  --ds-type-leading: var(--ds-typography-eyebrow-line-height);
  --ds-type-space: var(--ds-typography-eyebrow-space-after);
}
.ds-type--heading-1 {
  --ds-type-family: var(--ds-typography-heading-1-font-family);
  --ds-type-style: var(--ds-typography-heading-1-font-style);
  --ds-type-tracking: var(--ds-typography-heading-1-letter-spacing);
  --ds-type-kerning: var(--ds-typography-heading-1-font-kerning);
  --ds-type-size: var(--ds-typography-heading-1-font-size);
  --ds-type-weight: var(--ds-typography-heading-1-font-weight);
  --ds-type-leading: var(--ds-typography-heading-1-line-height);
  --ds-type-space: var(--ds-typography-heading-1-space-after);
}
.ds-type--heading-2 {
  --ds-type-family: var(--ds-typography-heading-2-font-family);
  --ds-type-style: var(--ds-typography-heading-2-font-style);
  --ds-type-tracking: var(--ds-typography-heading-2-letter-spacing);
  --ds-type-kerning: var(--ds-typography-heading-2-font-kerning);
  --ds-type-size: var(--ds-typography-heading-2-font-size);
  --ds-type-weight: var(--ds-typography-heading-2-font-weight);
  --ds-type-leading: var(--ds-typography-heading-2-line-height);
  --ds-type-space: var(--ds-typography-heading-2-space-after);
}
.ds-type--heading-3 {
  --ds-type-family: var(--ds-typography-heading-3-font-family);
  --ds-type-style: var(--ds-typography-heading-3-font-style);
  --ds-type-tracking: var(--ds-typography-heading-3-letter-spacing);
  --ds-type-kerning: var(--ds-typography-heading-3-font-kerning);
  --ds-type-size: var(--ds-typography-heading-3-font-size);
  --ds-type-weight: var(--ds-typography-heading-3-font-weight);
  --ds-type-leading: var(--ds-typography-heading-3-line-height);
  --ds-type-space: var(--ds-typography-heading-3-space-after);
}
.ds-type--heading-4 {
  --ds-type-family: var(--ds-typography-heading-4-font-family);
  --ds-type-style: var(--ds-typography-heading-4-font-style);
  --ds-type-tracking: var(--ds-typography-heading-4-letter-spacing);
  --ds-type-kerning: var(--ds-typography-heading-4-font-kerning);
  --ds-type-size: var(--ds-typography-heading-4-font-size);
  --ds-type-weight: var(--ds-typography-heading-4-font-weight);
  --ds-type-leading: var(--ds-typography-heading-4-line-height);
  --ds-type-space: var(--ds-typography-heading-4-space-after);
}
.ds-type--heading-5 {
  --ds-type-family: var(--ds-typography-heading-5-font-family);
  --ds-type-style: var(--ds-typography-heading-5-font-style);
  --ds-type-tracking: var(--ds-typography-heading-5-letter-spacing);
  --ds-type-kerning: var(--ds-typography-heading-5-font-kerning);
  --ds-type-size: var(--ds-typography-heading-5-font-size);
  --ds-type-weight: var(--ds-typography-heading-5-font-weight);
  --ds-type-leading: var(--ds-typography-heading-5-line-height);
  --ds-type-space: var(--ds-typography-heading-5-space-after);
}
.ds-type--heading-6 {
  --ds-type-family: var(--ds-typography-heading-6-font-family);
  --ds-type-style: var(--ds-typography-heading-6-font-style);
  --ds-type-tracking: var(--ds-typography-heading-6-letter-spacing);
  --ds-type-kerning: var(--ds-typography-heading-6-font-kerning);
  --ds-type-size: var(--ds-typography-heading-6-font-size);
  --ds-type-weight: var(--ds-typography-heading-6-font-weight);
  --ds-type-leading: var(--ds-typography-heading-6-line-height);
  --ds-type-space: var(--ds-typography-heading-6-space-after);
}
.ds-type--paragraph {
  --ds-type-family: var(--ds-typography-paragraph-font-family);
  --ds-type-style: var(--ds-typography-paragraph-font-style);
  --ds-type-tracking: var(--ds-typography-paragraph-letter-spacing);
  --ds-type-kerning: var(--ds-typography-paragraph-font-kerning);
  --ds-type-size: var(--ds-typography-paragraph-font-size);
  --ds-type-weight: var(--ds-typography-paragraph-font-weight);
  --ds-type-leading: var(--ds-typography-paragraph-line-height);
  --ds-type-space: var(--ds-typography-paragraph-space-after);
}
.ds-type--code {
  --ds-type-family: var(--ds-typography-code-font-family);
  --ds-type-style: var(--ds-typography-code-font-style);
  --ds-type-tracking: var(--ds-typography-code-letter-spacing);
  --ds-type-kerning: var(--ds-typography-code-font-kerning);
  --ds-type-size: var(--ds-typography-code-font-size);
  --ds-type-weight: var(--ds-typography-code-font-weight);
  --ds-type-leading: var(--ds-typography-code-line-height);
  --ds-type-space: var(--ds-typography-code-space-after);
}
.ds-type--quote {
  --ds-type-family: var(--ds-typography-quote-font-family);
  --ds-type-style: var(--ds-typography-quote-font-style);
  --ds-type-tracking: var(--ds-typography-quote-letter-spacing);
  --ds-type-kerning: var(--ds-typography-quote-font-kerning);
  --ds-type-size: var(--ds-typography-quote-font-size);
  --ds-type-weight: var(--ds-typography-quote-font-weight);
  --ds-type-leading: var(--ds-typography-quote-line-height);
  --ds-type-space: var(--ds-typography-quote-space-after);
}
.ds-type--caption {
  --ds-type-family: var(--ds-typography-caption-font-family);
  --ds-type-style: var(--ds-typography-caption-font-style);
  --ds-type-tracking: var(--ds-typography-caption-letter-spacing);
  --ds-type-kerning: var(--ds-typography-caption-font-kerning);
  --ds-type-size: var(--ds-typography-caption-font-size);
  --ds-type-weight: var(--ds-typography-caption-font-weight);
  --ds-type-leading: var(--ds-typography-caption-line-height);
  --ds-type-space: var(--ds-typography-caption-space-after);
}
.ds-type--helper {
  --ds-type-family: var(--ds-typography-helper-font-family);
  --ds-type-style: var(--ds-typography-helper-font-style);
  --ds-type-tracking: var(--ds-typography-helper-letter-spacing);
  --ds-type-kerning: var(--ds-typography-helper-font-kerning);
  --ds-type-size: var(--ds-typography-helper-font-size);
  --ds-type-weight: var(--ds-typography-helper-font-weight);
  --ds-type-leading: var(--ds-typography-helper-line-height);
  --ds-type-space: var(--ds-typography-helper-space-after);
}

/* Marketing roles are short-display intents, not synthetic faces or heading ranks. */
.ds-type--banner { font-synthesis: none; }
.ds-type--banner {
  --ds-type-family: var(--ds-typography-banner-font-family);
  --ds-type-style: var(--ds-typography-banner-font-style);
  --ds-type-tracking: var(--ds-typography-banner-letter-spacing);
  --ds-type-kerning: var(--ds-typography-banner-font-kerning);
  --ds-type-size: var(--ds-typography-banner-font-size);
  --ds-type-weight: var(--ds-typography-banner-font-weight);
  --ds-type-leading: var(--ds-typography-banner-line-height);
  --ds-type-space: var(--ds-typography-banner-space-after);
}
@container ds-grid (max-width: ${layoutBreakpoints.xs}rem) {
  .ds-type--banner { font-size: min(var(--ds-type-size), 3rem); }
}
`;
}
