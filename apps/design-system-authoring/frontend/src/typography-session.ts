import {typographyCalibrations,type TypographyCalibrationId} from '@kanbien/design-catalogue';
import type {SessionStorage} from './colour-session';
import {notifySavedDesign} from './saved-design-events';
import {eligibleRoleFonts,eligibilityRole,savedFontRoles,type SavedFontRole,type Experiments} from './typography/font-choices';

type FontChoice=Readonly<{id:string;weight:number;style:'normal'|'italic'}>;
export interface SessionTypography {
 readonly schema:'kanbien.preview-typography/v1';readonly productId:string;readonly designId:string;
 readonly direction:string;readonly pairing:TypographyCalibrationId;readonly conditioned:boolean;
 readonly fonts:Readonly<Partial<Record<SavedFontRole,FontChoice>>>;
}
export const typographySessionKey=(productId:string,designId:string,scope='product')=>'kanbien.preview.typography.v1:'+encodeURIComponent(productId)+':'+encodeURIComponent(designId)+(scope==='product'?'':':preset:'+encodeURIComponent(scope));
function invalid():never {throw new Error('Invalid saved typography settings');}
function record(value:unknown,keys:readonly string[],required=true):Record<string,unknown>{
 if(!value||typeof value!=='object'||Array.isArray(value)||![Object.prototype,null].includes(Object.getPrototypeOf(value)))return invalid();
 const result=value as Record<string,unknown>;
 if(Object.keys(result).some(key=>!keys.includes(key))||(required&&keys.some(key=>!Object.hasOwn(result,key))))return invalid();
 return result;
}
export function resolveTypographyFonts(value:SessionTypography):Experiments {
 const direction=typographyCalibrations.find(d=>d.id===value.direction),pairing=direction?.pairings.find(p=>p.id===value.pairing);
 if(!pairing)return invalid();
 const result:Experiments={};
 for(const role of savedFontRoles){
  const choice=value.fonts[role];if(!choice)continue;
  const match=eligibleRoleFonts(value.direction,eligibilityRole(role),pairing.roles[eligibilityRole(role)].font,value.conditioned)
   .find(font=>font.id===choice.id&&font.weight===choice.weight&&font.style===choice.style);
  if(!match)return invalid();
  if(role==='heading-1')for(const level of [1,2,3,4,5,6] as const)result[`heading-${level}`]=match;
  else result[role]=match;
 }
 return result;
}
export function validateSessionTypography(raw:unknown,productId:string,designId:string):SessionTypography {
 const p=record(raw,['schema','productId','designId','direction','pairing','conditioned','fonts']);
 if(p.schema!=='kanbien.preview-typography/v1'||p.productId!==productId||p.designId!==designId||typeof p.conditioned!=='boolean')return invalid();
 const direction=typographyCalibrations.find(d=>d.id===p.direction),pairing=direction?.pairings.find(v=>v.id===p.pairing);
 if(!direction||!pairing)return invalid();
 const input=record(p.fonts,savedFontRoles,false),fonts:Partial<Record<SavedFontRole,FontChoice>>={};
 for(const role of savedFontRoles){
  if(!Object.hasOwn(input,role))continue;
  const f=record(input[role],['id','weight','style']);
  if(typeof f.id!=='string'||f.id.length>100||typeof f.weight!=='number'||!Number.isFinite(f.weight)||(f.style!=='normal'&&f.style!=='italic'))return invalid();
  fonts[role]=Object.freeze({id:f.id,weight:f.weight,style:f.style});
 }
 const result:SessionTypography={schema:'kanbien.preview-typography/v1',productId,designId,direction:direction.id,pairing:pairing.id,conditioned:p.conditioned,fonts:Object.freeze(fonts)};
 resolveTypographyFonts(result);return Object.freeze(result);
}
export function typographyDraft(productId:string,designId:string,direction:string,pairing:TypographyCalibrationId,conditioned:boolean,experiments:Experiments):SessionTypography {
 const fonts=Object.fromEntries(savedFontRoles.flatMap(role=>{const f=experiments[role];return f?[[role,{id:f.id,weight:f.weight,style:f.style}]]:[];}));
 return validateSessionTypography({schema:'kanbien.preview-typography/v1',productId,designId,direction,pairing,conditioned,fonts},productId,designId);
}
export function loadSessionTypography(storage:SessionStorage|null,productId:string,designId:string,scope='product'):{value:SessionTypography|null;notice:string}{
 if(!storage)return {value:null,notice:'Session storage is unavailable. Typography can be previewed but cannot be saved.'};
 try{
  const text=storage.getItem(typographySessionKey(productId,designId,scope));if(text===null)return {value:null,notice:''};
  if(text.length>8192)return invalid();
  return {value:validateSessionTypography(JSON.parse(text),productId,designId),notice:''};
 }catch{return {value:null,notice:'Saved typography could not be read or is no longer eligible. Using catalogue defaults; save again to replace it.'};}
}
export function saveSessionTypography(storage:SessionStorage|null,raw:unknown,productId:string,designId:string,scope='product'):SessionTypography {
 const value=validateSessionTypography(raw,productId,designId);
 if(!storage)throw new Error('Session storage is unavailable. Nothing was saved.');
 try{storage.setItem(typographySessionKey(productId,designId,scope),JSON.stringify(value));}
 catch{throw new Error('Session storage could not save typography. The previous saved version has not been replaced.');}
 notifySavedDesign();return value;
}
