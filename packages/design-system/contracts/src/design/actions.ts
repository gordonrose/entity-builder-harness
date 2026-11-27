import {validateActions, resolveActionInteraction, type ActionInteraction} from './action-policy.js';
import {actionColourVariables} from './action-colours.js';
import {shadowGeometryVariables} from './shadows.js';
import {actionPaintVariables} from './action-paint.js';
import type {ColourRole,HexColour} from './01.tokens/colour-roles.js';
type ElevationState='rest'|'hover'|'pressed'|'processing';
export const actionComponentDefaults=Object.freeze({buttonVariant:'primary',linkVariant:'inline',fullWidth:false} as const);
type ElevationToken=`--ds-action-elevation-${ElevationState}-${1|2|3}-${'y'|'blur'|'alpha'}`|`--ds-action-elevation-${ElevationState}-inset`|`--ds-action-${ElevationState}-effect`;

/** Complete, deterministic builder variables. No React or catalogue dependencies. */
export function actionVariables(raw: unknown, roles?: Readonly<Record<ColourRole,HexColour>>) {
  const p = validateActions(raw);
  const compact = p.density === 'compact';
  const unavailable = (variant:'primary'|'secondary'|'quiet', role:'color'|'background') => {
    if (p.unavailable !== 'preserve') return `var(--ds-action-unavailable-${role})`;
    if (variant === 'quiet') return role === 'color' ? 'var(--ds-colour-text-link,LinkText)' : 'transparent';
    const fallback = (variant === 'primary') === (role === 'color') ? 'Canvas' : 'CanvasText';
    return `var(--ds-colour-action-${variant}-${role === 'color' ? 'foreground' : 'background'},${fallback})`;
  };
  const variables = {
    '--ds-action-radius': p.radius,
    '--ds-action-border-width': p.borderWidth,
    '--ds-action-height-small': compact ? '2rem' : '2.25rem',
    '--ds-action-height-medium': compact ? '2.5rem' : '2.75rem',
    '--ds-action-height-large': compact ? '3rem' : '3.25rem',
    '--ds-action-padding-small': compact ? '0.625rem' : '0.875rem',
    '--ds-action-padding-medium': compact ? '0.875rem' : '1.125rem',
    '--ds-action-padding-large': compact ? '1.125rem' : '1.5rem',
    '--ds-action-gap': '0.5em',
    '--ds-action-hover-decoration': p.hover === 'standard' || p.hover === 'underline' ? 'underline' : 'none',
    '--ds-action-hover-underline-width':'auto',
    '--ds-action-hover-secondary-background':'var(--ds-colour-action-secondary-background,Canvas)',
    '--ds-action-hover-secondary-color':'var(--ds-colour-action-secondary-foreground,CanvasText)',
    '--ds-action-hover-quiet-background':'transparent',
    '--ds-action-hover-quiet-shadow-surface':'initial',
    '--ds-action-pressed-quiet-shadow-surface':p.pressed==='none'?'initial':'var(--ds-action-pressed-background)',
    '--ds-action-unavailable-quiet-shadow-surface':p.unavailable==='preserve'?'initial':'var(--ds-action-unavailable-background)',
    '--ds-action-hover-quiet-color':'var(--ds-colour-text-link,LinkText)',
    '--ds-action-hover-primary-background': p.hover === 'standard'
      ? 'var(--ds-colour-action-primary-hover,var(--ds-colour-action-primary-background,CanvasText))'
      : 'var(--ds-colour-action-primary-background,CanvasText)',
    '--ds-action-hover-shadow': p.hover === 'outline' ? 'inset 0 0 0 1px currentColor'
      : p.hover === 'lift' ? '0 3px 0 currentColor' : 'none',
    '--ds-action-hover-offset': p.hover === 'lift' ? '-0.125rem' : '0rem',
    '--ds-action-unavailable-color': 'var(--ds-colour-text-secondary,GrayText)',
    '--ds-action-unavailable-background': p.unavailable === 'outline' ? 'var(--ds-colour-surface-raised,Canvas)' : 'var(--ds-colour-surface-section,Canvas)',
    '--ds-action-unavailable-primary-color': unavailable('primary','color'),
    '--ds-action-unavailable-primary-background': unavailable('primary','background'),
    '--ds-action-unavailable-secondary-color': unavailable('secondary','color'),
    '--ds-action-unavailable-secondary-background': unavailable('secondary','background'),
    '--ds-action-unavailable-quiet-color': unavailable('quiet','color'),
    '--ds-action-unavailable-quiet-background': unavailable('quiet','background'),
    '--ds-action-unavailable-border-style': p.unavailable === 'outline' ? 'dotted' : 'dashed',
    '--ds-action-unavailable-border-width':p.borderWidth,
    '--ds-action-pressed-decoration':'var(--ds-action-hover-decoration)',
    '--ds-action-pressed-underline-width':'var(--ds-action-hover-underline-width)',
    '--ds-action-pressed-background': p.pressed === 'none' ? 'var(--ds-action-hover-primary-background)' : 'var(--ds-colour-action-primary-active,var(--ds-colour-action-primary-background,CanvasText))',
    '--ds-action-pressed-secondary-background': p.pressed === 'none' ? 'var(--ds-colour-action-secondary-background,Canvas)' : 'var(--ds-action-pressed-background)',
    '--ds-action-pressed-secondary-color': p.pressed === 'none' ? 'var(--ds-colour-action-secondary-foreground,CanvasText)' : 'var(--ds-colour-action-primary-foreground,Canvas)',
    '--ds-action-pressed-quiet-background': p.pressed === 'none' ? 'transparent' : 'var(--ds-action-pressed-background)',
    '--ds-action-pressed-quiet-color': p.pressed === 'none' ? 'var(--ds-colour-text-link,LinkText)' : 'var(--ds-colour-action-primary-foreground,Canvas)',
    '--ds-action-pressed-shadow': p.pressed === 'none' ? 'var(--ds-action-hover-shadow)' : p.pressed === 'colour' ? 'none' : 'inset 0 0 0 2px currentColor',
    '--ds-action-pressed-offset': p.pressed === 'none' ? 'var(--ds-action-hover-offset)' : p.pressed === 'depress' ? '0.125rem' : '0rem',
    '--ds-action-processing-width': p.processing === 'spinner' ? '1em' : p.processing === 'dots' ? '0.25em' : '1.25em',
    '--ds-action-processing-height': p.processing === 'spinner' ? '1em' : '0.25em',
    '--ds-action-processing-margin': p.processing === 'dots' ? '0.45em' : '0em',
    '--ds-action-processing-border': p.processing === 'spinner' ? '2px solid currentColor' : '0px solid transparent',
    '--ds-action-processing-radius': p.processing === 'bar' ? '0.125em' : '50%',
    '--ds-action-processing-background': p.processing === 'spinner' ? 'transparent' : 'currentColor',
    '--ds-action-processing-shadow': p.processing === 'dots' ? '-0.4em 0 0 currentColor,0.4em 0 0 currentColor' : 'none',
    '--ds-action-processing-animation': p.processing === 'spinner' ? 'ds-action-spin .8s linear infinite' : 'ds-action-pulse 1.6s ease-in-out infinite',
    '--ds-action-processing-scale':'1',
    '--ds-action-processing-outline':'none',
    '--ds-action-rest-shadow':'none',
  };
  const shadow=(e:ActionInteraction)=>[e.outline?`inset 0 0 0 ${e.outline}px currentColor`:'',e.shadow?`0 ${e.shadow}px 0 currentColor`:''].filter(Boolean).join(',')||'none';
  if(p.hoverEffects){
    const e=p.hoverEffects;
    variables['--ds-action-hover-decoration']=e.underline?'underline':'none';
    variables['--ds-action-hover-underline-width']=`${e.underline}px`;
    variables['--ds-action-hover-shadow']=shadow(e);
    variables['--ds-action-hover-offset']=`${e.movement}px`;
    variables['--ds-action-hover-primary-background']=e.colour?'var(--ds-colour-action-primary-hover,var(--ds-colour-action-primary-background,CanvasText))':'var(--ds-colour-action-primary-background,CanvasText)';
    if(e.colour){
      variables['--ds-action-hover-secondary-background']='var(--ds-action-hover-primary-background)';
      variables['--ds-action-hover-quiet-background']='var(--ds-action-hover-primary-background)';
      variables['--ds-action-hover-quiet-shadow-surface']='var(--ds-action-hover-primary-background)';
      variables['--ds-action-hover-secondary-color']='var(--ds-colour-action-primary-foreground,Canvas)';
      variables['--ds-action-hover-quiet-color']='var(--ds-colour-action-primary-foreground,Canvas)';
    }
  }
  if(p.pressedEffects){
    const e=p.pressedEffects;
    variables['--ds-action-pressed-decoration']=e.underline?'underline':'none';
    variables['--ds-action-pressed-underline-width']=`${e.underline}px`;
    variables['--ds-action-pressed-shadow']=shadow(e);
    variables['--ds-action-pressed-offset']=`${e.movement}px`;
    variables['--ds-action-pressed-background']=e.colour?'var(--ds-colour-action-primary-active,var(--ds-colour-action-primary-background,CanvasText))':'var(--ds-colour-action-primary-background,CanvasText)';
    variables['--ds-action-pressed-secondary-background']=e.colour?'var(--ds-action-pressed-background)':'var(--ds-colour-action-secondary-background,Canvas)';
    variables['--ds-action-pressed-secondary-color']=e.colour?'var(--ds-colour-action-primary-foreground,Canvas)':'var(--ds-colour-action-secondary-foreground,CanvasText)';
    variables['--ds-action-pressed-quiet-background']=e.colour?'var(--ds-action-pressed-background)':'transparent';
    variables['--ds-action-pressed-quiet-shadow-surface']=e.colour?'var(--ds-action-pressed-background)':'initial';
    variables['--ds-action-pressed-quiet-color']=e.colour?'var(--ds-colour-action-primary-foreground,Canvas)':'var(--ds-colour-text-link,LinkText)';
  }
  if(p.unavailableDetails){
    variables['--ds-action-unavailable-border-style']=p.unavailableDetails.border;
    variables['--ds-action-unavailable-border-width']=`${p.unavailableDetails.width}px`;
  }
  if(p.processingDetails){
    const d=p.processingDetails;
    variables['--ds-action-processing-scale']=`${d.size}`;
    variables['--ds-action-processing-animation']=d.animated?`${p.processing==='spinner'?'ds-action-spin':'ds-action-pulse'} ${d.duration}s ${p.processing==='spinner'?'linear':'ease-in-out'} infinite`:'none';
    variables['--ds-action-processing-outline']=d.outline?`inset 0 0 0 ${d.outline}px currentColor`:'none';
  }
  const extended=['double-ring','orbit','bounce','equalizer'].includes(p.processing);
  const kind=p.processing==='bounce'?'ds-action-bounce':p.processing==='equalizer'?'ds-action-equalizer':'ds-action-spin';
  if(extended){
    variables['--ds-action-processing-width']='1em';
    variables['--ds-action-processing-height']='1em';
    variables['--ds-action-processing-margin']='0em';
    variables['--ds-action-processing-border']='0px solid transparent';
    variables['--ds-action-processing-background']='transparent';
    variables['--ds-action-processing-shadow']='none';
    variables['--ds-action-processing-animation']='none';
  }
  const elevations={} as Record<ElevationToken,string>;
  for(const state of ['rest','hover','pressed','processing'] as const){
    const preset=(state==='processing'?p.shadows?.rest:p.shadows?.[state])??p.shadows?.rest??'none';
    Object.assign(elevations,shadowGeometryVariables(preset,`--ds-action-elevation-${state}`));
    const effect=state==='processing'?variables['--ds-action-processing-outline']:state==='rest'?variables['--ds-action-rest-shadow']:state==='hover'?variables['--ds-action-hover-shadow']:variables['--ds-action-pressed-shadow'];
    elevations[`--ds-action-${state}-effect`]=effect==='none'?'0 0 0 transparent':effect;
  }
  // Geometry can inherit; variant-specific edge colours must resolve on each button.
  const hover=resolveActionInteraction(p,'hover'),pressed=resolveActionInteraction(p,'pressed');
  const colourVariables={...actionColourVariables(p.colours)};
  if(p.pressed==='none'&&!p.pressedEffects)for(const variant of ['primary','secondary','quiet']as const)colourVariables[`--ds-action-colour-pressed-${variant}-inset`]=colourVariables[`--ds-action-colour-hover-${variant}-inset`];
  return Object.freeze({...variables,
    '--ds-action-rest-inset-width':`${p.restInset??0}px`,
    '--ds-action-hover-inset-width':`${hover.outline}px`,
    '--ds-action-hover-hard-shadow-depth':`${hover.shadow}px`,
    '--ds-action-pressed-inset-width':`${pressed.outline}px`,
    '--ds-action-pressed-hard-shadow-depth':`${pressed.shadow}px`,
    '--ds-action-processing-inset-width':`${p.processingDetails?.outline??0}px`,
    '--ds-action-indicator-spinner-display':p.processing==='spinner'||p.processing==='dots'||p.processing==='bar'?'inline-block':'none',
    '--ds-action-indicator-double-ring-display':p.processing==='double-ring'?'block':'none',
    '--ds-action-indicator-orbit-display':p.processing==='orbit'?'block':'none',
    '--ds-action-indicator-bounce-display':p.processing==='bounce'?'flex':'none',
    '--ds-action-indicator-equalizer-display':p.processing==='equalizer'?'flex':'none',
    '--ds-action-indicator-animation':p.processingDetails?.animated===false?'none':`${kind} ${p.processingDetails?.duration??1.2}s ${p.processing==='bounce'||p.processing==='equalizer'?'ease-in-out':'linear'} infinite`,
    ...colourVariables,...elevations,...actionPaintVariables(p.colours,{...variables,...colourVariables},roles)});
}
export type ActionTokenName = keyof ReturnType<typeof actionVariables>;
/** Declaration body for a product compiler to place inside its owned CSS selector. */
export function compileActions(raw: unknown, roles?: Readonly<Record<ColourRole,HexColour>>): string {
  return Object.entries(actionVariables(raw,roles)).map(([name, value]) => `${name}:${value};`).join('');
}
