import {shadowPresets} from './shadows.js';

/** One CSS expression for surfaces and action-state elevations. Keep tint local. */
export function shadowExpression(prefix:string):string{
 return [1,2,3].map(i=>`var(${prefix}-inset,) calc(var(${prefix}-${i}-y,0px) * var(--ds-shadow-direction,.5)) var(${prefix}-${i}-y,0px) calc(var(${prefix}-${i}-blur,0px) * var(--ds-shadow-softness,1)) 0px color-mix(in srgb,var(--ds-shadow-tint) calc(var(${prefix}-${i}-alpha,0%) * var(--ds-shadow-strength,1)),transparent)`).join(',');
}
export function shadowStyles():string{
 const targets=['.ds-action',...shadowPresets.map(p=>'.ds-shadow--'+p)].join(',');
 const lighting=[
  '--ds-shadow-material:color-mix(in oklab,var(--ds-shadow-object-surface,var(--ds-shadow-receiver,Canvas)) var(--ds-shadow-object-weight,50%),var(--ds-shadow-receiver,Canvas));',
  '--ds-shadow-source:color-mix(in oklab,var(--ds-shadow-role-colour,Canvas) var(--ds-shadow-role-weight,100%),var(--ds-shadow-material));',
  '--ds-shadow-tint:color-mix(in oklab,var(--ds-shadow-source) var(--ds-shadow-colour-weight,38%),black);',
  ...shadowPresets.map(p=>'--ds-shadow-'+p+':'+(p==='none'?'0 0 0 transparent':shadowExpression('--ds-shadow-geometry-'+p))+';'),
 ].join('\n');
 const actions=(['rest','hover','pressed','processing'] as const).map(state=>`--ds-action-${state==='processing'?'processing-outline':state+'-shadow'}:var(--ds-action-${state}-effect,0 0 0 transparent),${shadowExpression('--ds-action-elevation-'+state)};`).join('\n');
 return '/* Generated from @kanbien/design-system-contracts/design/shadow-styles#shadowStyles; do not edit. */\n'+targets+'{\n'+lighting+'\n}\n.ds-action{\n'+actions+'\n}\n'+shadowPresets.map(p=>'.ds-shadow--'+p+'{box-shadow:'+(p==='none'?'none':'var(--ds-shadow-'+p+',none)')+';}').join('\n')+'\n';
}
