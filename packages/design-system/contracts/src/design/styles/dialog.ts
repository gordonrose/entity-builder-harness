/** Fixed dialog construction v1. Editable appearance continues to consume
 * its existing policy tokens; standalone and accessibility requirements remain fixed. */
export function dialogStyles():string{
 return '/* Generated from @kanbien/design-system-contracts/construction-styles#dialogStyles; do not edit. */\n'+String.raw`.ds-dialog{--ds-modal-safe-gutter:min(var(--ds-modal-gutter),5dvw,5dvh);--ds-modal-safe-padding:min(var(--ds-modal-padding),8dvw);--ds-modal-safe-gap:min(var(--ds-modal-gap),4dvw);position:fixed;inset:0;margin:auto;padding:0;inline-size:var(--ds-modal-width);max-inline-size:calc(100dvw - 2 * var(--ds-modal-safe-gutter));block-size:fit-content;max-block-size:calc(100dvh - 2 * var(--ds-modal-safe-gutter));min-block-size:0;overflow:auto;overflow-wrap:anywhere;}
.ds-dialog:not([open]){display:none;}
.ds-dialog,.ds-dialog-body{scrollbar-gutter:auto;}
.ds-dialog[open]{display:flex;flex-direction:column;}
.ds-dialog[data-modal-height=viewport]{block-size:calc(100dvh - 2 * var(--ds-modal-safe-gutter));}
.ds-dialog-body{display:flex;flex-direction:column;gap:var(--ds-modal-safe-gap);padding:var(--ds-modal-safe-padding);min-inline-size:0;min-block-size:min(8rem,30dvh);overflow:auto;flex:1 1 auto;--ds-shadow-receiver:var(--ds-surface-paint);}
.ds-dialog-body>*{min-inline-size:0;flex:none;}
.ds-dialog-body>:where(p,h2,h3,h4){margin-block:0;}
.ds-dialog-footer{display:flex;flex-wrap:wrap;justify-content:flex-end;align-items:center;gap:var(--ds-modal-safe-gap);padding:var(--ds-modal-safe-padding);flex:none;}
.ds-dialog>.ds-divider{margin-block:0;flex:none;}
.ds-dialog :focus-visible{outline:3px solid var(--ds-surface-focus,var(--ds-colour-focus-ring));outline-offset:2px;}
@media(forced-colors:active){.ds-dialog{background:Canvas;color:CanvasText;border:1px solid CanvasText;box-shadow:none;}.ds-dialog[data-modal-instance]::backdrop{background:Canvas!important;opacity:.7;}}
`;
}
