/** Fixed colour construction v1. Editable appearance continues to consume
 * its existing policy tokens; standalone and accessibility requirements remain fixed. */
export function colourStyles():string{
 return '/* Generated from @kanbien/design-system-contracts/construction-styles#colourStyles; do not edit. */\n'+String.raw`/* Opt-in semantic application; product scopes or the validated authoring wrapper supply all values. */
/* Receiving-surface context for child shadows; caster paint is bound separately. */
.ds-colour {--ds-shadow-receiver:var(--ds-colour-surface-page,Canvas);}
.ds-colour-banner {--ds-shadow-receiver:var(--ds-colour-banner-background,Canvas);}
.ds-colour-section {--ds-shadow-receiver:var(--ds-colour-surface-section,Canvas);}
.ds-colour-raised {--ds-shadow-receiver:var(--ds-colour-surface-raised,Canvas);}
.ds-colour-accent {--ds-shadow-receiver:var(--ds-colour-accent-background,Canvas);}
.ds-colour-accent-subtle {--ds-shadow-receiver:var(--ds-colour-accent-subtle,Canvas);}
.ds-colour { color: var(--ds-colour-text-primary); background: var(--ds-colour-surface-page); }
.ds-colour a { color: var(--ds-colour-text-link); text-decoration: underline; text-underline-offset: .2em; }
.ds-colour :focus-visible { outline: 3px solid var(--ds-colour-focus-ring); outline-offset: 3px; }
.ds-colour-banner { color: var(--ds-colour-banner-foreground); background: var(--ds-colour-banner-background); }
.ds-colour-section { color: var(--ds-colour-text-primary); background: var(--ds-colour-surface-section); }
.ds-colour-raised { color: var(--ds-colour-text-primary); background: var(--ds-colour-surface-raised); }
.ds-colour-muted { color: var(--ds-colour-text-secondary); }
.ds-colour-accent { color: var(--ds-colour-accent-foreground); background: var(--ds-colour-accent-background); }
.ds-colour-accent-subtle { color: var(--ds-colour-accent-on-subtle); background: var(--ds-colour-accent-subtle); }
.ds-colour-action { color: var(--ds-colour-action-primary-foreground); background: var(--ds-colour-action-primary-background); border: 2px solid var(--ds-colour-border-control); }
.ds-colour-action:hover { background: var(--ds-colour-action-primary-hover); }
.ds-colour-action:active { background: var(--ds-colour-action-primary-active); }
.ds-colour-secondary { color: var(--ds-colour-action-secondary-foreground); background: var(--ds-colour-action-secondary-background); border: 2px solid var(--ds-colour-border-control); }
.ds-colour-input { color: var(--ds-colour-text-primary); background: var(--ds-colour-surface-raised); border: 2px solid var(--ds-colour-border-control); }
.ds-colour-success { color: var(--ds-colour-status-success-foreground); background: var(--ds-colour-status-success-background); }
.ds-colour-warning { color: var(--ds-colour-status-warning-foreground); background: var(--ds-colour-status-warning-background); }
.ds-colour-error { color: var(--ds-colour-status-error-foreground); background: var(--ds-colour-status-error-background); }
.ds-colour-info { color: var(--ds-colour-status-info-foreground); background: var(--ds-colour-status-info-background); }
`;
}
