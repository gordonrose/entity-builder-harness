import {validationIssue,type ValidationIssue} from '@kanbien/core/validation';
import {LayoutInputError,spacingRoles,spaceMultipliers,type SpaceValue} from '../../foundations';
import {headingVariants} from '../../design/01.tokens/typography-roles';
import {presentationRecord} from '../../foundations/presentation-input';
import {validateSurfaceStyleOverrides} from '../../foundations/surface-appearance';
import {menuAppearanceKeys,type MenuHeaderPolicy,type MenuPolicy} from './policy';

export class MenuPolicyError extends LayoutInputError{
 readonly issues:readonly ValidationIssue[];
 constructor(issues:readonly ValidationIssue[]){super('surfaces.policy');this.issues=Object.freeze([...issues]);}
}
/** One pure owner used by browser rendering and server settings admission. */
export function validateMenuPolicy(raw:unknown):MenuPolicy{
 const reject=(path:readonly string[],reason:string,message:string):never=>{throw new MenuPolicyError([validationIssue({path,code:'design.menu.'+reason,messageKey:'design.menu.'+reason,defaultMessage:message})]);};
 const record=(raw:unknown,required:readonly string[],optional:readonly string[],path:readonly string[])=>{
  if(!raw||typeof raw!=='object'||![Object.prototype,null].includes(Object.getPrototypeOf(raw)))return reject(path,'object','Expected menu settings as an object.');
  const value=raw as Record<string,unknown>;
  if(Object.keys(value).some(key=>!required.includes(key)&&!optional.includes(key)))return reject(path,'unknown-field','Only declared menu settings may be changed.');
  for(const key of required)if(!Object.hasOwn(value,key))return reject([...path,key],'required','This menu setting is required.');
  return value;
 };
 const flag=(value:unknown,path:readonly string[])=>{if(typeof value!=='boolean')return reject(path,'boolean','Choose on or off.');return value;};
 const space=(value:unknown,path:readonly string[]):SpaceValue=>{
  if(typeof value==='string'&&(spacingRoles as readonly string[]).includes(value)||typeof value==='number'&&Number.isInteger(value)&&value>=0&&value<spaceMultipliers.length)return value as SpaceValue;
  return reject(path,'spacing','Choose a shared spacing role or scale step.');
 };
 const header=(value:Record<string,unknown>,path:readonly string[]):MenuHeaderPolicy=>{
  if(!(headingVariants as readonly unknown[]).includes(value.typography))return reject([...path,'typography'],'typography','Choose an approved heading typography role.');
  return {visible:flag(value.visible,[...path,'visible']),sticky:flag(value.sticky,[...path,'sticky']),typography:value.typography as MenuHeaderPolicy['typography']};
 };
 const value=record(raw,['padding','gap'],['border','header','sections','appearance'],[]);
 const appearance=Object.hasOwn(value,'appearance')?validateSurfaceStyleOverrides(presentationRecord(value.appearance,[],menuAppearanceKeys,['appearance']),['appearance']):undefined;
 const menuHeader=Object.hasOwn(value,'header')?Object.freeze(header(record(value.header,['visible','sticky','typography'],[],['header']),['header'])):undefined;
 const section=Object.hasOwn(value,'sections')?record(value.sections,['visible','sticky','typography','collapsible'],[],['sections']):undefined;
 return Object.freeze({padding:space(value.padding,['padding']),gap:space(value.gap,['gap']),...(Object.hasOwn(value,'border')?{border:flag(value.border,['border'])}:{}),...(menuHeader?{header:menuHeader}:{}),...(section?{sections:Object.freeze({...header(section,['sections']),collapsible:flag(section.collapsible,['sections','collapsible'])})}:{}),...(appearance?{appearance}:{})});
}
