import {textFieldSurfaceConstruction} from '../text-field';
/** Fixed text-field construction v1. Editable appearance continues to consume
 * its existing policy tokens; standalone and accessibility requirements remain fixed. */
export function textFieldStyles():string{
 return '/* Generated from @kanbien/design-system-contracts/construction-styles#textFieldStyles; do not edit. */\n'+String.raw`/* One native input survives every appearance change; labels never disappear. */
${textFieldSurfaceConstruction.selector} {${textFieldSurfaceConstruction.declarations.map(({property,value})=>property+':'+value+';').join('')}}
.ds-field[data-ds-field-kind="text"][data-ds-text-construction] {position:relative;inline-size:100%;}
.ds-field[data-ds-field-kind="text"][data-ds-text-width="short"] {max-inline-size:min(100%,20ch);}
.ds-field[data-ds-field-kind="text"][data-ds-text-width="medium"] {max-inline-size:min(100%,36ch);}
.ds-field[data-ds-field-kind="text"][data-ds-text-width="long"] {max-inline-size:min(100%,52ch);}
.ds-field[data-ds-text-alignment="center"] .ds-field__control {text-align:center;}
.ds-field[data-ds-text-alignment="end"] .ds-field__control {text-align:end;}
.ds-field[data-ds-text-construction="soft"] .ds-field__control {--field-base-surface:var(--ds-field-rest-surface,var(--ds-colour-surface-section,Canvas));border-block-start-color:transparent;border-inline-color:transparent;}
.ds-field[data-ds-text-construction="underline"] .ds-field__control {border-block-start-color:transparent;border-inline-color:transparent;border-radius:0;background:transparent;}
.ds-field[data-ds-text-construction="inset"] .ds-field__control {box-shadow:inset 0 .125rem .3rem color-mix(in srgb,var(--ds-colour-text-primary,CanvasText) 12%,transparent);}
.ds-field[data-ds-text-construction="elevated"] .ds-field__control {box-shadow:0 .25rem .75rem color-mix(in srgb,var(--ds-colour-text-primary,CanvasText) 14%,transparent);}
.ds-field[data-ds-text-construction="double"] .ds-field__control {border-style:double;}
.ds-field[data-ds-text-construction="rail"] .ds-field__control {border-inline-start-width:calc(4 * var(--ds-field-border-width,.0625rem));}
.ds-field[data-ds-text-construction="bracket"] .ds-field__control {border-radius:0;border-block-color:transparent;background-image:linear-gradient(var(--field-border) 0 0),linear-gradient(var(--field-border) 0 0),linear-gradient(var(--field-border) 0 0),linear-gradient(var(--field-border) 0 0);background-size:.85rem var(--ds-field-border-width,.0625rem);background-position:left top,right top,left bottom,right bottom;background-repeat:no-repeat;}
.ds-field[data-ds-text-construction="sculpted"] .ds-field__control {border-radius:calc(var(--ds-field-radius,.375rem) + 1rem) var(--ds-field-radius,.375rem);}
.ds-field[data-ds-text-construction="minimal"] .ds-field__control {border-color:transparent;background:transparent;}
.ds-field[data-ds-text-label-placement="inside"] {gap:0;}
.ds-field[data-ds-text-label-placement="inside"]>.ds-field__label {position:absolute;z-index:1;inset-inline-start:var(--ds-field-padding-inline,.875rem);inset-block-start:.45rem;max-inline-size:calc(100% - 2 * var(--ds-field-padding-inline,.875rem));font-size:calc(var(--ds-field-size-label,1em) * .8);pointer-events:auto;}
.ds-field[data-ds-text-label-placement="inside"] .ds-field__control {padding-block-start:calc(var(--ds-field-size-paddingBlock,.75rem) + 1.5em);min-block-size:calc(var(--ds-field-size-minHeight,2.75rem) + 1.1em);}
.ds-field[data-ds-text-label-placement="notched"] {padding-block-start:.75rem;}
.ds-field[data-ds-text-label-placement="notched"]>.ds-field__label {position:absolute;z-index:1;inset-block-start:.75rem;inset-inline-start:var(--ds-field-padding-inline,.875rem);transform:translateY(-50%);max-inline-size:calc(100% - 2 * var(--ds-field-padding-inline,.875rem));padding-inline:.35em;background:var(--ds-colour-surface-raised,Canvas);font-size:calc(var(--ds-field-size-label,1em) * .85);}
.ds-field[data-ds-text-label-placement="bar"] {gap:0;}
.ds-field[data-ds-text-label-placement="bar"]>.ds-field__label {padding:.55rem var(--ds-field-padding-inline,.875rem);background:var(--ds-colour-surface-section,Canvas);border:var(--ds-field-border-width,.0625rem) solid var(--ds-field-rest-border,var(--ds-colour-border-control,CanvasText));border-block-end:0;border-radius:var(--ds-field-radius,.375rem) var(--ds-field-radius,.375rem) 0 0;}
.ds-field[data-ds-text-label-placement="bar"] .ds-field__control {border-start-start-radius:0;border-start-end-radius:0;}
@media(forced-colors:active){.ds-field[data-ds-text-construction] .ds-field__control{border:2px solid CanvasText;background:Canvas;box-shadow:none;}.ds-field[data-ds-text-label-placement="notched"]>.ds-field__label{background:Canvas;}}
`;
}
