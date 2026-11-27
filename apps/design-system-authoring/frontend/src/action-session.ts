import {validateActions,type ActionPolicy} from '@kanbien/design-system';
import type {SessionStorage} from './colour-session';

export const actionSessionKey=(product:string,design:string,preset:string)=>
  `kanbien.preview.actions.v1:${encodeURIComponent(product)}:${encodeURIComponent(design)}:${encodeURIComponent(preset)}`;

/** Saved appearance only; sample IDs, variants and sizes are not design settings. */
export function loadSessionActions(storage:SessionStorage|null,key:string):{value:ActionPolicy|null;notice:string}{
  if(!storage)return {value:null,notice:'Session storage is unavailable. Action styles can be previewed but cannot be saved.'};
  try{
    const text=storage.getItem(key);
    if(text===null)return {value:null,notice:''};
    if(text.length>16384)throw new Error();
    return {value:validateActions(JSON.parse(text)),notice:''};
  }catch{return {value:null,notice:'Saved action settings could not be read or validated. Using the design baseline.'};}
}
export function saveSessionActions(storage:SessionStorage|null,key:string,raw:unknown):ActionPolicy{
  const policy=validateActions(raw);
  if(!storage)throw new Error('Action settings could not be saved. Session storage is unavailable.');
  try{storage.setItem(key,JSON.stringify(policy));}
  catch{throw new Error('Action settings could not be saved. The previous saved version is unchanged.');}
  return policy;
}
