import {layoutBreakpoints,layoutPropNames,layoutCSSProperty} from './layout-primitives';
import {spacingRoleStyles,spacingScaleVariables} from './spacing';
import {fieldLayoutStyles} from './field-layout';

/** Fixed layout requirements, not author-editable settings or a second scale. */
export const layoutStyleRequirements=Object.freeze({
 scopeReset:'initial',cascadeFallback:'revert-layer',boxSizing:'border-box',
 minimumInlineSize:0,flexDisplay:'flex',containerWidth:'100%',containerMargin:'auto',
 // The shared 24-track rule reserves at least half the available width for tracks.
 gapCapacity:48,availableInlineSize:'100cqi',
});

/** Pure contract compilation; the existing build CLI owns output writes. */
export function layoutPrimitiveStyles():string{
 const points=Object.keys(layoutBreakpoints) as (keyof typeof layoutBreakpoints)[];
 const kebab=(s:string)=>s.replace(/[A-Z]/g,c=>'-'+c.toLowerCase());
 const fallback=(name:string,limit:number):string=>{
  let result:string=layoutStyleRequirements.cascadeFallback;
  for(const point of points.slice(0,limit+1))result='var(--ds-l-'+name+'-'+point+','+result+')';
  return result;
 };
 const block=(i:number)=>layoutPropNames.map(k=>'.ds-layout-props[data-ds-layout~="'+k+'"]{'+layoutCSSProperty(k)+':'+fallback(kebab(k),i)+';}').join('\n')+'\n'+
  ['gap','columnGap'].map(k=>'.ds-grid.ds-layout-props[data-ds-layout~="'+k+'"]{column-gap:min('+fallback(kebab(k),i)+',calc('+layoutStyleRequirements.availableInlineSize+' / '+layoutStyleRequirements.gapCapacity+'));}').join('\n')+'\n';
 return '/* Generated from @kanbien/design-system-contracts/design/layout-styles#layoutPrimitiveStyles; do not edit. */\n'+
  '.ds-layout-scope{'+Object.entries(spacingScaleVariables()).map(([key,value])=>key+':'+value+';').join('')+'}\n'+
  spacingRoleStyles()+
  '.ds-box,.ds-flex,.ds-container,.ds-section{box-sizing:'+layoutStyleRequirements.boxSizing+';min-inline-size:'+layoutStyleRequirements.minimumInlineSize+';}\n'+
  '.ds-flex{display:'+layoutStyleRequirements.flexDisplay+';}.ds-container{inline-size:'+layoutStyleRequirements.containerWidth+';margin-inline:'+layoutStyleRequirements.containerMargin+';}\n'+
  // An explicit child scope resets every slot; ancestor overrides cannot leak in.
  '.ds-layout-props{'+layoutPropNames.flatMap(k=>points.map(p=>'--ds-l-'+kebab(k)+'-'+p+':'+layoutStyleRequirements.scopeReset+';')).join('')+'}\n'+
  block(0)+points.slice(1).map((p,i)=>'@media(min-width:'+layoutBreakpoints[p]+'rem){'+block(i+1)+'}\n').join('')+fieldLayoutStyles();
}
