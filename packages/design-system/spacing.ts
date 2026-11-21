import {layoutBreakpoints,type Responsive,type LayoutBreakpoint} from './layout-breakpoints.js';
import {LayoutInputError} from './validation.js';
export type SpaceStep=0|1|2|3|4|5|6|7|8|9;
export const spaceMultipliers=Object.freeze([0,1,2,3,4,6,8,12,16,24] as const);
/** One scale owner for runtime scopes, generated CSS and standalone fallbacks. */
export const defaultSpaceUnit=.25;
export const defaultSpaceScaling=1;
export function spacingScaleVariables(unit=defaultSpaceUnit,scaling=defaultSpaceScaling):Readonly<Record<string,string>>{
 return Object.freeze(Object.fromEntries(spaceMultipliers.map((n,i)=>['--ds-space-'+i,Number((n*unit*scaling).toFixed(6))+'rem'])));
}
export const spacingRoleDefinitions=Object.freeze({
 surfaceInset:Object.freeze({label:'Surface inset',step:5,description:'Inside a surface, between its edge and content.'}),
 contentGap:Object.freeze({label:'Content gap',step:4,description:'Between related items in a content stack.'}),
 sectionGap:Object.freeze({label:'Section gap',step:7,description:'Between distinct sections or specimen groups.'}),
 captionGap:Object.freeze({label:'Caption gap',step:2,description:'Between an object and its caption or identifying toolbar.'}),
 controlGap:Object.freeze({label:'Control gap',step:3,description:'Between related controls or actions.'}),
} as const);
export type SpacingRole=keyof typeof spacingRoleDefinitions;
export type SpaceValue=SpaceStep|SpacingRole;
export type SpacingRoles=Readonly<Partial<Record<SpacingRole,Responsive<SpaceStep>>>>;
export const spacingRoles=Object.freeze(Object.keys(spacingRoleDefinitions) as SpacingRole[]);
const fail=():never=>{throw new LayoutInputError('layout.primitives');};
const plain=(v:unknown):Record<string,unknown>=>{
 if(!v||typeof v!=='object'||Array.isArray(v)||![Object.prototype,null].includes(Object.getPrototypeOf(v)))return fail();
 return v as Record<string,unknown>;
};
const step=(v:unknown):SpaceStep=>{
 if(typeof v!=='number'||!Number.isInteger(v)||v<0||v>9)return fail();return v as SpaceStep;
};
export function validateSpacingRoles(raw:unknown):SpacingRoles{
 const p=plain(raw),result:Partial<Record<SpacingRole,Responsive<SpaceStep>>>={};
 if(Object.keys(p).some(key=>!spacingRoles.includes(key as SpacingRole)))return fail();
 for(const key of spacingRoles)if(Object.hasOwn(p,key)){
  const v=p[key];
  if(typeof v==='number')result[key]=step(v);
  else{
   const values=plain(v);
   if(!Object.hasOwn(values,'initial')||Object.keys(values).some(key=>!Object.hasOwn(layoutBreakpoints,key)))return fail();
   result[key]=Object.freeze(Object.fromEntries(Object.entries(values).map(([key,value])=>[key,step(value)]))) as Responsive<SpaceStep>;
  }
 }
 return Object.freeze(result);
}
const kebab=(s:string)=>s.replace(/[A-Z]/g,c=>'-'+c.toLowerCase());
export const spacingRoleVariable=(role:SpacingRole)=>{
 if(!spacingRoles.includes(role))return fail();return '--ds-spacing-'+kebab(role);
};
export function spacingValueCSS(value:SpaceValue):string{
 if(typeof value==='number'){const n=step(value);return 'var(--ds-space-'+n+','+spacingScaleVariables()['--ds-space-'+n]+')';}
 if(!spacingRoles.includes(value))return fail();
 const fallback=spacingRoleDefinitions[value].step;
 return 'var('+spacingRoleVariable(value)+','+spacingValueCSS(fallback)+')';
}
/** Every scope supplies every breakpoint slot, so omitted overrides cannot leak from an ancestor. */
export function spacingRoleVariables(raw:SpacingRoles={}):Readonly<Record<string,string>>{
 const roles=validateSpacingRoles(raw),variables:Record<string,string>={};
 for(const role of spacingRoles){
  const value=roles[role]??spacingRoleDefinitions[role].step,values=typeof value==='number'?{initial:value}:value;
  let current=values.initial;
  for(const point of Object.keys(layoutBreakpoints) as LayoutBreakpoint[]){
   if(Object.hasOwn(values,point))current=values[point as keyof typeof values]!;
   variables[spacingRoleVariable(role)+'-'+point]=spacingValueCSS(current);
  }
 }
 return Object.freeze(variables);
}
/** Generated in the existing layout stylesheet, never injected by an app. */
export function spacingRoleStyles():string{
 return (Object.keys(layoutBreakpoints) as LayoutBreakpoint[]).map(point=>{
  const body='.ds-layout-scope,.ds-design{'+spacingRoles.map(role=>spacingRoleVariable(role)+':var('+spacingRoleVariable(role)+'-'+point+','+spacingValueCSS(spacingRoleDefinitions[role].step)+');').join('')+'}\n';
  return point==='initial'?body:'@media(min-width:'+layoutBreakpoints[point]+'rem){'+body+'}\n';
 }).join('');
}
