import {validateFields,type FieldPolicy} from '@kanbien/design-system';
import type {SessionStorage} from './colour-session';
export const fieldSessionKey=(product:string,design:string,preset:string)=>
 'kanbien.preview.fields.v1:'+encodeURIComponent(product)+':'+encodeURIComponent(design)+':'+encodeURIComponent(preset);
export function loadSessionFields(storage:SessionStorage|null,key:string):{value:FieldPolicy|null;notice:string}{
 if(!storage)return {value:null,notice:'Session storage is unavailable. Fields can be previewed but cannot be saved.'};
 try{
  const text=storage.getItem(key);
  if(text===null)return {value:null,notice:''};
  if(text.length>8192)throw new Error();
  return {value:validateFields(JSON.parse(text)),notice:''};
 }catch{return {value:null,notice:'Saved field settings could not be read or validated. Using the design baseline.'};}
}
export function saveSessionFields(storage:SessionStorage|null,key:string,raw:unknown):FieldPolicy{
 const policy=validateFields(raw);
 if(!storage)throw new Error('Field settings could not be saved. Session storage is unavailable.');
 try{storage.setItem(key,JSON.stringify(policy));}catch{throw new Error('Field settings could not be saved. The previous saved version is unchanged.');}
 return policy;
}
