/** Fixed fields construction v1. Editable appearance continues to consume
 * its existing policy tokens; standalone and accessibility requirements remain fixed. */
export function fieldsStyles():string{
 return '/* Generated from @kanbien/design-system-contracts/construction-styles#fieldsStyles; do not edit. */\n'+String.raw`.ds-field {display:grid;gap:.375rem;min-inline-size:0;color:var(--ds-colour-text-primary,CanvasText);font-family:var(--ds-typography-helper-font-family,system-ui,sans-serif);font-size:var(--ds-typography-helper-font-size,1rem);font-weight:var(--ds-typography-helper-font-weight,400);font-style:var(--ds-typography-helper-font-style,normal);font-kerning:var(--ds-typography-helper-font-kerning,normal);letter-spacing:var(--ds-typography-helper-letter-spacing,normal);line-height:var(--ds-typography-helper-line-height,1.5);}
.ds-field {
 gap:var(--ds-field-size-gap,.375rem);
 --field-base-label:var(--ds-field-rest-label,var(--ds-colour-text-primary,CanvasText));
 --field-label:var(--field-base-label);
 --field-base-helper:var(--ds-field-rest-helper,var(--ds-colour-text-secondary,CanvasText));
 --field-helper:var(--field-base-helper);
 --field-base-error:var(--ds-field-rest-error,var(--ds-colour-status-error-foreground,CanvasText));
 --field-error:var(--field-base-error);
}
.ds-field__label,.ds-field__option-label {font-weight:600;overflow-wrap:anywhere;color:var(--field-label);font-size:var(--ds-field-size-label,1em);}
.ds-field__option-label {font-weight:inherit;}
.ds-field__helper,.ds-field__error {margin:0;overflow-wrap:anywhere;}
.ds-field__helper {color:var(--field-helper);font-size:var(--ds-field-size-helper,1em);}
.ds-field__error {color:var(--field-error);font-size:var(--ds-field-size-error,1em);font-weight:600;}
.ds-field__control {
 box-sizing:border-box;display:block;inline-size:100%;min-inline-size:0;max-inline-size:100%;min-block-size:var(--ds-field-size-minHeight,var(--ds-field-min-height,2.75rem));
 padding:var(--ds-field-size-paddingBlock,var(--ds-field-padding-block,.75rem)) var(--ds-field-padding-inline,.875rem);
 font:inherit;font-size:var(--ds-field-size-controlText,1em);line-height:1.5;border:var(--ds-field-border-width,.0625rem) var(--ds-field-border-style,solid) var(--field-border);
 border-radius:var(--ds-field-radius,.375rem);background:var(--field-surface);color:var(--field-text);
 --field-base-surface:var(--ds-field-rest-surface,var(--ds-colour-surface-raised,Canvas));
 --field-base-text:var(--ds-field-rest-text,var(--ds-colour-text-primary,CanvasText));
 --field-base-border:var(--ds-field-rest-border,var(--ds-colour-border-control,CanvasText));
 --field-surface:var(--field-base-surface);--field-text:var(--field-base-text);--field-border:var(--field-base-border);
 --field-placeholder:var(--ds-field-rest-placeholder,var(--ds-colour-text-secondary,CanvasText));
 --field-indicator:var(--ds-field-rest-indicator,currentColor);
 --field-base-inner-ring:var(--ds-field-rest-innerRing,currentColor);--field-inner-ring:var(--field-base-inner-ring);
 --field-focus-ring:var(--ds-field-rest-focusRing,var(--ds-colour-focus-ring,Highlight));
}
.ds-field--group {margin:0;padding:0;border:0;}
.ds-field--group>legend {padding:0;margin-block-end:var(--ds-field-size-gap,.375rem);}
.ds-field__options {display:grid;gap:var(--ds-field-size-optionGap,.25rem);min-inline-size:0;}
.ds-field__choice-row {display:flex;align-items:center;gap:.75rem;min-inline-size:0;}
.ds-field__choice-row>label {display:flex;align-items:center;min-block-size:2.75rem;flex:1;overflow-wrap:anywhere;cursor:pointer;}
.ds-field__control.ds-field__choice {
 appearance:none;display:grid;place-content:center;flex:none;inline-size:var(--ds-field-size-choice,1.25rem);block-size:var(--ds-field-size-choice,1.25rem);min-block-size:var(--ds-field-size-choice,1.25rem);padding:0;margin:0;
 border-radius:min(var(--ds-field-radius,.375rem),.375rem);cursor:pointer;
}
.ds-field__choice[type=radio] {position:relative;border-radius:50%;}
.ds-field__choice[type=radio]::after {
 content:"";display:var(--ds-field-radio-ring-display,none);position:absolute;inset:0;margin:auto;pointer-events:none;box-sizing:border-box;
 inline-size:min(calc(var(--ds-field-size-choice,1.25rem) * var(--ds-field-size-innerRing,.8)),calc(100% - .125rem));
 block-size:min(calc(var(--ds-field-size-choice,1.25rem) * var(--ds-field-size-innerRing,.8)),calc(100% - .125rem));
 border:var(--ds-field-size-innerRingStroke,.0625rem) solid var(--field-inner-ring);border-radius:50%;
 transition:var(--ds-field-motion-innerRing-transition,none);
}
.ds-field__choice[type=radio]:where(:hover:not(:disabled),:focus)::after {translate:0 var(--ds-field-motion-innerRing-translate,0rem);scale:var(--ds-field-motion-innerRing-scale,1);rotate:var(--ds-field-motion-innerRing-rotate,0deg);}
.ds-field__choice:where(:checked,[type=checkbox]:indeterminate) {
 --field-base-surface:var(--ds-field-checked-surface,var(--ds-colour-action-primary-background,Highlight));
 --field-base-text:var(--ds-field-checked-text,var(--ds-colour-action-primary-foreground,HighlightText));
 --field-base-border:var(--ds-field-checked-border,var(--ds-colour-action-primary-background,Highlight));
 --field-indicator:var(--ds-field-checked-indicator,var(--ds-field-rest-indicator,currentColor));
 --field-base-inner-ring:var(--ds-field-checked-innerRing,var(--ds-field-rest-innerRing,currentColor));
}
.ds-field__choice::before {
 content:"";display:block;box-sizing:border-box;color:var(--field-indicator);background:currentColor;opacity:0;scale:.75;
 --field-indicator-size:calc(var(--ds-field-size-choice,1.25rem) * var(--ds-field-size-indicator,.4));
 inline-size:var(--field-indicator-size);block-size:var(--field-indicator-size);
 transition:var(--ds-field-motion-indicator-transition,none);
}
.ds-field__choice:is(:checked,[type=checkbox]:indeterminate)::before {opacity:1;scale:var(--ds-field-motion-indicator-scale,1);translate:0 var(--ds-field-motion-indicator-translate,0rem);rotate:var(--ds-field-motion-indicator-rotate,0deg);}
.ds-field__choice[type=checkbox]::before {mask:var(--ds-field-symbol-checkbox) center / contain no-repeat;}
.ds-field__choice[type=checkbox]:indeterminate::before {mask:var(--ds-field-symbol-checkboxMixed) center / contain no-repeat;}
/* The checkbox consumes its own inherited/overridden field values without a hidden radius cap. */
.ds-field[data-ds-field-kind=checkbox] .ds-field__choice {border-radius:var(--ds-field-checkbox-radius);}
.ds-field[data-ds-field-kind=checkbox] .ds-field__choice-row {gap:var(--ds-field-choice-labelGap);}
.ds-field[data-ds-field-kind=checkbox] .ds-field__choice-row>label {min-block-size:var(--ds-field-choice-labelMinimum);font-weight:var(--ds-field-choice-labelWeight);}
.ds-field__choice[type=radio]::before {mask:var(--ds-field-symbol-radio) center / contain no-repeat;}
.ds-field__select {position:relative;display:block;min-inline-size:0;--field-chevron:var(--ds-field-rest-chevron,var(--ds-field-rest-text,var(--ds-colour-text-primary,CanvasText)));}
.ds-field__select>.ds-field__control {appearance:none;padding-inline-end:calc(var(--ds-field-padding-inline,.875rem) + var(--ds-field-size-chevron,1rem) + .5rem);}
.ds-field__select::after {
 content:"";position:absolute;pointer-events:none;inline-size:var(--ds-field-size-chevron,1rem);block-size:var(--ds-field-size-chevron,1rem);
 inset-inline-end:var(--ds-field-padding-inline,.875rem);inset-block-start:calc(50% - var(--ds-field-size-chevron,1rem) / 2);
 background-color:var(--field-chevron);mask:var(--ds-field-symbol-select) center / contain no-repeat;
 --field-part-transition:var(--ds-field-motion-chevron-transition,none);
 --field-part-translate:var(--ds-field-motion-chevron-translate,0rem);--field-part-scale:var(--ds-field-motion-chevron-scale,1);--field-part-rotate:var(--ds-field-motion-chevron-rotate,0deg);
}
.ds-field[data-ds-field-kind=textarea] {inline-size:clamp(min(100%,var(--ds-textarea-width-min,0px)),var(--ds-textarea-width-initial,100%),min(100%,var(--ds-textarea-width-max,100%)));max-inline-size:100%;}
textarea.ds-field__control {
 block-size:var(--ds-textarea-height-initial,auto);
 min-inline-size:min(100%,var(--ds-textarea-resize-min-width,12ch));
 min-block-size:max(var(--ds-field-size-minHeight,2.75rem),var(--ds-textarea-height-min,0px));
 max-block-size:var(--ds-textarea-height-max,none);resize:var(--ds-textarea-resize,vertical);
 overflow:auto;
}
textarea.ds-field__control:is(:disabled,[readonly]) {resize:none;}
.ds-simple-select {display:block;position:relative;min-inline-size:0;}
.ds-simple-select__trigger {display:flex;align-items:center;justify-content:space-between;gap:var(--ds-spacing-control-gap,.5rem);text-align:start;cursor:var(--ds-cursor-pointer,pointer);}
.ds-simple-select__trigger>span:first-child {overflow-wrap:anywhere;min-inline-size:0;}
.ds-simple-select__value {display:flex;align-items:center;gap:var(--ds-spacing-control-gap,.5rem);min-inline-size:0;min-block-size:calc(var(--ds-dropdown-row-lines,1) * 1lh);}
.ds-simple-select__value-text,.ds-simple-select__option-copy {min-inline-size:0;overflow-wrap:anywhere;}
.ds-simple-select[data-presentation=inline] .ds-simple-select__value-text {white-space:var(--ds-select-value-white-space);overflow:var(--ds-select-value-overflow);text-overflow:var(--ds-select-value-text-overflow);}
/* lh is the actual control text line box, never the image's intrinsic size. */
.ds-simple-select__thumbnail {display:grid;place-items:center;flex:none;box-sizing:border-box;font-size:var(--ds-field-size-controlText,1em);line-height:1.5;inline-size:calc(var(--ds-dropdown-thumbnail-lines,1) * 1lh);block-size:calc(var(--ds-dropdown-thumbnail-lines,1) * 1lh);aspect-ratio:1;overflow:hidden;border:var(--ds-dropdown-thumbnail-border-width,1px) var(--ds-dropdown-thumbnail-border-style,solid) var(--ds-dropdown-thumbnail-border-colour,var(--ds-colour-border-control,CanvasText));border-radius:var(--ds-dropdown-thumbnail-radius,0px);background:var(--ds-dropdown-surface,var(--ds-colour-surface-section,Canvas));}
.ds-simple-select__trigger .ds-simple-select__thumbnail {font-size:inherit;}
.ds-simple-select__thumbnail img {display:block;inline-size:100%;block-size:100%;object-fit:cover;}
.ds-simple-select__thumbnail-fallback {font-size:1em;line-height:1;}
.ds-simple-select__popup[data-thumbnail] .ds-simple-select__option {display:flex;align-items:center;gap:var(--ds-spacing-control-gap,.5rem);}
.ds-simple-select__popup[data-thumbnail] .ds-simple-select__option-label {font-size:var(--ds-field-size-controlText,1em);}
.ds-simple-select__popup[data-thumbnail] {--ds-dropdown-usable-row:max(var(--ds-dropdown-row-min),calc(var(--ds-dropdown-thumbnail-lines,1) * 1.5 * var(--ds-field-size-controlText,1em) + 2 * var(--ds-spacing-caption-gap,.5rem)));}
.ds-field .ds-simple-select[data-readonly=true] .ds-simple-select__trigger {--field-surface:var(--ds-field-readOnly-surface,var(--ds-colour-surface-section));--field-text:var(--ds-field-readOnly-text,var(--ds-colour-text-primary));--field-border:var(--ds-field-readOnly-border,var(--ds-colour-border-control));cursor:default;}
.ds-simple-select:has(>.ds-simple-select__native>option[value=""]:checked) .ds-simple-select__value-text,.ds-simple-select[data-empty] .ds-simple-select__value-text {font-size:var(--ds-field-size-placeholder,1em);color:var(--field-placeholder);}
.ds-simple-select__arrow {flex:none;inline-size:var(--ds-field-size-chevron,1rem);block-size:var(--ds-field-size-chevron,1rem);background:currentColor;mask:var(--ds-dropdown-arrow) center/contain no-repeat;transition:rotate var(--ds-dropdown-duration,120ms) ease-out;}
.ds-simple-select[data-open=true][data-arrow-behaviour=rotate] .ds-simple-select__arrow {rotate:180deg;}
.ds-simple-select__native {position:absolute;inline-size:1px;block-size:1px;opacity:0;pointer-events:none;clip-path:inset(50%);}
.ds-simple-select__popup {
 --ds-dropdown-row-min:max(2.75rem,calc(var(--ds-dropdown-row-lines,1) * 1.5 * var(--ds-field-size-controlText,1em) + 2 * var(--ds-spacing-caption-gap,.5rem)));
 --ds-dropdown-usable-row:max(var(--ds-dropdown-row-min),calc(1.5 * var(--ds-field-size-controlText,1em) + 1.5 * var(--ds-field-size-helper,1em) + 2 * var(--ds-spacing-caption-gap,.5rem)));
 --ds-dropdown-usable-min:calc(var(--ds-dropdown-usable-row) + 2 * var(--ds-menu-padding,.5rem));
 position:fixed;inset:auto;margin:0;
 inline-size:var(--ds-dropdown-width);
 min-inline-size:min(var(--ds-dropdown-anchor-width),var(--ds-dropdown-viewport-width));
 max-inline-size:min(max(var(--ds-dropdown-anchor-width),var(--ds-dropdown-width-limit)),var(--ds-dropdown-viewport-width));
 min-block-size:min(var(--ds-dropdown-min,4rem),var(--ds-dropdown-available,calc(100dvh - 1rem)));
 max-block-size:min(max(var(--ds-dropdown-max,16rem),var(--ds-dropdown-usable-min)),var(--ds-dropdown-available,calc(100dvh - 1rem)));
}
.ds-simple-select__popup .ds-simple-select__search {
 display:block;box-sizing:border-box;inline-size:100%;min-inline-size:0;
 min-block-size:var(--ds-field-size-minHeight,2.75rem);
 padding-block:var(--ds-field-size-paddingBlock,.75rem);
 padding-inline:calc(var(--ds-menu-padding,.5rem) + var(--ds-spacing-control-gap,.75rem));
 margin:0;border:0;border-radius:0;box-shadow:none;background:transparent;color:inherit;
 font:inherit;font-size:var(--ds-field-size-controlText,1em);line-height:1.5;
}
.ds-simple-select__popup .ds-simple-select__search::placeholder {color:inherit;}
/* Header is outside the scrolling options, not a sticky field over their text. */
.ds-simple-select__popup:has(>.ds-dropdown-surface__header) {--ds-dropdown-search-space:calc(max(var(--ds-field-size-minHeight,2.75rem),calc(1.5 * var(--ds-field-size-controlText,1em) + 2 * var(--ds-field-size-paddingBlock,.75rem))) + var(--ds-divider-width,1px));--ds-dropdown-usable-min:calc(var(--ds-dropdown-usable-row) + var(--ds-dropdown-search-space) + 2 * var(--ds-menu-padding,.5rem));}
.ds-simple-select__popup .ds-simple-select__search:focus {outline-color:var(--ds-dropdown-header-focus,var(--ds-dropdown-focus,var(--ds-colour-focus-ring,Highlight)))!important;outline-offset:-3px!important;}
.ds-simple-select__list {display:grid;gap:var(--ds-menu-gap,.25rem);}
.ds-simple-select__list:focus-visible {outline:2px solid var(--ds-dropdown-focus,var(--ds-colour-focus-ring,Highlight));outline-offset:-2px;}
.ds-simple-select__option {
 display:grid;align-content:center;
 position:relative;box-sizing:border-box;min-block-size:var(--ds-dropdown-row-min,2.75rem);padding-block:var(--ds-spacing-caption-gap,.5rem);padding-inline-start:var(--ds-spacing-control-gap,.75rem);padding-inline-end:calc(var(--ds-spacing-control-gap,.75rem) + 1.5em);
 background:var(--ds-dropdown-rest-surface,var(--ds-dropdown-surface,var(--ds-colour-surface-raised,Canvas)));color:var(--ds-dropdown-rest-text,var(--ds-dropdown-ink,var(--ds-colour-text-primary,CanvasText)));
 overflow-wrap:anywhere;cursor:var(--ds-cursor-pointer,pointer);border-radius:var(--ds-field-radius,.375rem);
 transition:background-color var(--ds-dropdown-duration,120ms) ease-out,color var(--ds-dropdown-duration,120ms) ease-out,box-shadow var(--ds-dropdown-duration,120ms) ease-out;
}
.ds-simple-select__option small {display:block;font:inherit;font-size:var(--ds-field-size-helper,.875em);}
.ds-simple-select__option>span:first-child {font-size:var(--ds-field-size-controlText,1em);}
.ds-simple-select__check {position:absolute;inset-inline-end:var(--ds-spacing-control-gap,.75rem);inset-block-start:var(--ds-spacing-caption-gap,.5rem);font-weight:700;}
.ds-simple-select__option[aria-selected=true] {background:var(--ds-dropdown-checked-surface,var(--ds-colour-accent-subtle,Canvas));color:var(--ds-dropdown-checked-text,var(--ds-colour-accent-on-subtle,CanvasText));}
.ds-simple-select__popup[data-separators=true] .ds-simple-select__option+.ds-simple-select__option::before {content:"";position:absolute;inset-inline:0;inset-block-start:calc(var(--ds-menu-gap,.25rem) / -2);border-block-start:var(--ds-dropdown-separator-width,1px) var(--ds-dropdown-separator-style,solid) var(--ds-dropdown-separator,var(--ds-colour-border-control));pointer-events:none;}
.ds-simple-select__option[data-highlighted] {outline:2px solid currentColor;outline-offset:-2px;}
.ds-simple-select__popup[data-hover-effect=fill] .ds-simple-select__option[data-highlighted] {background:var(--ds-dropdown-hover-surface,var(--ds-colour-surface-section,Canvas));color:var(--ds-dropdown-hover-text,var(--ds-colour-text-primary,CanvasText));}
.ds-simple-select__popup[data-hover-effect=underline] .ds-simple-select__option[data-highlighted]>span:first-child {text-decoration:underline;text-underline-offset:.2em;}
.ds-simple-select__popup[data-click-effect=fill] .ds-simple-select__option:not([aria-disabled=true]):active {background:var(--ds-dropdown-active-surface,var(--ds-colour-action-primary-background));color:var(--ds-dropdown-active-text,var(--ds-colour-action-primary-foreground));}
.ds-simple-select__popup[data-click-effect=inset] .ds-simple-select__option:not([aria-disabled=true]):active {box-shadow:inset 0 2px 0 currentColor;}
.ds-simple-select__option[aria-disabled=true] {background:var(--ds-dropdown-disabled-surface,var(--ds-dropdown-surface));color:var(--ds-dropdown-disabled-text,var(--ds-colour-text-secondary));cursor:var(--ds-cursor-unavailable,not-allowed);}
.ds-simple-select__popup[data-disabled-effect=strike] .ds-simple-select__option[aria-disabled=true]>span:first-child {text-decoration:line-through;}
.ds-simple-select__popup[data-thumbnail][data-hover-effect=underline] .ds-simple-select__option[data-highlighted] .ds-simple-select__option-label {text-decoration:underline;text-underline-offset:.2em;}
.ds-simple-select__popup[data-thumbnail][data-disabled-effect=strike] .ds-simple-select__option[aria-disabled=true] .ds-simple-select__option-label {text-decoration:line-through;}
.ds-simple-select__empty {padding:var(--ds-spacing-caption-gap,.5rem) var(--ds-spacing-control-gap,.75rem);margin:0;}
.ds-simple-select__popup .ds-multiselect-option[data-row-state]{background:var(--ds-multiselect-row-surface);}
.ds-multiselect-options{display:grid;gap:var(--ds-menu-gap,.25rem);}
.ds-multiselect-popup[data-hover-effect=underline] .ds-multiselect-option:hover .ds-field__label{text-decoration:underline;}
.ds-multiselect-popup[data-disabled-effect=strike] .ds-multiselect-option[data-disabled=true] .ds-field__label{text-decoration:line-through;}
.ds-multiselect-footer{display:flex;align-items:center;justify-content:space-between;gap:var(--ds-spacing-control-gap,.5rem);padding:var(--ds-menu-padding,.5rem);}
.ds-multiselect-options :is(h3,p):not(.ds-field__helper):not(.ds-field__error){margin-block:0 var(--ds-spacing-caption-gap,.5rem);overflow-wrap:anywhere;}
@media(prefers-reduced-motion:reduce) {.ds-simple-select__arrow,.ds-simple-select__option {transition:none;}}
@media(forced-colors:active) {.ds-simple-select__option {background:Canvas;color:CanvasText;}.ds-simple-select__popup .ds-simple-select__search:focus {outline-color:Highlight!important;}.ds-simple-select__option[data-highlighted] {outline-color:Highlight;}.ds-simple-select__option[aria-disabled=true] {color:GrayText;}}
.ds-field__control::placeholder {color:var(--field-placeholder);font-size:var(--ds-field-size-placeholder,1em);opacity:1;}
.ds-field__control:where(:hover:not(:disabled):not([readonly])),.ds-field-box[data-field-preview-state="hover"] .ds-field__control {
 --field-surface:var(--ds-field-hover-surface,var(--field-base-surface));
 --field-text:var(--ds-field-hover-text,var(--field-base-text));
 --field-border:var(--ds-field-hover-border,var(--field-base-border));
 --field-placeholder:var(--ds-field-hover-placeholder,var(--ds-field-rest-placeholder,var(--ds-colour-text-secondary,CanvasText)));
 --field-indicator:var(--ds-field-hover-indicator,var(--ds-field-checked-indicator,var(--ds-field-rest-indicator,currentColor)));
 --field-inner-ring:var(--ds-field-hover-innerRing,var(--field-base-inner-ring));
}
.ds-field__control[readonly] {
 --field-surface:var(--ds-field-readOnly-surface,var(--ds-colour-surface-section,Canvas));
 --field-text:var(--ds-field-readOnly-text,var(--ds-field-rest-text,var(--ds-colour-text-primary,CanvasText)));
 --field-border:var(--ds-field-readOnly-border,var(--ds-field-rest-border,var(--ds-colour-border-control,CanvasText)));
 --field-placeholder:var(--ds-field-readOnly-placeholder,var(--ds-field-rest-placeholder,var(--ds-colour-text-secondary,CanvasText)));
}
.ds-field__control[aria-invalid="true"] {
 --field-surface:var(--ds-field-invalid-surface,var(--field-base-surface));
 --field-text:var(--ds-field-invalid-text,var(--field-base-text));
 --field-border:var(--ds-field-invalid-border,var(--ds-colour-status-error-foreground,CanvasText));
 --field-placeholder:var(--ds-field-invalid-placeholder,var(--ds-field-rest-placeholder,var(--ds-colour-text-secondary,CanvasText)));
 --field-indicator:var(--ds-field-invalid-indicator,var(--ds-field-checked-indicator,var(--ds-field-rest-indicator,currentColor)));
 --field-inner-ring:var(--ds-field-invalid-innerRing,var(--field-base-inner-ring));
}
.ds-field__control:focus:not([readonly]),.ds-field-box[data-field-preview-state="focus"] .ds-field__control {
 --field-surface:var(--ds-field-focus-surface,var(--field-base-surface));
 --field-text:var(--ds-field-focus-text,var(--field-base-text));
 --field-border:var(--ds-field-focus-border,var(--ds-colour-focus-ring,Highlight));
 --field-placeholder:var(--ds-field-focus-placeholder,var(--ds-field-rest-placeholder,var(--ds-colour-text-secondary,CanvasText)));
 --field-indicator:var(--ds-field-focus-indicator,var(--ds-field-checked-indicator,var(--ds-field-rest-indicator,currentColor)));
 --field-inner-ring:var(--ds-field-focus-innerRing,var(--field-base-inner-ring));
 --field-focus-ring:var(--ds-field-focus-focusRing,var(--ds-field-rest-focusRing,var(--ds-colour-focus-ring,Highlight)));
 outline:var(--ds-field-focus-width,2px) solid var(--field-focus-ring);outline-offset:2px;
}
.ds-field__control:focus {outline:var(--ds-field-focus-width,2px) solid var(--field-focus-ring);outline-offset:2px;}
/* Engaged editing persists after pointer release; it is not the pressed state. */
.ds-field__control:focus:not(:disabled):not([readonly]),.ds-field-box[data-field-preview-state="active"] .ds-field__control {
 --field-surface:var(--ds-field-active-surface,var(--ds-field-focus-surface,var(--field-base-surface)));
 --field-text:var(--ds-field-active-text,var(--ds-field-focus-text,var(--field-base-text)));
 --field-border:var(--ds-field-active-border,var(--ds-field-focus-border,var(--field-base-border)));
 --field-placeholder:var(--ds-field-active-placeholder,var(--ds-field-focus-placeholder,var(--ds-field-rest-placeholder,var(--ds-colour-text-secondary,CanvasText))));
 --field-indicator:var(--ds-field-active-indicator,var(--ds-field-focus-indicator,var(--ds-field-rest-indicator,currentColor)));
 --field-inner-ring:var(--ds-field-active-innerRing,var(--ds-field-focus-innerRing,var(--field-base-inner-ring)));
 --field-focus-ring:var(--ds-field-active-focusRing,var(--ds-field-focus-focusRing,var(--ds-field-rest-focusRing,var(--ds-colour-focus-ring,Highlight))));
}
.ds-field__control:disabled {
 --field-surface:var(--ds-field-disabled-surface,var(--ds-colour-surface-section,Canvas));
 --field-text:var(--ds-field-disabled-text,var(--ds-colour-text-secondary,CanvasText));
 --field-border:var(--ds-field-disabled-border,var(--ds-colour-border-control,CanvasText));
 --field-placeholder:var(--ds-field-disabled-placeholder,var(--ds-colour-text-secondary,CanvasText));
 --field-indicator:var(--ds-field-disabled-indicator,var(--ds-field-checked-indicator,var(--ds-field-rest-indicator,currentColor)));
 --field-inner-ring:var(--ds-field-disabled-innerRing,var(--ds-field-rest-innerRing,var(--ds-colour-border-control,GrayText)));
 border-style:dashed;cursor:not-allowed;opacity:1;
}
.ds-field:has(.ds-field__choice:is(:checked,[type=checkbox]:indeterminate)) {
 --field-base-label:var(--ds-field-checked-label,var(--ds-field-rest-label,var(--ds-colour-text-primary,CanvasText)));
 --field-base-helper:var(--ds-field-checked-helper,var(--ds-field-rest-helper,var(--ds-colour-text-secondary,CanvasText)));
 --field-base-error:var(--ds-field-checked-error,var(--ds-field-rest-error,var(--ds-colour-status-error-foreground,CanvasText)));
}
.ds-field:has(.ds-field__control:where(:hover:not(:disabled):not([readonly]))),.ds-field-box[data-field-preview-state="hover"] .ds-field {
 --field-label:var(--ds-field-hover-label,var(--field-base-label));
 --field-helper:var(--ds-field-hover-helper,var(--field-base-helper));
 --field-error:var(--ds-field-hover-error,var(--field-base-error));
}
.ds-field:has(.ds-field__control[readonly]) {
 --field-label:var(--ds-field-readOnly-label,var(--field-base-label));
 --field-helper:var(--ds-field-readOnly-helper,var(--field-base-helper));
 --field-error:var(--ds-field-readOnly-error,var(--field-base-error));
}
.ds-field[aria-invalid="true"],.ds-field:has(.ds-field__control[aria-invalid="true"]) {
 --field-label:var(--ds-field-invalid-label,var(--field-base-label));
 --field-helper:var(--ds-field-invalid-helper,var(--field-base-helper));
 --field-error:var(--ds-field-invalid-error,var(--field-base-error));
}
.ds-field:has(.ds-field__control:focus:not([readonly])),.ds-field-box[data-field-preview-state="focus"] .ds-field {
 --field-label:var(--ds-field-focus-label,var(--field-base-label));
 --field-helper:var(--ds-field-focus-helper,var(--field-base-helper));
 --field-error:var(--ds-field-focus-error,var(--field-base-error));
}
.ds-field:has(.ds-field__control:focus:not(:disabled):not([readonly])),.ds-field-box[data-field-preview-state="active"] .ds-field {
 --field-label:var(--ds-field-active-label,var(--ds-field-focus-label,var(--field-base-label)));
 --field-helper:var(--ds-field-active-helper,var(--ds-field-focus-helper,var(--field-base-helper)));
 --field-error:var(--ds-field-active-error,var(--ds-field-focus-error,var(--field-base-error)));
}
.ds-field:has(.ds-field__control:disabled),.ds-field--group:disabled {
 --field-label:var(--ds-field-disabled-label,var(--field-base-label));
 --field-helper:var(--ds-field-disabled-helper,var(--field-base-helper));
 --field-error:var(--ds-field-disabled-error,var(--field-base-error));
}
.ds-field__control {
 --field-part-transition:var(--ds-field-motion-control-transition,none);
 --field-part-translate:var(--ds-field-motion-control-translate,0rem);--field-part-scale:var(--ds-field-motion-control-scale,1);--field-part-rotate:var(--ds-field-motion-control-rotate,0deg);
}
.ds-field__label,.ds-field__option-label {
 --field-part-transition:var(--ds-field-motion-label-transition,none);
 --field-part-translate:var(--ds-field-motion-label-translate,0rem);--field-part-scale:var(--ds-field-motion-label-scale,1);--field-part-rotate:var(--ds-field-motion-label-rotate,0deg);
}
.ds-field__helper {
 --field-part-transition:var(--ds-field-motion-helper-transition,none);
 --field-part-translate:var(--ds-field-motion-helper-translate,0rem);--field-part-scale:var(--ds-field-motion-helper-scale,1);--field-part-rotate:var(--ds-field-motion-helper-rotate,0deg);
}
.ds-field__error {
 --field-part-transition:var(--ds-field-motion-error-transition,none);
 --field-part-translate:var(--ds-field-motion-error-translate,0rem);--field-part-scale:var(--ds-field-motion-error-scale,1);--field-part-rotate:var(--ds-field-motion-error-rotate,0deg);
}
.ds-field__control,.ds-field__label,.ds-field__option-label,.ds-field__helper,.ds-field__error,.ds-field__select::after {
 transition:var(--field-part-transition,none);
 transform-origin:top left;
}
/* Floating captions own their translation; generic hover/press motion must
   not override the inset-to-border position. */
.ds-field:has(.ds-field__control:where(:hover:not(:disabled):not([readonly]),:focus)) :is(.ds-field__control:not(:disabled):not([readonly]),.ds-field__label,.ds-field__option-label,.ds-field__helper,.ds-field__error):not(:where(.ds-field[data-ds-animated-label="true"]>.ds-field__body>.ds-field__label)) {
 translate:0 var(--field-part-translate);scale:var(--field-part-scale);rotate:var(--field-part-rotate);
}
.ds-field__select:has(.ds-field__control:where(:hover:not(:disabled),:focus))::after {translate:0 var(--field-part-translate);scale:var(--field-part-scale);rotate:var(--field-part-rotate);}
.ds-field__select:has(.ds-field__control:where(:hover:not(:disabled))) {--field-chevron:var(--ds-field-hover-chevron,var(--ds-field-rest-chevron,var(--ds-field-hover-text,var(--ds-field-rest-text,var(--ds-colour-text-primary,CanvasText)))));}
.ds-field__select:has(.ds-field__control[aria-invalid="true"]) {--field-chevron:var(--ds-field-invalid-chevron,var(--ds-field-rest-chevron,var(--ds-field-invalid-text,var(--ds-field-rest-text,var(--ds-colour-text-primary,CanvasText)))));}
.ds-field__select:has(.ds-field__control:focus) {--field-chevron:var(--ds-field-focus-chevron,var(--ds-field-rest-chevron,var(--ds-field-focus-text,var(--ds-field-rest-text,var(--ds-colour-text-primary,CanvasText)))));}
.ds-field__select:has(.ds-field__control:disabled) {--field-chevron:var(--ds-field-disabled-chevron,var(--ds-field-disabled-text,var(--ds-colour-text-secondary,CanvasText)));}
/* A single frame owns inset paint and its decorative inner edge. */
.ds-field {
 --field-shell-surface:var(--ds-field-rest-surface,var(--ds-colour-surface-raised,Canvas));
 --field-shell-border:var(--ds-field-rest-border,var(--ds-colour-border-control,CanvasText));
 --field-shell-text:var(--ds-field-rest-text,var(--ds-colour-text-primary,CanvasText));
}
.ds-field:has(.ds-field__control:hover:not(:disabled):not([readonly])),.ds-field-box[data-field-preview-state="hover"] .ds-field {
 --field-shell-surface:var(--ds-field-hover-surface,var(--ds-field-rest-surface,var(--ds-colour-surface-raised,Canvas)));
 --field-shell-border:var(--ds-field-hover-border,var(--ds-field-rest-border,var(--ds-colour-border-control,CanvasText)));
 --field-shell-text:var(--ds-field-hover-text,var(--ds-field-rest-text,var(--ds-colour-text-primary,CanvasText)));
}
.ds-field:has(.ds-field__control[aria-invalid="true"]),.ds-field-box[data-field-preview-state="invalid"] .ds-field {
 --field-shell-surface:var(--ds-field-invalid-surface,var(--ds-field-rest-surface,var(--ds-colour-surface-raised,Canvas)));
 --field-shell-border:var(--ds-field-invalid-border,var(--ds-field-rest-border,var(--ds-colour-border-control,CanvasText)));
 --field-shell-text:var(--ds-field-invalid-text,var(--ds-field-rest-text,var(--ds-colour-text-primary,CanvasText)));
}
.ds-field:has(.ds-field__control:focus:not([readonly])),.ds-field-box[data-field-preview-state="focus"] .ds-field {
 --field-shell-surface:var(--ds-field-focus-surface,var(--ds-field-rest-surface,var(--ds-colour-surface-raised,Canvas)));
 --field-shell-border:var(--ds-field-focus-border,var(--ds-field-rest-border,var(--ds-colour-border-control,CanvasText)));
 --field-shell-text:var(--ds-field-focus-text,var(--ds-field-rest-text,var(--ds-colour-text-primary,CanvasText)));
}
.ds-field:has(.ds-field__control:focus:not(:disabled):not([readonly])),.ds-field-box[data-field-preview-state="active"] .ds-field {
 --field-shell-surface:var(--ds-field-active-surface,var(--ds-field-focus-surface,var(--ds-field-rest-surface,var(--ds-colour-surface-raised,Canvas))));
 --field-shell-border:var(--ds-field-active-border,var(--ds-field-focus-border,var(--ds-field-rest-border,var(--ds-colour-border-control,CanvasText))));
 --field-shell-text:var(--ds-field-active-text,var(--ds-field-focus-text,var(--ds-field-rest-text,var(--ds-colour-text-primary,CanvasText))));
}
.ds-field:has(.ds-field__control[readonly]),.ds-field-box[data-field-preview-state="readOnly"] .ds-field {
 --field-shell-surface:var(--ds-field-readOnly-surface,var(--ds-field-rest-surface,var(--ds-colour-surface-raised,Canvas)));
 --field-shell-border:var(--ds-field-readOnly-border,var(--ds-field-rest-border,var(--ds-colour-border-control,CanvasText)));
 --field-shell-text:var(--ds-field-readOnly-text,var(--ds-field-rest-text,var(--ds-colour-text-primary,CanvasText)));
}
.ds-field:has(.ds-field__control:disabled),.ds-field-box[data-field-preview-state="disabled"] .ds-field {
 --field-shell-surface:var(--ds-field-disabled-surface,var(--ds-field-rest-surface,var(--ds-colour-surface-raised,Canvas)));
 --field-shell-border:var(--ds-field-disabled-border,var(--ds-field-rest-border,var(--ds-colour-border-control,CanvasText)));
 --field-shell-text:var(--ds-field-disabled-text,var(--ds-field-rest-text,var(--ds-colour-text-primary,CanvasText)));
}
.ds-field__body{position:relative;display:grid;gap:var(--ds-field-size-gap,.375rem);min-inline-size:0;border:var(--ds-field-border-width,.0625rem) var(--ds-field-border-style,solid) var(--field-shell-border);border-radius:var(--ds-field-radius,.375rem);background:var(--field-shell-surface);}
.ds-field__body>.ds-field__label{padding:.5rem var(--ds-field-padding-inline,.875rem) 0;}
.ds-field>.ds-field__body>.ds-field__control,.ds-field>.ds-field__body>:is(.ds-text-field-surface,.ds-field__select,.ds-simple-select)>.ds-field__control{border:0;background:transparent;border-radius:0;}
.ds-field[data-ds-label-placement="notched"]{padding-block-start:.7em;}
.ds-field[data-ds-label-placement="notched"]>.ds-field__body>.ds-field__label{position:relative;z-index:1;margin-block-start:-.8em;margin-inline:var(--ds-field-padding-inline,.875rem);padding:0 .35em;justify-self:start;background:var(--field-shell-surface);max-inline-size:calc(100% - 2 * var(--ds-field-padding-inline,.875rem));box-sizing:border-box;}
/* Overlay layout does not imply floating. Only floatingLabel enables movement;
   a plain in-field label gives way to the placeholder without moving. */
.ds-field[data-ds-animated-label="true"]{--field-label-floated-scale:1;--field-label-icon-offset:0em;--field-label-top:50%;--field-label-y:-50%;--field-label-paint:transparent;}
.ds-field[data-ds-animated-label="true"][data-ds-floating-label="true"]{--field-label-floated-scale:var(--ds-field-label-scale,.85);}
.ds-field[data-ds-animated-label="true"]:has([data-field-icon="start"]){--field-label-icon-offset:1.75em;}
.ds-field[data-ds-animated-label="true"]>.ds-field__body>.ds-field__label-space{visibility:hidden;pointer-events:none;user-select:none;display:block;box-sizing:border-box;font-size:var(--ds-field-size-label,1em);line-height:1.4;margin-inline:var(--ds-field-padding-inline,.875rem);margin-inline-start:calc(var(--ds-field-padding-inline,.875rem) + var(--field-label-icon-offset));padding:0 .2em;overflow-wrap:anywhere;}
.ds-field[data-ds-animated-label="true"]>.ds-field__body>.ds-field__label{position:absolute;inset-block-start:var(--field-label-top);inset-inline-start:calc(var(--ds-field-padding-inline,.875rem) + var(--field-label-icon-offset));translate:0 var(--field-label-y);font-size:var(--ds-field-size-label,1em);line-height:1.4;margin:0;padding:0 .2em;max-inline-size:calc(100% - 2 * var(--ds-field-padding-inline,.875rem) - var(--field-label-icon-offset));box-sizing:border-box;z-index:1;background:var(--field-label-paint);transition-property:inset-block-start,translate,font-size,background-color;transition-duration:0ms;transition-timing-function:ease-out;}
/* A sizing copy and the entry share one row, never a hidden header row. */
.ds-field[data-ds-animated-label="true"][data-ds-field-kind="text"]>.ds-field__body{grid-template-areas:"entry";gap:0;}
.ds-field[data-ds-animated-label="true"][data-ds-field-kind="text"]>.ds-field__body>:is(.ds-field__label-space,.ds-text-field-surface){grid-area:entry;align-self:start;}
.ds-field[data-ds-animated-label="true"][data-ds-field-kind="textarea"]{--field-label-top:calc(var(--ds-field-size-paddingBlock,.75rem) + .7em);}
.ds-field[data-ds-animated-label="true"][data-ds-field-kind="textarea"]>.ds-field__body{grid-template-areas:"entry";gap:0;}
.ds-field[data-ds-animated-label="true"][data-ds-field-kind="textarea"]>.ds-field__body>:is(.ds-field__label-space,textarea){grid-area:entry;align-self:start;}
.ds-field[data-ds-animated-label="true"][data-ds-field-kind="select"]>.ds-field__body{grid-template-areas:"entry";gap:0;}
.ds-field[data-ds-animated-label="true"][data-ds-field-kind="select"]>.ds-field__body>:is(.ds-field__label-space,.ds-simple-select){grid-area:entry;align-self:start;}
.ds-field[data-ds-animated-label="true"][data-ds-field-kind="select"]:not([data-ds-label-active]):not([data-ds-label-filled]) .ds-simple-select__trigger>span:first-child{opacity:0;}
/* Keep the label transparent to taps throughout its focus animation; changing
   the hit target between pointer-down and pointer-up would lose the click. */
.ds-field[data-ds-animated-label="true"][data-ds-field-kind="select"]>.ds-field__body>.ds-field__label{pointer-events:none;}
.ds-field[data-ds-animated-label="true"]:has(.ds-simple-select[data-thumbnail]){--field-label-icon-offset:calc(var(--ds-dropdown-thumbnail-lines,1) * 1.5 * var(--ds-field-size-controlText,1em) + var(--ds-spacing-control-gap,.5rem));}
.ds-field[data-ds-animated-label="true"][data-ds-floating-label="true"]:is([data-ds-label-active],[data-ds-label-filled]):has(.ds-simple-select[data-thumbnail]){--field-label-icon-offset:0em;}
.ds-field[data-ds-animated-label="true"]:not([data-ds-label-active]):not([data-ds-label-filled]) .ds-simple-select[data-thumbnail] .ds-simple-select__value {opacity:1;}
.ds-field[data-ds-animated-label="true"]:not([data-ds-label-active]):not([data-ds-label-filled]) .ds-simple-select[data-thumbnail] .ds-simple-select__value-text {opacity:0;}
/* The destination enables the upward transition. Returning to idle uses the
   base 0ms duration, so an empty blur never animates the label downward. */
.ds-field[data-ds-animated-label="true"]:not([data-ds-field-kind="select"])[data-ds-floating-label="true"]:has(:is(input,textarea):is(:focus,:not(:placeholder-shown))),
.ds-field[data-ds-animated-label="true"][data-ds-floating-label="true"]:is([data-ds-label-active],[data-ds-label-filled]),
.ds-field-box:is([data-field-preview-state="focus"],[data-field-preview-state="active"]) .ds-field[data-ds-animated-label="true"][data-ds-floating-label="true"]{--field-label-top:0px;--field-label-y:-.7em;--field-label-paint:var(--field-shell-surface);}
.ds-field[data-ds-animated-label="true"]:not([data-ds-field-kind="select"])[data-ds-floating-label="true"]:has(:is(input,textarea):is(:focus,:not(:placeholder-shown)))>.ds-field__body>.ds-field__label,
.ds-field[data-ds-animated-label="true"][data-ds-floating-label="true"]:is([data-ds-label-active],[data-ds-label-filled])>.ds-field__body>.ds-field__label,
.ds-field-box:is([data-field-preview-state="focus"],[data-field-preview-state="active"]) .ds-field[data-ds-animated-label="true"][data-ds-floating-label="true"]>.ds-field__body>.ds-field__label{font-size:calc(var(--ds-field-size-label,1em) * var(--field-label-floated-scale));transition-duration:var(--ds-field-label-duration,150ms);}
.ds-field[data-ds-animated-label="true"]:not([data-ds-field-kind="select"]):is(:not([data-ds-floating-label="true"]),[data-ds-disappearing-label="true"]):has(:is(input,textarea):is(:focus,:not(:placeholder-shown)))>.ds-field__body>.ds-field__label,
.ds-field[data-ds-animated-label="true"]:is(:not([data-ds-floating-label="true"]),[data-ds-disappearing-label="true"]):is([data-ds-label-active],[data-ds-label-filled])>.ds-field__body>.ds-field__label,
.ds-field-box:is([data-field-preview-state="focus"],[data-field-preview-state="active"]) .ds-field[data-ds-animated-label="true"]:is(:not([data-ds-floating-label="true"]),[data-ds-disappearing-label="true"])>.ds-field__body>.ds-field__label{opacity:0;pointer-events:none;}
.ds-field[data-ds-animated-label="true"]:not([data-ds-field-kind="select"]):not(:where([data-field-preview-state="focus"],[data-field-preview-state="active"]) .ds-field) :is(input,textarea):not(:focus)::placeholder{opacity:0;}
.ds-field[data-ds-inset-edge="true"]>.ds-field__body{padding:calc(var(--ds-field-size-insetGap,.1875rem) + var(--ds-field-size-insetWidth,.0625rem));}
.ds-field[data-ds-inset-edge="true"]>.ds-field__body::after{content:"";position:absolute;pointer-events:none;inset:var(--ds-field-size-insetGap,.1875rem);border:var(--ds-field-size-insetWidth,.0625rem) solid var(--field-shell-border);border-radius:max(0px,calc(var(--ds-field-radius,.375rem) - var(--ds-field-border-width,.0625rem) - var(--ds-field-size-insetGap,.1875rem)));}
/* Extend the notch through the inner stroke as well as the outer border. */
.ds-field:is([data-ds-label-placement="notched"],[data-ds-floating-label="true"])[data-ds-inset-edge="true"]>.ds-field__body>.ds-field__label::before{content:"";position:absolute;z-index:-1;pointer-events:none;inset-block-start:0;inset-inline:0;inset-block-end:min(0px,calc(.7em - var(--ds-field-size-insetGap,.1875rem) - var(--ds-field-size-insetWidth,.0625rem) - var(--ds-field-border-width,.0625rem)));background:var(--field-label-paint,var(--field-shell-surface));}
.ds-field[data-ds-field-border="bottom"]>:is(.ds-field__control,.ds-field__body),.ds-field[data-ds-field-border="bottom"]>:is(.ds-text-field-surface,.ds-field__select,.ds-simple-select)>.ds-field__control,.ds-field[data-ds-field-border="bottom"]>.ds-field__choice-row>.ds-choice>.ds-field__control,.ds-field[data-ds-field-border="bottom"]>.ds-field__options>.ds-field__choice-row>.ds-choice>.ds-field__control{border:0;border-block-end:var(--ds-field-border-width,.0625rem) var(--ds-field-border-style,solid) var(--field-border,var(--field-shell-border));border-radius:0;}
.ds-field[data-ds-field-border="bottom"][data-ds-inset-edge="true"]>.ds-field__body::after{border:0;border-block-end:var(--ds-field-size-insetWidth,.0625rem) solid var(--field-shell-border);border-radius:0;}
.ds-text-field-surface[data-field-icon="start"]>.ds-field__control{padding-inline-start:calc(var(--ds-field-padding-inline,.875rem) + 1.75em);}
.ds-text-field-surface[data-field-icon="end"]>.ds-field__control{padding-inline-end:calc(var(--ds-field-padding-inline,.875rem) + 1.75em);}
.ds-field__icon{position:absolute;inset-block-start:50%;translate:0 -50%;display:flex;align-items:center;justify-content:center;inline-size:1.25em;block-size:1.25em;pointer-events:none;color:var(--field-shell-text);}
.ds-field__icon svg{inline-size:100%;block-size:100%;}
[data-field-icon="start"]>.ds-field__icon{inset-inline-start:var(--ds-field-padding-inline,.875rem);}
[data-field-icon="end"]>.ds-field__icon{inset-inline-end:var(--ds-field-padding-inline,.875rem);}
.ds-field[data-ds-field-resolved=true] .ds-field__choice:is(:checked,[type=checkbox]:indeterminate){
 --ds-field-hover-indicator:var(--ds-field-checked-hover-indicator);--ds-field-focus-indicator:var(--ds-field-checked-focus-indicator);--ds-field-active-indicator:var(--ds-field-checked-active-indicator);--ds-field-invalid-indicator:var(--ds-field-checked-invalid-indicator);
 --ds-field-hover-surface:var(--ds-field-checked-hover-surface);--ds-field-hover-text:var(--ds-field-checked-hover-text);--ds-field-hover-border:var(--ds-field-checked-hover-border);
 --ds-field-focus-surface:var(--ds-field-checked-focus-surface);--ds-field-focus-text:var(--ds-field-checked-focus-text);--ds-field-focus-border:var(--ds-field-checked-focus-border);
 --ds-field-active-surface:var(--ds-field-checked-active-surface);--ds-field-active-text:var(--ds-field-checked-active-text);--ds-field-active-border:var(--ds-field-checked-active-border);
 --ds-field-invalid-surface:var(--ds-field-checked-invalid-surface);--ds-field-invalid-text:var(--ds-field-checked-invalid-text);--ds-field-invalid-border:var(--ds-field-checked-invalid-border);
}
@media(prefers-reduced-motion:reduce){
 .ds-field__control,.ds-field__label,.ds-field__option-label,.ds-field__helper,.ds-field__error,.ds-field__choice::before,.ds-field__choice::after,.ds-field__select::after {transition:none!important;translate:none!important;scale:1!important;rotate:none!important;}
 .ds-field[data-ds-animated-label="true"]>.ds-field__body>.ds-field__label{translate:0 var(--field-label-y)!important;}
}
@media(forced-colors:active){
 .ds-field__body {background:Canvas;border-color:ButtonText;}
 .ds-field__body::after {border-color:ButtonText;}
 .ds-field__control {background:Canvas;color:CanvasText;border-color:ButtonText;}
 .ds-field__control::placeholder {color:GrayText;}
 .ds-field__control:focus {outline-color:Highlight;}
 .ds-field__control:disabled {color:GrayText;border-color:GrayText;}
 .ds-field__label,.ds-field__option-label,.ds-field__helper,.ds-field__error {color:CanvasText;}
 .ds-field__control.ds-field__choice {appearance:auto;}
 .ds-field__choice::before {display:none;}
 .ds-field__choice[type=radio]::after {display:none;}
 .ds-field__select>.ds-field__control {appearance:auto;padding-inline-end:var(--ds-field-padding-inline,.875rem);}
 .ds-field__select::after {display:none;}
}
`;
}
