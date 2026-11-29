/** Versioned fixed action construction. Editable paint/geometry remains token-bound;
 * standalone fallbacks preserve the supported unscoped button/link appearance. */
export const actionStyleSchema='kanbien.action-construction/v1' as const;
export function actionStyles():string{
 return '/* Generated from @kanbien/design-system-contracts/design/action-styles#actionStyles; do not edit. */\n'+`/* Builder variables come from ActionsScope or a product's compileActions output.
   Inspection scopes can forward pointer state for inert specimens. :where keeps
   selector specificity identical; native and inspected states share declarations. */
.ds-action-target {position:relative;isolation:isolate;min-inline-size:0;}
.ds-action-target__content {position:relative;z-index:1;pointer-events:none;}
.ds-action-target__content :is(input,textarea,select,button,a[href],label,summary,[contenteditable],[tabindex]) {pointer-events:auto;}
.ds-action-target__trigger {position:absolute;z-index:0;inset:0;inline-size:100%;block-size:100%;box-sizing:border-box;margin:0;padding:0;border:0;background:transparent;border-radius:inherit;cursor:var(--ds-cursor-pointer,pointer);}
.ds-action-target__trigger:disabled {cursor:var(--ds-cursor-unavailable,not-allowed);}
.ds-action-target__trigger:not(:disabled):hover {box-shadow:var(--ds-action-hover-shadow,none);}
.ds-action-target__trigger:not(:disabled):active {box-shadow:var(--ds-action-pressed-shadow,none);}
.ds-action-target__trigger:focus-visible {outline:var(--ds-action-focus-width) var(--ds-action-focus-style) var(--ds-colour-focus-ring,Highlight);outline-offset:var(--ds-action-focus-offset);}
@media(forced-colors:active){.ds-action-target__trigger:focus-visible{outline-color:Highlight;}}
.ds-action {
  --ds-action-rest-color:var(--ds-colour-text-primary,CanvasText);
  --ds-action-rest-background:var(--ds-colour-surface-raised,Canvas);
  --ds-action-height: var(--ds-action-height-medium, 2.75rem);
  --ds-action-padding: var(--ds-action-padding-medium, 1.125rem);
  display: inline-flex; align-items: center; justify-content: center;
  gap: var(--ds-action-gap, .5em); box-sizing: border-box;
  min-block-size: var(--ds-action-height); max-inline-size: 100%;
  padding: .5em var(--ds-action-padding); margin: 0;
  border: var(--ds-action-border-width, .125rem) solid var(--ds-colour-border-control, currentColor);
  border-radius: var(--ds-action-radius, .5rem);
  font-family: var(--ds-typography-helper-font-family, system-ui, sans-serif);
  font-size: 1rem; font-weight: var(--ds-typography-helper-font-weight, 400);
  font-style: var(--ds-typography-helper-font-style, normal); line-height: 1.4;
  text-align: center; text-decoration: none; cursor: var(--ds-cursor-pointer,pointer);
  color: var(--ds-action-rest-color); background: var(--ds-action-rest-background);
  overflow-wrap: anywhere; vertical-align: middle;
  box-shadow:var(--ds-action-rest-shadow,none);
}
.ds-action--small {--ds-action-height:var(--ds-action-height-small,2.25rem);--ds-action-padding:var(--ds-action-padding-small,.875rem);font-size:.875rem;}
.ds-action--large {--ds-action-height:var(--ds-action-height-large,3.25rem);--ds-action-padding:var(--ds-action-padding-large,1.5rem);font-size:1.125rem;}
.ds-action--primary {--ds-action-rest-color:var(--ds-colour-action-primary-foreground,Canvas);--ds-action-rest-background:var(--ds-colour-action-primary-background,CanvasText);}
.ds-action--secondary {--ds-action-rest-color:var(--ds-colour-action-secondary-foreground,CanvasText);--ds-action-rest-background:var(--ds-colour-action-secondary-background,Canvas);}
.ds-action--quiet {border-color:transparent;--ds-action-rest-color:var(--ds-colour-text-link,LinkText);--ds-action-rest-background:transparent;}
.ds-action:not(:disabled):not([aria-disabled=true]):is(:hover,:where([data-ds-preview-state] .ds-action)) {text-decoration:var(--ds-action-hover-decoration,underline);text-decoration-thickness:var(--ds-action-hover-underline-width,auto);text-underline-offset:.2em;box-shadow:var(--ds-action-hover-shadow,none);transform:translateY(var(--ds-action-hover-offset,0rem));}
.ds-action--secondary:not(:disabled):not([aria-disabled=true]):is(:hover,:where([data-ds-preview-state] .ds-action)) {background:var(--ds-action-hover-secondary-background,var(--ds-action-rest-background));color:var(--ds-action-hover-secondary-color,var(--ds-action-rest-color));}
.ds-action--quiet:not(:disabled):not([aria-disabled=true]):is(:hover,:where([data-ds-preview-state] .ds-action)) {background:var(--ds-action-hover-quiet-background,var(--ds-action-rest-background));color:var(--ds-action-hover-quiet-color,var(--ds-action-rest-color));}
.ds-action--primary:not(:disabled):not([aria-disabled=true]):is(:hover,:where([data-ds-preview-state] .ds-action)) {background:var(--ds-action-hover-primary-background,var(--ds-colour-action-primary-hover,var(--ds-colour-action-primary-background,CanvasText)));}
.ds-action--primary:not(:disabled):not([aria-disabled=true]):is(:active,:where([data-ds-preview-state=pressed] .ds-action)) {background:var(--ds-action-pressed-background,var(--ds-colour-action-primary-active,var(--ds-colour-action-primary-background,CanvasText)));}
.ds-action--secondary:not(:disabled):not([aria-disabled=true]):is(:active,:where([data-ds-preview-state=pressed] .ds-action)) {background:var(--ds-action-pressed-secondary-background,var(--ds-action-rest-background));color:var(--ds-action-pressed-secondary-color,var(--ds-action-rest-color));}
.ds-action--quiet:not(:disabled):not([aria-disabled=true]):is(:active,:where([data-ds-preview-state=pressed] .ds-action)) {background:var(--ds-action-pressed-quiet-background,var(--ds-action-rest-background));color:var(--ds-action-pressed-quiet-color,var(--ds-action-rest-color));}
.ds-action:not(:disabled):not([aria-disabled=true]):is(:active,:where([data-ds-preview-state=pressed] .ds-action)) {text-decoration-line:var(--ds-action-pressed-decoration,none);text-decoration-thickness:var(--ds-action-pressed-underline-width,auto);box-shadow:var(--ds-action-pressed-shadow,inset 0 0 0 2px currentColor);transform:translateY(var(--ds-action-pressed-offset,0rem));}
.ds-action:disabled {cursor:var(--ds-cursor-unavailable,not-allowed);border-style:var(--ds-action-unavailable-border-style,dashed);border-width:var(--ds-action-unavailable-border-width,var(--ds-action-border-width,.125rem));border-color:var(--ds-colour-border-control,currentColor);color:var(--ds-action-unavailable-color,var(--ds-colour-text-secondary,GrayText));background:var(--ds-action-unavailable-background,var(--ds-colour-surface-section,Canvas));}
.ds-action--primary:disabled {color:var(--ds-action-unavailable-primary-color,var(--ds-colour-text-secondary,GrayText));background:var(--ds-action-unavailable-primary-background,var(--ds-colour-surface-section,Canvas));}
.ds-action--secondary:disabled {color:var(--ds-action-unavailable-secondary-color,var(--ds-colour-text-secondary,GrayText));background:var(--ds-action-unavailable-secondary-background,var(--ds-colour-surface-section,Canvas));}
.ds-action--quiet:disabled {color:var(--ds-action-unavailable-quiet-color,var(--ds-colour-text-secondary,GrayText));background:var(--ds-action-unavailable-quiet-background,var(--ds-colour-surface-section,Canvas));}
.ds-action[data-loading]:not(:disabled) {cursor:var(--ds-cursor-progress,progress);box-shadow:var(--ds-action-processing-outline,none);}
.ds-action--full {inline-size:100%;}
.ds-action--icon {min-inline-size:var(--ds-action-height);padding:.5em;}
.ds-action-label {min-inline-size:0;}
.ds-action-icon {display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;inline-size:1.25em;block-size:1.25em;}
.ds-action-icon svg,.ds-action--icon svg {display:block;inline-size:1.25em;block-size:1.25em;}
.ds-action--icon .ds-action-label {display:inline-flex;align-items:center;justify-content:center;}
.ds-action--icon[data-loading] .ds-action-label {display:none;}
.ds-action-spinner {font-size:calc(1em * var(--ds-action-processing-scale,1));inline-size:var(--ds-action-processing-width,1em);block-size:var(--ds-action-processing-height,1em);margin-inline:var(--ds-action-processing-margin,0em);flex-shrink:0;border:var(--ds-action-processing-border,2px solid currentColor);border-inline-end-color:transparent;border-radius:var(--ds-action-processing-radius,50%);background:var(--ds-action-processing-background,transparent);box-shadow:var(--ds-action-processing-shadow,none);animation:var(--ds-action-processing-animation,ds-action-spin .8s linear infinite);}
.ds-link {color:var(--ds-colour-text-link,LinkText);text-decoration:underline;text-underline-offset:.2em;overflow-wrap:anywhere;cursor:var(--ds-cursor-pointer,pointer);}
.ds-link:hover {text-decoration-thickness:.15em;}
.ds-action:focus-visible,.ds-link:focus-visible {outline:var(--ds-action-focus-width) var(--ds-action-focus-style) var(--ds-colour-focus-ring,Highlight);outline-offset:var(--ds-action-focus-offset);}
@keyframes ds-action-spin {to {transform:rotate(360deg);}}
@keyframes ds-action-pulse {50% {opacity:.55;}}

/* Each variant bridges its complete policy map to local state roles. */
.ds-action--primary {
  --ds-action-rest-inset-colour:var(--ds-action-colour-rest-primary-inset,currentColor);
  --ds-action-hover-inset-colour:var(--ds-action-colour-hover-primary-inset,currentColor);
  --ds-action-pressed-inset-colour:var(--ds-action-colour-pressed-primary-inset,currentColor);
  --ds-action-processing-inset-colour:var(--ds-action-colour-processing-primary-inset,currentColor);
  --ds-action-rest-custom-surface:var(--ds-action-colour-rest-primary-surface);
  --ds-action-rest-custom-text:var(--ds-action-colour-rest-primary-text);
  --ds-action-rest-custom-border:var(--ds-action-colour-rest-primary-border);
  --ds-action-hover-custom-surface:var(--ds-action-colour-hover-primary-surface);
  --ds-action-hover-custom-text:var(--ds-action-colour-hover-primary-text);
  --ds-action-hover-custom-border:var(--ds-action-colour-hover-primary-border);
  --ds-action-pressed-custom-surface:var(--ds-action-colour-pressed-primary-surface);
  --ds-action-pressed-custom-text:var(--ds-action-colour-pressed-primary-text);
  --ds-action-pressed-custom-border:var(--ds-action-colour-pressed-primary-border);
  --ds-action-unavailable-custom-surface:var(--ds-action-colour-unavailable-primary-surface);
  --ds-action-unavailable-custom-text:var(--ds-action-colour-unavailable-primary-text);
  --ds-action-unavailable-custom-border:var(--ds-action-colour-unavailable-primary-border);
  --ds-action-processing-custom-surface:var(--ds-action-colour-processing-primary-surface);
  --ds-action-processing-custom-text:var(--ds-action-colour-processing-primary-text);
  --ds-action-processing-custom-border:var(--ds-action-colour-processing-primary-border);
  --ds-action-hover-base-surface:var(--ds-action-hover-primary-background,var(--ds-colour-action-primary-hover,CanvasText));
  --ds-action-hover-base-text:var(--ds-action-rest-color);
  --ds-action-pressed-base-surface:var(--ds-action-pressed-background,var(--ds-colour-action-primary-active,CanvasText));
  --ds-action-pressed-base-text:var(--ds-action-rest-color);
  --ds-action-unavailable-base-text:var(--ds-action-unavailable-primary-color,var(--ds-colour-text-secondary,GrayText));
  --ds-action-unavailable-base-surface:var(--ds-action-unavailable-primary-background,var(--ds-colour-surface-section,Canvas));
  --ds-action-rest-base-border:var(--ds-colour-border-control,currentColor);
}
.ds-action--secondary {
  --ds-action-rest-inset-colour:var(--ds-action-colour-rest-secondary-inset,currentColor);
  --ds-action-hover-inset-colour:var(--ds-action-colour-hover-secondary-inset,currentColor);
  --ds-action-pressed-inset-colour:var(--ds-action-colour-pressed-secondary-inset,currentColor);
  --ds-action-processing-inset-colour:var(--ds-action-colour-processing-secondary-inset,currentColor);
  --ds-action-rest-custom-surface:var(--ds-action-colour-rest-secondary-surface);
  --ds-action-rest-custom-text:var(--ds-action-colour-rest-secondary-text);
  --ds-action-rest-custom-border:var(--ds-action-colour-rest-secondary-border);
  --ds-action-hover-custom-surface:var(--ds-action-colour-hover-secondary-surface);
  --ds-action-hover-custom-text:var(--ds-action-colour-hover-secondary-text);
  --ds-action-hover-custom-border:var(--ds-action-colour-hover-secondary-border);
  --ds-action-pressed-custom-surface:var(--ds-action-colour-pressed-secondary-surface);
  --ds-action-pressed-custom-text:var(--ds-action-colour-pressed-secondary-text);
  --ds-action-pressed-custom-border:var(--ds-action-colour-pressed-secondary-border);
  --ds-action-unavailable-custom-surface:var(--ds-action-colour-unavailable-secondary-surface);
  --ds-action-unavailable-custom-text:var(--ds-action-colour-unavailable-secondary-text);
  --ds-action-unavailable-custom-border:var(--ds-action-colour-unavailable-secondary-border);
  --ds-action-processing-custom-surface:var(--ds-action-colour-processing-secondary-surface);
  --ds-action-processing-custom-text:var(--ds-action-colour-processing-secondary-text);
  --ds-action-processing-custom-border:var(--ds-action-colour-processing-secondary-border);
  --ds-action-hover-base-surface:var(--ds-action-hover-secondary-background,var(--ds-action-rest-background));
  --ds-action-hover-base-text:var(--ds-action-hover-secondary-color,var(--ds-action-rest-color));
  --ds-action-pressed-base-surface:var(--ds-action-pressed-secondary-background,var(--ds-action-rest-background));
  --ds-action-pressed-base-text:var(--ds-action-pressed-secondary-color,var(--ds-action-rest-color));
  --ds-action-unavailable-base-text:var(--ds-action-unavailable-secondary-color,var(--ds-colour-text-secondary,GrayText));
  --ds-action-unavailable-base-surface:var(--ds-action-unavailable-secondary-background,var(--ds-colour-surface-section,Canvas));
  --ds-action-rest-base-border:var(--ds-colour-border-control,currentColor);
}
.ds-action--quiet {
  --ds-action-rest-inset-colour:var(--ds-action-colour-rest-quiet-inset,currentColor);
  --ds-action-hover-inset-colour:var(--ds-action-colour-hover-quiet-inset,currentColor);
  --ds-action-pressed-inset-colour:var(--ds-action-colour-pressed-quiet-inset,currentColor);
  --ds-action-processing-inset-colour:var(--ds-action-colour-processing-quiet-inset,currentColor);
  --ds-action-rest-custom-surface:var(--ds-action-colour-rest-quiet-surface);
  --ds-action-rest-custom-text:var(--ds-action-colour-rest-quiet-text);
  --ds-action-rest-custom-border:var(--ds-action-colour-rest-quiet-border);
  --ds-action-hover-custom-surface:var(--ds-action-colour-hover-quiet-surface);
  --ds-action-hover-custom-text:var(--ds-action-colour-hover-quiet-text);
  --ds-action-hover-custom-border:var(--ds-action-colour-hover-quiet-border);
  --ds-action-pressed-custom-surface:var(--ds-action-colour-pressed-quiet-surface);
  --ds-action-pressed-custom-text:var(--ds-action-colour-pressed-quiet-text);
  --ds-action-pressed-custom-border:var(--ds-action-colour-pressed-quiet-border);
  --ds-action-unavailable-custom-surface:var(--ds-action-colour-unavailable-quiet-surface);
  --ds-action-unavailable-custom-text:var(--ds-action-colour-unavailable-quiet-text);
  --ds-action-unavailable-custom-border:var(--ds-action-colour-unavailable-quiet-border);
  --ds-action-processing-custom-surface:var(--ds-action-colour-processing-quiet-surface);
  --ds-action-processing-custom-text:var(--ds-action-colour-processing-quiet-text);
  --ds-action-processing-custom-border:var(--ds-action-colour-processing-quiet-border);
  --ds-action-hover-base-surface:var(--ds-action-hover-quiet-background,var(--ds-action-rest-background));
  --ds-action-hover-base-text:var(--ds-action-hover-quiet-color,var(--ds-action-rest-color));
  --ds-action-pressed-base-surface:var(--ds-action-pressed-quiet-background,var(--ds-action-rest-background));
  --ds-action-pressed-base-text:var(--ds-action-pressed-quiet-color,var(--ds-action-rest-color));
  --ds-action-unavailable-base-text:var(--ds-action-unavailable-quiet-color,var(--ds-colour-text-secondary,GrayText));
  --ds-action-unavailable-base-surface:var(--ds-action-unavailable-quiet-background,var(--ds-colour-surface-section,Canvas));
  --ds-action-rest-base-border:transparent;
}

.ds-action {color:var(--ds-action-rest-custom-text,var(--ds-action-rest-color));background:var(--ds-action-rest-custom-surface,var(--ds-action-rest-background));border-color:var(--ds-action-rest-custom-border,var(--ds-action-rest-base-border));}
.ds-action:not(:disabled):not([aria-disabled=true]):is(:hover,:where([data-ds-preview-state] .ds-action)) {color:var(--ds-action-hover-custom-text,var(--ds-action-rest-custom-text,var(--ds-action-hover-base-text)));background:var(--ds-action-hover-custom-surface,var(--ds-action-hover-base-surface));border-color:var(--ds-action-hover-custom-border,var(--ds-action-rest-custom-border,var(--ds-action-rest-base-border)));}
.ds-action:not(:disabled):not([aria-disabled=true]):is(:active,:where([data-ds-preview-state=pressed] .ds-action)) {color:var(--ds-action-pressed-custom-text,var(--ds-action-pressed-base-text));background:var(--ds-action-pressed-custom-surface,var(--ds-action-pressed-base-surface));border-color:var(--ds-action-pressed-custom-border,var(--ds-action-rest-custom-border,var(--ds-action-rest-base-border)));}
.ds-action:disabled {color:var(--ds-action-unavailable-custom-text,var(--ds-action-unavailable-base-text));background:var(--ds-action-unavailable-custom-surface,var(--ds-action-unavailable-base-surface));border-color:var(--ds-action-unavailable-custom-border,var(--ds-colour-border-control,currentColor));}
.ds-action[data-loading]:not(:disabled) {color:var(--ds-action-processing-custom-text,var(--ds-action-rest-custom-text,var(--ds-action-rest-color)));background:var(--ds-action-processing-custom-surface,var(--ds-action-rest-custom-surface,var(--ds-action-rest-background)));border-color:var(--ds-action-processing-custom-border,var(--ds-action-rest-custom-border,var(--ds-action-rest-base-border)));}
/* State paint is resolved together by the builder, including themed text safety.
   Borders, inset edges and interaction geometry keep their independent maps. */
.ds-action--primary {
  --ds-action-paint-rest-surface:var(--ds-action-paint-rest-primary-surface);
  --ds-action-paint-rest-text:var(--ds-action-paint-rest-primary-text);
  --ds-action-paint-hover-surface:var(--ds-action-paint-hover-primary-surface);
  --ds-action-paint-hover-text:var(--ds-action-paint-hover-primary-text);
  --ds-action-paint-pressed-surface:var(--ds-action-paint-pressed-primary-surface);
  --ds-action-paint-pressed-text:var(--ds-action-paint-pressed-primary-text);
  --ds-action-paint-unavailable-surface:var(--ds-action-paint-unavailable-primary-surface);
  --ds-action-paint-unavailable-text:var(--ds-action-paint-unavailable-primary-text);
  --ds-action-paint-processing-surface:var(--ds-action-paint-processing-primary-surface);
  --ds-action-paint-processing-text:var(--ds-action-paint-processing-primary-text);
}
.ds-action--secondary {
  --ds-action-paint-rest-surface:var(--ds-action-paint-rest-secondary-surface);
  --ds-action-paint-rest-text:var(--ds-action-paint-rest-secondary-text);
  --ds-action-paint-hover-surface:var(--ds-action-paint-hover-secondary-surface);
  --ds-action-paint-hover-text:var(--ds-action-paint-hover-secondary-text);
  --ds-action-paint-pressed-surface:var(--ds-action-paint-pressed-secondary-surface);
  --ds-action-paint-pressed-text:var(--ds-action-paint-pressed-secondary-text);
  --ds-action-paint-unavailable-surface:var(--ds-action-paint-unavailable-secondary-surface);
  --ds-action-paint-unavailable-text:var(--ds-action-paint-unavailable-secondary-text);
  --ds-action-paint-processing-surface:var(--ds-action-paint-processing-secondary-surface);
  --ds-action-paint-processing-text:var(--ds-action-paint-processing-secondary-text);
}
.ds-action--quiet {
  --ds-action-paint-rest-surface:var(--ds-action-paint-rest-quiet-surface);
  --ds-action-paint-rest-text:var(--ds-action-paint-rest-quiet-text);
  --ds-action-paint-hover-surface:var(--ds-action-paint-hover-quiet-surface);
  --ds-action-paint-hover-text:var(--ds-action-paint-hover-quiet-text);
  --ds-action-paint-pressed-surface:var(--ds-action-paint-pressed-quiet-surface);
  --ds-action-paint-pressed-text:var(--ds-action-paint-pressed-quiet-text);
  --ds-action-paint-unavailable-surface:var(--ds-action-paint-unavailable-quiet-surface);
  --ds-action-paint-unavailable-text:var(--ds-action-paint-unavailable-quiet-text);
  --ds-action-paint-processing-surface:var(--ds-action-paint-processing-quiet-surface);
  --ds-action-paint-processing-text:var(--ds-action-paint-processing-quiet-text);
}
.ds-action {
  color:var(--ds-action-paint-rest-text,var(--ds-action-rest-custom-text,var(--ds-action-rest-color)));
  background:var(--ds-action-paint-rest-surface,var(--ds-action-rest-custom-surface,var(--ds-action-rest-background)));
}
.ds-action:not(:disabled):not([aria-disabled=true]):is(:hover,:where([data-ds-preview-state] .ds-action)) {
  color:var(--ds-action-paint-hover-text,var(--ds-action-hover-custom-text,var(--ds-action-rest-custom-text,var(--ds-action-hover-base-text))));
  background:var(--ds-action-paint-hover-surface,var(--ds-action-hover-custom-surface,var(--ds-action-hover-base-surface)));
}
.ds-action:not(:disabled):not([aria-disabled=true]):is(:active,:where([data-ds-preview-state=pressed] .ds-action)) {
  color:var(--ds-action-paint-pressed-text,var(--ds-action-pressed-custom-text,var(--ds-action-pressed-base-text)));
  background:var(--ds-action-paint-pressed-surface,var(--ds-action-pressed-custom-surface,var(--ds-action-pressed-base-surface)));
}
.ds-action:disabled {
  color:var(--ds-action-paint-unavailable-text,var(--ds-action-unavailable-custom-text,var(--ds-action-unavailable-base-text)));
  background:var(--ds-action-paint-unavailable-surface,var(--ds-action-unavailable-custom-surface,var(--ds-action-unavailable-base-surface)));
}
.ds-action[data-loading]:not(:disabled) {
  color:var(--ds-action-paint-processing-text,var(--ds-action-processing-custom-text,var(--ds-action-rest-custom-text,var(--ds-action-rest-color))));
  background:var(--ds-action-paint-processing-surface,var(--ds-action-processing-custom-surface,var(--ds-action-rest-custom-surface,var(--ds-action-rest-background))));
}
/* Local recomposition keeps inherited policy geometry separate from object tint. */
.ds-action {
  --ds-action-rest-effect:inset 0 0 0 var(--ds-action-rest-inset-width,0px) var(--ds-action-rest-inset-colour,currentColor);
  --ds-action-hover-effect:inset 0 0 0 var(--ds-action-hover-inset-width,0px) var(--ds-action-hover-inset-colour,currentColor),0 var(--ds-action-hover-hard-shadow-depth,0px) 0 currentColor;
  --ds-action-pressed-effect:inset 0 0 0 var(--ds-action-pressed-inset-width,2px) var(--ds-action-pressed-inset-colour,currentColor),0 var(--ds-action-pressed-hard-shadow-depth,0px) 0 currentColor;
  --ds-action-processing-effect:inset 0 0 0 var(--ds-action-processing-inset-width,0px) var(--ds-action-processing-inset-colour,currentColor);
  --ds-shadow-object-surface:var(--ds-action-rest-custom-surface,var(--ds-action-rest-shadow-surface,var(--ds-action-rest-background)));
}
.ds-action:not(:disabled):not([aria-disabled=true]):is(:hover,:where([data-ds-preview-state] .ds-action)) {--ds-shadow-object-surface:var(--ds-action-hover-custom-surface,var(--ds-action-hover-shadow-surface,var(--ds-action-hover-base-surface)));}
.ds-action:not(:disabled):not([aria-disabled=true]):is(:active,:where([data-ds-preview-state=pressed] .ds-action)) {--ds-shadow-object-surface:var(--ds-action-pressed-custom-surface,var(--ds-action-pressed-shadow-surface,var(--ds-action-pressed-base-surface)));}
.ds-action:disabled {--ds-shadow-object-surface:var(--ds-action-unavailable-custom-surface,var(--ds-action-unavailable-shadow-surface,var(--ds-action-unavailable-base-surface)));}
.ds-action[data-loading]:not(:disabled) {--ds-shadow-object-surface:var(--ds-action-processing-custom-surface,var(--ds-action-rest-custom-surface,var(--ds-action-rest-shadow-surface,var(--ds-action-rest-background))));}
.ds-action--quiet {
  --ds-action-rest-shadow-surface:var(--ds-shadow-receiver,Canvas);
  --ds-action-hover-shadow-surface:var(--ds-action-hover-quiet-shadow-surface,var(--ds-shadow-receiver,Canvas));
  --ds-action-pressed-shadow-surface:var(--ds-action-pressed-quiet-shadow-surface,var(--ds-shadow-receiver,Canvas));
  --ds-action-unavailable-shadow-surface:var(--ds-action-unavailable-quiet-shadow-surface,var(--ds-action-unavailable-base-surface));
}
.ds-action-indicator {display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;font-size:calc(1em * var(--ds-action-processing-scale,1));}
.ds-action-indicator .ds-action-spinner {display:var(--ds-action-indicator-spinner-display,inline-block);font-size:1em;}
.ds-action-double-ring,.ds-action-orbit {position:relative;box-sizing:border-box;inline-size:1em;block-size:1em;animation:var(--ds-action-indicator-animation,ds-action-spin 1.2s linear infinite);}
.ds-action-double-ring {display:var(--ds-action-indicator-double-ring-display,none);border:1px solid currentColor;border-inline-start-color:transparent;border-radius:50%;}
.ds-action-double-ring::after {content:"";position:absolute;inset:3px;border:1px solid currentColor;border-inline-end-color:transparent;border-radius:50%;}
.ds-action-orbit {display:var(--ds-action-indicator-orbit-display,none);border:1px dotted currentColor;border-radius:50%;}
.ds-action-orbit::after {content:"";position:absolute;inline-size:.3em;block-size:.3em;inset-block-start:-.1em;inset-inline-start:.3em;background:currentColor;border-radius:50%;}
.ds-action-bounce {display:var(--ds-action-indicator-bounce-display,none);align-items:center;justify-content:space-between;inline-size:1.3em;block-size:1em;}
.ds-action-equalizer {display:var(--ds-action-indicator-equalizer-display,none);align-items:center;justify-content:space-between;inline-size:1.15em;block-size:1em;}
.ds-action-bounce i,.ds-action-equalizer i {display:block;background:currentColor;animation:var(--ds-action-indicator-animation,none);}
.ds-action-bounce i {inline-size:.28em;block-size:.28em;border-radius:50%;}
.ds-action-equalizer i {inline-size:.18em;block-size:.85em;border-radius:.08em;}
.ds-action-bounce i:nth-child(2),.ds-action-equalizer i:nth-child(2) {animation-delay:-.2s;}
.ds-action-bounce i:nth-child(3),.ds-action-equalizer i:nth-child(3) {animation-delay:-.4s;}
.ds-action-equalizer i:nth-child(4) {animation-delay:-.6s;}
@keyframes ds-action-bounce {50% {transform:translateY(-.25em);}}
@keyframes ds-action-equalizer {50% {transform:scaleY(.3);}}
@media(prefers-reduced-motion:reduce){.ds-action-double-ring,.ds-action-orbit,.ds-action-bounce i,.ds-action-equalizer i {animation:none;}}
@media(forced-colors:active){.ds-action:disabled {color:GrayText;border-color:GrayText;}}
@media(prefers-reduced-motion:reduce){.ds-action-spinner{animation:none;}.ds-action:not(:disabled):not([aria-disabled=true]):is(:is(:hover,:where([data-ds-preview-state] .ds-action)),:is(:active,:where([data-ds-preview-state=pressed] .ds-action))){transform:none;}}
@media(forced-colors:active){.ds-action{border-color:ButtonText;}.ds-action:disabled{color:GrayText;border-color:GrayText;}.ds-action:focus-visible,.ds-link:focus-visible{outline-color:Highlight;}}
`;
}
