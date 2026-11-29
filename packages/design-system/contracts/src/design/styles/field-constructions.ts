/** Fixed field-constructions construction v1. Editable appearance continues to consume
 * its existing policy tokens; standalone and accessibility requirements remain fixed. */
export const choiceGridStackWidth=16;
export function fieldConstructionsStyles():string{
 return '/* Generated from @kanbien/design-system-contracts/construction-styles#fieldConstructionsStyles; do not edit. */\n'+String.raw`/* Original layered constructions; colours always come from the current field roles. */
.ds-field[data-ds-choice=inset] .ds-field__choice {
 background-image:linear-gradient(145deg,color-mix(in oklab,currentColor 9%,transparent),transparent 70%);
 box-shadow:inset 2px 3px 4px color-mix(in oklab,currentColor 22%,transparent),inset -1px -1px 1px var(--ds-colour-surface-raised,Canvas);
}
.ds-field[data-ds-choice=inset] .ds-field__choice:is(:checked,[type=checkbox]:indeterminate)::before {filter:drop-shadow(0 1px 1px color-mix(in oklab,currentColor 40%,transparent));}
.ds-field[data-ds-choice=raised] .ds-field__choice {
 background-image:linear-gradient(155deg,color-mix(in oklab,var(--ds-colour-surface-raised,Canvas) 40%,transparent),transparent 60%);
 box-shadow:inset 0 1px 0 color-mix(in oklab,var(--ds-colour-surface-raised,Canvas) 65%,transparent),0 2px 0 color-mix(in oklab,var(--ds-colour-text-primary,CanvasText) 35%,transparent),0 4px 6px color-mix(in oklab,var(--ds-colour-text-primary,CanvasText) 15%,transparent);
}
.ds-field[data-ds-choice=cutout] .ds-field__choice:is(:checked,[type=checkbox]:indeterminate) {background-image:radial-gradient(circle,transparent 28%,var(--ds-colour-surface-raised,Canvas) 30% 52%,transparent 54%);}
.ds-field[data-ds-choice=bare] .ds-field__choice {border-color:transparent;background:transparent;}
.ds-field[data-ds-choice=bare] .ds-field__choice::before {opacity:.15;scale:.75;}
.ds-field[data-ds-choice=bare] .ds-field__choice:is(:checked,[type=checkbox]:indeterminate)::before {opacity:1;scale:1;}
.ds-field[data-ds-choice=bare] .ds-field__choice:not(:disabled) {--field-indicator:var(--ds-field-checked-indicator,var(--ds-colour-text-primary,CanvasText));}
.ds-field[data-ds-choice=stamp] .ds-field__choice {border-style:dashed;border-width:2px;rotate:-5deg;}
.ds-field[data-ds-choice=stamp] .ds-field__choice:is(:checked,[type=checkbox]:indeterminate) {rotate:-5deg;}
.ds-field[data-ds-choice=paper] .ds-field__choice {border-radius:0;box-shadow:2px 2px 0 color-mix(in oklab,var(--ds-colour-text-primary,CanvasText) 28%,transparent);}
.ds-field[data-ds-choice=paper] .ds-field__choice::after {content:"";position:absolute;inset-block-start:-1px;inset-inline-end:-1px;border:4px solid transparent;border-block-start-color:var(--ds-colour-surface-raised,Canvas);border-inline-end-color:var(--ds-colour-surface-raised,Canvas);}
.ds-field[data-ds-choice=paper] .ds-field__choice {position:relative;}
.ds-field[data-ds-choice=bracket] .ds-field__choice {
 border-color:transparent;background-color:var(--field-surface);border-radius:0;
 background-image:linear-gradient(currentColor,currentColor),linear-gradient(currentColor,currentColor),linear-gradient(currentColor,currentColor),linear-gradient(currentColor,currentColor);
 background-size:35% 2px,2px 35%,35% 2px,2px 35%;background-position:top left,top left,bottom right,bottom right;background-repeat:no-repeat;
}
.ds-field[data-ds-choice=glow] .ds-field__choice:is(:checked,[type=checkbox]:indeterminate) {box-shadow:0 0 0 3px color-mix(in oklab,var(--field-border) 22%,transparent),0 0 12px color-mix(in oklab,var(--field-border) 35%,transparent);}
.ds-choice {position:relative;display:inline-grid;flex:none;place-items:center;}
.ds-choice[data-drawn]>.ds-field__choice::before {display:none;}
.ds-choice-glyph {
 position:absolute;pointer-events:none;inline-size:calc(var(--ds-field-size-choice,1.25rem) * var(--ds-field-size-indicator,.4));block-size:calc(var(--ds-field-size-choice,1.25rem) * var(--ds-field-size-indicator,.4));
 color:var(--ds-field-rest-indicator,var(--ds-field-rest-text,var(--ds-colour-text-primary,CanvasText)));opacity:0;
 transition:var(--ds-field-motion-indicator-transition,none);scale:.65;
}
.ds-choice-glyph>* {stroke-dasharray:1;stroke-dashoffset:1;transition:var(--ds-field-motion-indicator-transition,none);}
.ds-choice:has(>.ds-field__choice:is(:checked,[type=checkbox]:indeterminate))>.ds-choice-glyph {opacity:1;scale:var(--ds-field-motion-indicator-scale,1);translate:0 var(--ds-field-motion-indicator-translate,0rem);rotate:var(--ds-field-motion-indicator-rotate,0deg);color:var(--ds-field-checked-indicator,var(--ds-field-checked-text,var(--ds-colour-action-primary-foreground,HighlightText)));}
.ds-choice:has(>.ds-field__choice:is(:checked,[type=checkbox]:indeterminate))>.ds-choice-glyph>* {stroke-dashoffset:0;}
.ds-choice:has(>.ds-field__choice:hover)>.ds-choice-glyph {color:var(--ds-field-hover-indicator,var(--ds-field-checked-indicator,var(--ds-field-rest-indicator,currentColor)));}
.ds-choice:has(>.ds-field__choice:focus)>.ds-choice-glyph {color:var(--ds-field-focus-indicator,var(--ds-field-checked-indicator,var(--ds-field-rest-indicator,currentColor)));}
.ds-choice:has(>.ds-field__choice[aria-invalid=true])>.ds-choice-glyph {color:var(--ds-field-invalid-indicator,var(--ds-colour-status-error-foreground,CanvasText));}
.ds-choice:has(>.ds-field__choice:disabled)>.ds-choice-glyph {color:var(--ds-field-disabled-indicator,var(--ds-colour-text-secondary,GrayText));}
.ds-choice:has(>.ds-field__choice:indeterminate)>.ds-choice-glyph[data-choice-mark=checked],
.ds-choice:not(:has(>.ds-field__choice:indeterminate))>.ds-choice-glyph[data-choice-mark=mixed] {display:var(--ds-field-choice-hidden);}
.ds-field__option-title,.ds-field__option-description {display:block;}
.ds-field__choice-row>label {flex-direction:column;align-items:flex-start;justify-content:center;}
.ds-field__option-description {font-size:.875em;font-weight:400;color:var(--field-helper);margin-block-start:.2em;}
.ds-field[data-ds-presentation]:not([data-ds-presentation=inline]) .ds-field__choice-row {
 position:relative;padding:.75rem 1rem;border:1px solid var(--ds-colour-border-control,CanvasText);border-radius:var(--ds-field-radius,.375rem);
 background:var(--ds-colour-surface-raised,Canvas);gap:.875rem;min-inline-size:0;min-block-size:2.75rem;box-sizing:border-box;
}
.ds-field[data-ds-presentation]:not([data-ds-presentation=inline]) .ds-field__choice-row>label {position:static;display:block;min-block-size:auto;padding-block:.25rem;}
.ds-field[data-ds-presentation]:not([data-ds-presentation=inline]) .ds-field__choice-row>label::after {content:"";position:absolute;inset:0;cursor:pointer;}
.ds-field[data-ds-presentation]:not([data-ds-presentation=inline]) .ds-field__choice-row:has(.ds-field__choice:is(:checked,[type=checkbox]:indeterminate)) {background:var(--ds-colour-accent-subtle,Canvas);border-color:var(--ds-colour-accent-on-subtle,CanvasText);}
.ds-field[data-ds-presentation]:not([data-ds-presentation=inline]) .ds-field__choice-row:has(.ds-field__choice:is(:checked,[type=checkbox]:indeterminate))>label {color:var(--ds-colour-accent-on-subtle,CanvasText);}
.ds-field[data-ds-presentation]:not([data-ds-presentation=inline]) .ds-field__choice-row:has(.ds-field__choice:is(:checked,[type=checkbox]:indeterminate)) :is(.ds-field__option-description,.ds-field__helper) {color:var(--ds-colour-accent-on-subtle,CanvasText);}
.ds-field[data-ds-presentation]:not([data-ds-presentation=inline]) .ds-field__choice-row:has(.ds-field__choice:focus) {outline:var(--ds-field-focus-width,2px) solid var(--ds-colour-focus-ring,Highlight);outline-offset:3px;}
.ds-field[data-ds-presentation]:not([data-ds-presentation=inline]) .ds-field__choice-row:has(.ds-field__choice:disabled) {opacity:.65;}
.ds-field[data-ds-presentation=card] .ds-field__choice-row {padding:1.25rem;align-items:flex-start;box-shadow:0 2px 8px color-mix(in oklab,var(--ds-colour-text-primary,CanvasText) 8%,transparent);}
.ds-field[data-ds-presentation=card] .ds-field__choice-row>label {padding:0;}
.ds-field[data-ds-presentation=card] .ds-field__choice-row>label>.ds-field__helper {display:block;margin-block-start:.35rem;font-weight:400;font-size:.875em;}
.ds-field[data-ds-presentation=tile] .ds-field__options {grid-template-columns:repeat(auto-fit,minmax(min(100%,9rem),1fr));gap:.75rem;}
.ds-field[data-ds-presentation=tile] .ds-field__choice-row {flex-direction:column;align-items:flex-start;padding:1.25rem;min-block-size:7rem;}
.ds-field[data-ds-presentation=tile] .ds-field__choice-row>label {flex:0;}
.ds-field[data-ds-presentation=tile] .ds-field__choice-row>.ds-field__label>.ds-field__helper {display:block;margin-block-start:.35rem;font-weight:400;font-size:.875em;}
.ds-field[data-ds-presentation=segmented] .ds-field__options {display:flex;flex-wrap:wrap;gap:0;padding:.25rem;background:var(--ds-colour-surface-section,Canvas);border:1px solid var(--ds-colour-border-control,CanvasText);border-radius:var(--ds-field-radius,.375rem);}
.ds-field[data-ds-presentation=segmented] .ds-field__choice-row {flex:1;justify-content:center;min-inline-size:min(100%,7rem);border-color:transparent;background:transparent;padding:.5rem .75rem;}
.ds-field[data-ds-presentation=segmented] .ds-field__choice-row:has(.ds-field__choice:is(:checked,[type=checkbox]:indeterminate)) {box-shadow:0 1px 4px color-mix(in oklab,var(--ds-colour-text-primary,CanvasText) 15%,transparent);}
.ds-field[data-ds-indicator-position=end] .ds-field__choice-row {flex-direction:row-reverse;}
.ds-field[data-ds-indicator-position=corner] .ds-field__choice-row {padding-inline-end:3.5rem;}
.ds-field[data-ds-indicator-position=corner] .ds-field__choice-row>:is(.ds-field__choice,.ds-choice) {position:absolute;inset-block-start:1rem;inset-inline-end:1rem;}
.ds-field[data-ds-select-trigger=underline] .ds-field__select>.ds-field__control {border-inline:0;border-block-start:0;border-radius:0;background:transparent;padding-inline-start:0;border-block-end-width:2px;}
.ds-field[data-ds-select-trigger=minimal] .ds-field__select>.ds-field__control {border-color:transparent;background:transparent;padding-inline-start:.25rem;}
.ds-field[data-ds-select-trigger=filled] .ds-field__select>.ds-field__control {border-color:transparent;box-shadow:inset 0 -2px var(--ds-colour-border-control,CanvasText);}
.ds-field[data-ds-select-trigger=inset] .ds-field__select>.ds-field__control {box-shadow:inset 2px 3px 5px color-mix(in oklab,var(--ds-colour-text-primary,CanvasText) 18%,transparent);}
.ds-field[data-ds-select-trigger=raised] .ds-field__select>.ds-field__control {box-shadow:0 2px 0 var(--ds-colour-border-control,CanvasText),0 4px 8px color-mix(in oklab,var(--ds-colour-text-primary,CanvasText) 12%,transparent);}
.ds-field[data-ds-select-trigger=split] .ds-field__select {background:var(--ds-colour-surface-section,Canvas);border-radius:var(--ds-field-radius,.375rem);}
.ds-field[data-ds-select-trigger=split] .ds-field__select>.ds-field__control {background-image:linear-gradient(to left,transparent calc(var(--ds-field-size-chevron,1rem) + 1.5rem),var(--field-surface) 0);background-color:transparent;}
.ds-field[data-ds-select-trigger=split] .ds-field__select::after {padding-inline-start:.5rem;border-inline-start:1px solid var(--ds-colour-border-control,CanvasText);box-sizing:content-box;}
.ds-field__select {container-type:inline-size;}
/* Native picker enhancement: original select/value/ref/form API remains intact. */
@supports(appearance:base-select){
 .ds-field:not([data-ds-select-menu=native]) select.ds-field__control,.ds-field:not([data-ds-select-menu=native]) select.ds-field__control::picker(select) {appearance:base-select;}
 .ds-field:not([data-ds-select-menu=native]) select.ds-field__control::picker-icon {display:none;}
 .ds-field:not([data-ds-select-menu=native]) select.ds-field__control::picker(select) {
  background:var(--ds-colour-surface-raised,Canvas);color:var(--ds-colour-text-primary,CanvasText);border:1px solid var(--ds-colour-border-control,CanvasText);border-radius:var(--ds-field-radius,.375rem);padding:.375rem;margin-block-start:.375rem;
  box-shadow:0 8px 24px color-mix(in oklab,var(--ds-colour-text-primary,CanvasText) 18%,transparent);max-block-size:min(24rem,60dvh);overflow:auto;font:inherit;min-inline-size:anchor-size(width);
 }
 .ds-field:not([data-ds-select-menu=native]) option {position:relative;min-block-size:2.75rem;padding:.625rem .75rem;gap:.75rem;border-radius:.25rem;white-space:normal;overflow-wrap:anywhere;}
 .ds-field:not([data-ds-select-menu=native]) option::checkmark {color:var(--ds-colour-text-primary,CanvasText);position:absolute;inset-inline-end:.75rem;inset-block-start:.875rem;margin:0;}
 .ds-field:not([data-ds-select-menu=native]) option:checked {font-weight:650;background:var(--ds-colour-accent-subtle,Canvas);color:var(--ds-colour-accent-on-subtle,CanvasText);}
 .ds-field:not([data-ds-select-menu=native]) option:is(:focus,:hover):not(:disabled) {outline:2px solid var(--ds-colour-focus-ring,Highlight);outline-offset:-2px;}
 .ds-field:not([data-ds-select-menu=native]) option:disabled {color:var(--ds-colour-text-secondary,GrayText);}
 .ds-field:not([data-ds-select-menu=native]) optgroup {font:inherit;}
 .ds-field:not([data-ds-select-menu=native]) optgroup>legend {font-size:.8em;font-weight:700;padding:.5rem .75rem;text-transform:uppercase;letter-spacing:.05em;}
 .ds-field[data-ds-select-menu=divided] option+option {border-block-start:1px solid var(--ds-colour-border-control,CanvasText);border-radius:0;}
 .ds-field[data-ds-select-menu=soft] option {margin-block:.25rem;background:var(--ds-colour-surface-section,Canvas);}
 .ds-field[data-ds-select-menu=soft] option:checked {background:var(--ds-colour-accent-subtle,Canvas);}
 .ds-field:is([data-ds-select-menu=rich],[data-ds-select-menu=grid]) option {display:grid;grid-template-columns:1.25rem minmax(0,1fr);padding:.875rem 2rem .875rem .875rem;gap:.375rem .75rem;align-content:start;}
 .ds-field:is([data-ds-select-menu=rich],[data-ds-select-menu=grid]) option:not([data-icon]) {grid-template-columns:minmax(0,1fr);}
 .ds-field:is([data-ds-select-menu=rich],[data-ds-select-menu=grid]) option[data-description]::after {content:attr(data-description);display:block;grid-column:1/-1;font-size:.8em;font-weight:400;opacity:.8;}
 .ds-field:is([data-ds-select-menu=rich],[data-ds-select-menu=grid]) option[data-icon]::before {content:"";display:block;inline-size:1.25rem;block-size:1.25rem;background:currentColor;mask:var(--option-icon) center/contain no-repeat;flex:none;}
 .ds-field option[data-icon=lock] {--option-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='1.8'%3E%3Crect x='5' y='10' width='14' height='11' rx='2'/%3E%3Cpath d='M8 10V6a4 4 0 018 0v4M12 14v3'/%3E%3C/svg%3E");}
 .ds-field option[data-icon=team] {--option-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='1.8'%3E%3Ccircle cx='9' cy='7' r='3'/%3E%3Cpath d='M3 21v-3a6 6 0 0112 0v3M16 4a3 3 0 010 6M18 14a5 5 0 013 5v2'/%3E%3C/svg%3E");}
 .ds-field option[data-icon=globe] {--option-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='1.8'%3E%3Ccircle cx='12' cy='12' r='9'/%3E%3Cellipse cx='12' cy='12' rx='4' ry='9'/%3E%3Cpath d='M3 12h18'/%3E%3C/svg%3E");}
 .ds-field option[data-icon=spark] {--option-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='1.8'%3E%3Cpath d='M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3z'/%3E%3C/svg%3E");}
 .ds-field option[data-icon=folder] {--option-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='1.8'%3E%3Cpath d='M3 7V4h7l3 3h8v13H3z'/%3E%3C/svg%3E");}
 .ds-field[data-ds-select-menu=grid] select.ds-field__control:open::picker(select) {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.375rem;}
 .ds-field[data-ds-select-menu=grid] option {grid-template-columns:minmax(0,1fr);min-inline-size:0;border:1px solid var(--ds-colour-border-control,CanvasText);min-block-size:5rem;}
 .ds-field[data-ds-select-menu=grid] optgroup {display:contents;}
 .ds-field:not([data-ds-select-menu=native]) .ds-field__select:has(select:open)::after {rotate:180deg;}
}
@container(max-width:${choiceGridStackWidth}rem){
 .ds-field[data-ds-select-menu=grid] select.ds-field__control:open::picker(select) {grid-template-columns:minmax(0,1fr);}
}
@media(prefers-reduced-motion:reduce){
 .ds-choice-glyph,.ds-choice-glyph>* {transition:none!important;translate:none!important;rotate:none!important;scale:1!important;}
}
@media(forced-colors:active){
 .ds-field .ds-field__choice {appearance:auto;border-color:ButtonText;box-shadow:none;background-image:none;rotate:none;}
 .ds-field .ds-field__choice::after,.ds-choice-glyph {display:none!important;}
 .ds-field[data-ds-choice=bare] .ds-field__choice {border-color:ButtonText;background:Canvas;}
 .ds-field .ds-field__choice-row {box-shadow:none!important;background:Canvas!important;border-color:ButtonText!important;}
 .ds-field .ds-field__choice-row>label {color:CanvasText!important;}
 .ds-field .ds-field__select>select.ds-field__control {appearance:auto;background:Canvas;box-shadow:none;border:1px solid ButtonText;}
 .ds-field select.ds-field__control::picker(select) {appearance:auto;}
}

/* Drawn marks consume the same selected-state contrast results as mask marks. */
.ds-field[data-ds-field-kind=checkbox][data-ds-field-resolved=true] .ds-choice:has(>.ds-field__choice:is(:checked,:indeterminate):hover)>.ds-choice-glyph {color:var(--ds-field-checked-hover-indicator);}
.ds-field[data-ds-field-kind=checkbox][data-ds-field-resolved=true] .ds-choice:has(>.ds-field__choice:is(:checked,:indeterminate):focus)>.ds-choice-glyph {color:var(--ds-field-checked-active-indicator);}
.ds-field[data-ds-field-kind=checkbox][data-ds-field-resolved=true] .ds-choice:has(>.ds-field__choice:is(:checked,:indeterminate)[aria-invalid=true])>.ds-choice-glyph {color:var(--ds-field-checked-invalid-indicator);}
.ds-field[data-ds-field-kind=checkbox][data-ds-field-resolved=true] .ds-choice:has(>.ds-field__choice:disabled)>.ds-choice-glyph {color:var(--ds-field-disabled-indicator);}
@media(forced-colors:active){.ds-choice-glyph {display:var(--ds-field-choice-hidden);}}
`;
}
