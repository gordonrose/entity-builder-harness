/** Fixed surfaces construction v1. Editable appearance continues to consume
 * its existing policy tokens; standalone and accessibility requirements remain fixed. */
export function surfacesStyles():string{
 return '/* Generated from @kanbien/design-system-contracts/construction-styles#surfacesStyles; do not edit. */\n'+String.raw`.ds-surface{box-sizing:border-box;min-inline-size:0;border:var(--ds-surface-border-width) var(--ds-surface-border-style) var(--ds-surface-border-colour);border-radius:var(--ds-surface-effective-radius,var(--ds-surface-radius));background:var(--ds-surface-paint);color:var(--ds-surface-ink);--ds-shadow-object-surface:var(--ds-surface-paint);}
.ds-surface-content{min-inline-size:0;display:flex;flex-direction:column;--ds-surface-content-gap:var(--ds-card-gap);gap:var(--ds-surface-content-gap);--ds-shadow-receiver:var(--ds-surface-paint);}
.ds-surface-content>:where(h1,h2,h3,h4,h5,h6,p,hr){margin-block:0;}
.ds-surface--card{padding:var(--ds-card-padding);}
.ds-page-background{box-sizing:border-box;min-inline-size:0;background-color:var(--ds-page-paint,var(--ds-colour-surface-page));color:var(--ds-page-ink,var(--ds-colour-text-primary));background-image:var(--ds-page-background-image,none);background-size:var(--ds-page-background-size,auto);background-repeat:repeat;background-position:center;--ds-shadow-receiver:var(--ds-page-paint,var(--ds-colour-surface-page));--ds-surface-link:var(--ds-page-link,var(--ds-colour-text-link));--ds-surface-focus:var(--ds-page-focus,var(--ds-colour-focus-ring));}
@media(forced-colors:active){.ds-page-background{background:Canvas;}}
.ds-surface--menu{padding-inline:var(--ds-surface-padding-inline);padding-block:var(--ds-surface-padding-block);border-block-start-width:var(--ds-surface-border-top-width);border-block-end-width:var(--ds-surface-border-bottom-width);border-inline-width:var(--ds-surface-border-side-width);}
.ds-surface--menu>.ds-surface-content{--ds-surface-content-gap:var(--ds-menu-gap);}
.ds-dropdown-surface{box-sizing:border-box;min-inline-size:0;padding:var(--ds-menu-padding,.5rem);border:var(--ds-surface-border-width,1px) var(--ds-surface-border-style,solid) var(--ds-dropdown-border,var(--ds-colour-border-control,CanvasText));border-radius:var(--ds-surface-radius,.5rem);background:var(--ds-dropdown-surface,var(--ds-colour-surface-raised,Canvas));color:var(--ds-dropdown-ink,var(--ds-colour-text-primary,CanvasText));font:inherit;text-align:start;overflow:auto;overscroll-behavior:contain;}
.ds-dropdown-surface[data-dropdown-scroll=body]{padding:0;overflow:hidden;}
.ds-dropdown-surface[data-dropdown-scroll=body]:not([popover]),.ds-dropdown-surface[data-dropdown-scroll=body]:popover-open{display:flex;flex-direction:column;}
.ds-dropdown-surface__header,.ds-dropdown-surface__footer{flex:none;background:var(--ds-dropdown-header-surface,var(--ds-dropdown-surface));color:var(--ds-dropdown-header-ink,var(--ds-dropdown-ink));}
.ds-dropdown-surface__header{border-block-end:var(--ds-divider-width,1px) var(--ds-divider-style,solid) var(--ds-divider-colour,var(--ds-colour-border-control));}
.ds-dropdown-surface__footer{border-block-start:var(--ds-divider-width,1px) var(--ds-divider-style,solid) var(--ds-divider-colour,var(--ds-colour-border-control));}
.ds-dropdown-surface__body{flex:1 1 auto;min-block-size:0;overflow:auto;overscroll-behavior:contain;padding:var(--ds-menu-padding,.5rem);scroll-padding-block:var(--ds-menu-padding,.5rem);}
.ds-dropdown-surface :focus-visible{outline:2px solid var(--ds-dropdown-focus,var(--ds-colour-focus-ring,Highlight));outline-offset:-2px;}
.ds-dropdown-surface a:not(.ds-action){color:var(--ds-surface-link,var(--ds-colour-text-link));}
@media(forced-colors:active){.ds-dropdown-surface,.ds-dropdown-surface__header,.ds-dropdown-surface__footer{background:Canvas;color:CanvasText;border-color:CanvasText;box-shadow:none!important;}}
.ds-menu-link{display:block;padding:var(--ds-spacing-caption-gap,.5rem) var(--ds-spacing-control-gap,.75rem);min-block-size:2.75rem;color:inherit;border-radius:var(--ds-surface-radius);text-decoration:underline;text-underline-offset:.2em;overflow-wrap:anywhere;cursor:var(--ds-cursor-pointer,pointer);}
.ds-menu-link[aria-current=page]{font-weight:700;text-decoration-thickness:.15em;outline:1px solid currentColor;outline-offset:-1px;}
.ds-menu-link:focus-visible{outline:3px solid var(--ds-surface-focus,var(--ds-colour-focus-ring));outline-offset:2px;}
.ds-surface a:not(.ds-action),.ds-side-panel a:not(.ds-action){color:var(--ds-surface-link,var(--ds-colour-text-link));}
.ds-surface .ds-menu-link{color:inherit;}
.ds-surface :focus-visible{outline:3px solid var(--ds-surface-focus,var(--ds-colour-focus-ring));outline-offset:2px;}
.ds-page-background a:not(.ds-action){color:var(--ds-surface-link,var(--ds-page-link,var(--ds-colour-text-link)));}
.ds-page-background :focus-visible{outline-color:var(--ds-surface-focus,var(--ds-page-focus,var(--ds-colour-focus-ring)));}
.ds-divider{inline-size:100%;box-sizing:border-box;min-inline-size:0;margin-inline:0;margin-block:var(--ds-divider-space-before) var(--ds-divider-space-after);color:inherit;}
.ds-surface-content>.ds-divider:not(:first-child){margin-block-start:calc(var(--ds-divider-space-before) - var(--ds-surface-content-gap));}
.ds-surface-content>.ds-divider:not(:last-child){margin-block-end:calc(var(--ds-divider-space-after) - var(--ds-surface-content-gap));}
.ds-surface-content>.ds-divider+.ds-divider{margin-block-start:var(--ds-divider-space-before);}
.ds-surface-content>.container-divider{inline-size:calc(100% + var(--ds-surface-padding) * 2);margin-inline:calc(var(--ds-surface-padding) * -1);}
.ds-divider-line{display:block;min-inline-size:0;border:0;border-block-start:var(--ds-divider-width) var(--ds-divider-style) var(--ds-divider-colour);--ds-shadow-object-surface:var(--ds-divider-colour);}
.ds-divider-line[data-divider-effect=inset]{box-shadow:0 -1px 0 color-mix(in srgb,var(--ds-shadow-tint) calc(25% * var(--ds-shadow-strength,1) * var(--ds-divider-depth)),transparent),0 1px 0 color-mix(in srgb,white calc(20% * var(--ds-shadow-strength,1) * var(--ds-divider-depth)),transparent);}
.ds-divider-line[data-divider-effect=raised]{box-shadow:calc(2px * var(--ds-shadow-direction,.5)) 2px calc(3px * var(--ds-shadow-softness,1)) color-mix(in srgb,var(--ds-shadow-tint) calc(24% * var(--ds-shadow-strength,1) * var(--ds-divider-depth)),transparent),calc(4px * var(--ds-shadow-direction,.5)) 4px calc(7px * var(--ds-shadow-softness,1)) color-mix(in srgb,var(--ds-shadow-tint) calc(12% * var(--ds-shadow-strength,1) * var(--ds-divider-depth)),transparent);}
.ds-divider--labelled{display:flex;align-items:center;gap:var(--ds-space-3,.75rem);}
.ds-divider--labelled>.ds-divider-line{flex:1;}
.ds-divider-label{flex:0 1 auto;max-inline-size:75%;overflow-wrap:anywhere;text-align:center;font:inherit;}
@media(forced-colors:active){.ds-divider-line{border-block-start-color:CanvasText;box-shadow:none!important;}}
`;
}
