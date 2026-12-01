/** Fixed slider construction v1. Editable sizes arrive as --ds-slider-* settings and colours
 * as the shared --ds-field-* state colours; each choice is selected by a data-ds-slider-* attribute.
 * Positions are 0–1 fractions (--ds-slider-at/end/progress) measured between thumb centres. */
export function sliderStyles():string{
 return '/* Generated from @kanbien/design-system-contracts/construction-styles#sliderStyles; do not edit. */\n'+String.raw`.ds-field[data-ds-field-kind="slider"] .ds-field__label-row {display:flex;align-items:baseline;justify-content:space-between;gap:.5rem;min-inline-size:0;}
.ds-slider__value {flex:none;font-variant-numeric:tabular-nums;color:var(--ds-field-rest-label,var(--ds-colour-text-primary,CanvasText));font-size:var(--ds-field-size-label,1em);}
.ds-slider {
 --slider-thumb:var(--ds-slider-thumb-size,1.25rem);--slider-track:var(--ds-slider-track-height,.25rem);
 --slider-thumb-inline:var(--slider-thumb);--slider-thumb-block:var(--slider-thumb);--slider-thumb-radius:50%;
 --slider-control:max(var(--slider-thumb-block),var(--slider-track),1.5rem);
 --slider-inset:calc(var(--slider-thumb-inline) / 2);--slider-span:calc(100% - 2 * var(--slider-inset));
 --slider-center:-50%;--slider-gap:.125rem;--slider-mark-gap:.25rem;
 --slider-mark-inline:max(.5rem,calc(var(--slider-track) * .6));--slider-mark-block:var(--slider-mark-inline);--slider-mark-radius:50%;
 --slider-track-colour:var(--ds-field-rest-border,var(--ds-colour-border-control,CanvasText));
 --slider-fill:var(--ds-field-checked-surface,var(--ds-colour-action-primary-background,Highlight));
 --slider-on-fill:var(--ds-field-checked-text,var(--ds-colour-action-primary-foreground,HighlightText));
 --slider-surface:var(--ds-field-rest-surface,var(--ds-colour-surface-raised,Canvas));
 --slider-mark:var(--slider-surface);--slider-mark-active:var(--slider-on-fill);
 display:grid;gap:.25rem;min-inline-size:0;
}
.ds-slider:dir(rtl) {--slider-center:50%;}
.ds-slider[data-ds-slider-thumb="square"] {--slider-thumb-radius:calc(var(--slider-thumb) / 5);}
.ds-slider[data-ds-slider-thumb="pill"] {--slider-thumb-inline:calc(var(--slider-thumb) * 1.5);--slider-thumb-radius:calc(var(--slider-thumb) / 2);}
.ds-slider[data-ds-slider-thumb="bar"] {--slider-thumb-inline:calc(var(--slider-thumb) * .375);--slider-thumb-radius:calc(var(--slider-thumb) / 8);}
.ds-slider:has(.ds-slider__input[aria-invalid="true"]) {--slider-track-colour:var(--ds-field-invalid-border,var(--ds-colour-status-error-foreground,CanvasText));}
.ds-slider:has(.ds-slider__input:disabled) {--slider-track-colour:var(--ds-field-disabled-border,var(--ds-colour-border-control,GrayText));--slider-fill:var(--ds-field-disabled-text,var(--ds-colour-text-secondary,GrayText));--slider-on-fill:var(--ds-field-disabled-surface,var(--ds-colour-surface-section,Canvas));}
.ds-slider__control {position:relative;block-size:var(--slider-control);min-inline-size:0;}
.ds-slider__rail,.ds-slider__segments {position:absolute;inset-inline:0;inset-block-start:calc((var(--slider-control) - var(--slider-track)) / 2);block-size:var(--slider-track);}
.ds-slider__rail {overflow:hidden;border-radius:var(--ds-slider-track-radius,.125rem);background:var(--slider-track-colour);}
.ds-slider__fill {position:absolute;inset-block:0;inset-inline-start:0;inline-size:calc(var(--slider-inset) + var(--slider-span) * var(--ds-slider-progress,0));background:var(--slider-fill);}
.ds-slider__segment {
 --segment-start-gap:calc(var(--slider-gap) / 2);--segment-end-gap:calc(var(--slider-gap) / 2);--segment-start-extra:0px;--segment-end-extra:0px;
 position:absolute;inset-block:0;
 inset-inline-start:calc(var(--slider-inset) + var(--slider-span) * var(--ds-slider-at,0) + var(--segment-start-gap) - var(--segment-start-extra));
 inline-size:calc(var(--slider-span) * (var(--ds-slider-end,1) - var(--ds-slider-at,0)) - var(--segment-start-gap) - var(--segment-end-gap) + var(--segment-start-extra) + var(--segment-end-extra));
 border-radius:var(--ds-slider-track-radius,.125rem);background:var(--slider-track-colour);
}
.ds-slider__segment[data-edge~="start"] {--segment-start-gap:0px;--segment-start-extra:var(--slider-inset);}
.ds-slider__segment[data-edge~="end"] {--segment-end-gap:0px;--segment-end-extra:var(--slider-inset);}
.ds-slider__segment[data-active] {background:var(--slider-fill);}
.ds-slider[data-ds-slider-fill="false"] .ds-slider__fill {display:none;}
.ds-slider[data-ds-slider-fill="false"] .ds-slider__segment[data-active] {background:var(--slider-track-colour);}
.ds-slider__marks {position:absolute;inset:0;pointer-events:none;}
.ds-slider__mark {position:absolute;inset-block-start:calc(var(--slider-control) / 2);inset-inline-start:calc(var(--slider-inset) + var(--slider-span) * var(--ds-slider-at,0));translate:var(--slider-center) -50%;inline-size:var(--slider-mark-inline);block-size:var(--slider-mark-block);border-radius:var(--slider-mark-radius);background:var(--slider-mark);}
.ds-slider__mark[data-active] {background:var(--slider-mark-active);}
.ds-slider[data-ds-slider-fill="false"] .ds-slider__mark[data-active] {background:var(--slider-mark);}
.ds-slider:is([data-ds-slider-mark-position="above"],[data-ds-slider-mark-position="below"]) {--slider-mark:var(--slider-track-colour);--slider-mark-active:var(--slider-fill);--slider-mark-inline:.5rem;}
.ds-slider[data-ds-slider-mark-position="above"] .ds-slider__mark {inset-block:auto calc(100% + var(--slider-mark-gap));translate:var(--slider-center) 0;}
.ds-slider[data-ds-slider-mark-position="below"] .ds-slider__mark {inset-block-start:calc(100% + var(--slider-mark-gap));translate:var(--slider-center) 0;}
.ds-slider[data-ds-slider-mark-position="above"] .ds-slider__control {margin-block-start:calc(var(--slider-mark-block) + var(--slider-mark-gap));}
.ds-slider[data-ds-slider-mark-position="below"] .ds-slider__control {margin-block-end:calc(var(--slider-mark-block) + var(--slider-mark-gap));}
/* Track dots are rings, so they read on thin tracks (beads) and thick ones (holes) alike. */
.ds-slider[data-ds-slider-marks="dot"][data-ds-slider-mark-position="track"] .ds-slider__mark {box-sizing:border-box;border:.125rem solid var(--slider-track-colour);background:var(--slider-surface);}
.ds-slider[data-ds-slider-marks="dot"][data-ds-slider-mark-position="track"] .ds-slider__mark[data-active] {border-color:var(--slider-fill);}
.ds-slider[data-ds-slider-fill="false"][data-ds-slider-marks="dot"][data-ds-slider-mark-position="track"] .ds-slider__mark[data-active] {border-color:var(--slider-track-colour);background:var(--slider-surface);}
.ds-slider[data-ds-slider-marks="line"] {--slider-mark-inline:.125rem;--slider-mark-block:max(var(--slider-track),.5rem);--slider-mark-radius:0;}
.ds-slider[data-ds-slider-marks="line"]:is([data-ds-slider-mark-position="above"],[data-ds-slider-mark-position="below"]) {--slider-mark-inline:.125rem;--slider-mark-block:.5rem;}
.ds-slider[data-ds-slider-marks="notch"] {--slider-mark-inline:.5rem;--slider-mark-block:.3125rem;--slider-mark-radius:0;}
.ds-slider[data-ds-slider-marks="notch"] .ds-slider__mark {clip-path:polygon(0 0,100% 0,50% 100%);}
.ds-slider[data-ds-slider-marks="notch"][data-ds-slider-mark-position="below"] .ds-slider__mark {clip-path:polygon(50% 0,100% 100%,0 100%);}
.ds-slider__bubble {position:absolute;z-index:2;inset-block-end:calc(100% + .375rem);inset-inline-start:calc(var(--slider-inset) + var(--slider-span) * var(--ds-slider-progress,0));translate:var(--slider-center) 0;padding:.125em .5em;border-radius:.375em;background:var(--slider-fill);color:var(--slider-on-fill);font-size:var(--ds-slider-step-label-size,.875em);font-variant-numeric:tabular-nums;white-space:nowrap;pointer-events:none;}
.ds-slider[data-ds-slider-value="thumb"] .ds-slider__control {margin-block-start:calc(var(--ds-slider-step-label-size,.875em) * 1.75 + .5rem);}
.ds-slider__input {position:absolute;z-index:1;inset-inline:0;inset-block-start:0;box-sizing:border-box;inline-size:100%;block-size:var(--slider-control);margin:0;padding:0;appearance:none;-webkit-appearance:none;background:transparent;font:inherit;cursor:pointer;}
.ds-slider__input:disabled {cursor:not-allowed;}
.ds-slider__input:focus-visible {outline:none;}
.ds-slider__input::-webkit-slider-runnable-track {block-size:var(--slider-control);background:transparent;border:0;}
.ds-slider__input::-moz-range-track {block-size:var(--slider-control);background:transparent;border:0;}
.ds-slider__input::-moz-range-progress {background:transparent;}
.ds-slider__input::-webkit-slider-thumb {-webkit-appearance:none;appearance:none;box-sizing:border-box;inline-size:var(--slider-thumb-inline);block-size:var(--slider-thumb-block);margin-block-start:calc((var(--slider-control) - var(--slider-thumb-block)) / 2);border:.125rem solid var(--slider-surface);border-radius:var(--slider-thumb-radius);background:var(--slider-fill);}
.ds-slider__input::-moz-range-thumb {box-sizing:border-box;inline-size:var(--slider-thumb-inline);block-size:var(--slider-thumb-block);border:.125rem solid var(--slider-surface);border-radius:var(--slider-thumb-radius);background:var(--slider-fill);}
.ds-slider__input:focus-visible::-webkit-slider-thumb {outline:var(--ds-field-focus-width,2px) solid var(--ds-field-rest-focusRing,var(--ds-colour-focus-ring,Highlight));outline-offset:.125rem;}
.ds-slider__input:focus-visible::-moz-range-thumb {outline:var(--ds-field-focus-width,2px) solid var(--ds-field-rest-focusRing,var(--ds-colour-focus-ring,Highlight));outline-offset:.125rem;}
.ds-slider__labels {position:relative;min-block-size:calc(1lh + .25em);color:var(--ds-field-rest-helper,var(--ds-colour-text-secondary,CanvasText));font-size:var(--ds-slider-step-label-size,.875em);}
.ds-slider[data-ds-slider-label-position="above"] .ds-slider__labels {order:-1;}
.ds-slider__step-label {position:absolute;inset-block-start:0;inset-inline-start:calc(var(--slider-inset) + var(--slider-span) * var(--ds-slider-at,0));translate:var(--slider-center) 0;white-space:nowrap;}
.ds-slider__step-label[data-edge="start"] {inset-inline-start:0;translate:none;}
.ds-slider__step-label[data-edge="end"] {inset-inline-start:auto;inset-inline-end:0;translate:none;}
.ds-slider[data-ds-slider-selected="bold"] .ds-slider__step-label[data-selected] {font-weight:700;}
.ds-slider[data-ds-slider-selected="colour"] .ds-slider__step-label[data-selected] {color:var(--slider-fill);font-weight:600;}
.ds-slider[data-ds-slider-selected="bubble"] .ds-slider__step-label[data-selected] {padding:0 .5em;border-radius:1em;background:var(--slider-fill);color:var(--slider-on-fill);}
@media(forced-colors:active){.ds-slider{forced-color-adjust:none;--slider-track-colour:CanvasText;--slider-fill:Highlight;--slider-on-fill:HighlightText;--slider-surface:Canvas;}.ds-slider:has(.ds-slider__input:disabled){--slider-track-colour:GrayText;--slider-fill:GrayText;}.ds-slider__labels,.ds-slider__value{color:CanvasText;}}
`;
}
