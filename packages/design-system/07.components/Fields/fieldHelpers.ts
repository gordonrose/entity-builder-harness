import {LayoutInputError} from '../../contracts.js';
import {fieldOptionLimit} from '../../contracts.js';
import type {ControlSizeSelection} from '@kanbien/design-system-contracts/foundations';
export interface FieldText {label:string;helperText?:string|undefined;error?:string|undefined;controlSize?:ControlSizeSelection|undefined}
export type Managed='aria-invalid'|'aria-label'|'aria-labelledby';
export function attributes(raw:object,id:string,label:string,helperText:string|undefined,error:string|undefined,described:string|undefined,className:string|undefined){
 if(typeof label!=='string'||!label.trim()||typeof id!=='string'||!id||/\s/.test(id)||
  [helperText,error].some(v=>v!==undefined&&(typeof v!=='string'||!v.trim()))||
  ['aria-invalid','aria-label','aria-labelledby'].some(k=>Object.hasOwn(raw,k)))throw new LayoutInputError('fields.props');
 return {id,className:['ds-field__control',className].filter(Boolean).join(' '),'aria-invalid':error?true:undefined,
  'aria-describedby':[described,helperText?id+'-help':null,error?id+'-error':null].filter(Boolean).join(' ')||undefined};
}
export interface FieldOption {readonly value:string;readonly label:string;readonly disabled?:boolean;readonly description?:string;readonly group?:string;readonly icon?:'lock'|'team'|'globe'|'spark'|'folder'}
export function options(raw:readonly FieldOption[],allowEmpty:boolean){
 if(!Array.isArray(raw)||raw.length<1||raw.length>fieldOptionLimit)throw new LayoutInputError('fields.props');
 const values=new Set<string>();
 for(const option of raw){
  if(!option||typeof option!=='object'||![Object.prototype,null].includes(Object.getPrototypeOf(option))||
   Object.keys(option).some(k=>!['label','value','disabled','description','group','icon'].includes(k))||typeof option.value!=='string'||option.value.length>200||(!allowEmpty&&!option.value.trim())||
   typeof option.label!=='string'||!option.label.trim()||option.label.length>300||values.has(option.value)||
   (Object.hasOwn(option,'disabled')&&typeof option.disabled!=='boolean')||
   ['description','group'].some(key=>Object.hasOwn(option,key)&&(typeof option[key as 'description'|'group']!=='string'||!option[key as 'description'|'group']!.trim()||option[key as 'description'|'group']!.length>300))||
   (Object.hasOwn(option,'icon')&&!['lock','team','globe','spark','folder'].includes(option.icon!)))throw new LayoutInputError('fields.props');
  values.add(option.value);
 }
 return raw;
}
export function selection(value:unknown,defaultValue:unknown,choices:readonly FieldOption[],allowUnselected=true){
 if(value!==undefined&&defaultValue!==undefined||[value,defaultValue].some(v=>v!==undefined&&(typeof v!=='string'||(!allowUnselected||v!=='')&&!choices.some(o=>o.value===v))))throw new LayoutInputError('fields.props');
}
