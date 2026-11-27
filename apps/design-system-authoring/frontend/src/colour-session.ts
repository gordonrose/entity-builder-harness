import {colourRecord,hexColour,resolveComposerPreview,defineRuntimeColourway,colourwayThemes,type HexColour,type ColourTheme,type ComposerTreatments,type RuntimeColourwayDefinition} from '@kanbien/design-system/colour';
import {notifySavedDesign} from './saved-design-events';

export interface SessionColours {
 readonly schema:'kanbien.preview-colours/v1';readonly productId:string;readonly designId:string;
 readonly primary:HexColour;readonly secondary:HexColour;readonly accent:HexColour;readonly theme:ColourTheme;
 readonly neutral?:HexColour;
 readonly treatments:Readonly<Record<ColourTheme,ComposerTreatments>>;
}
export interface SessionStorage {getItem(key:string):string|null;setItem(key:string,value:string):void}
const prefix='kanbien.preview.colours.v1:';
export const colourSessionKey=(productId:string,designId:string,scope='product')=>prefix+encodeURIComponent(productId)+':'+encodeURIComponent(designId)+(scope==='product'?'':':preset:'+encodeURIComponent(scope));
const selectionKey=(productId:string)=>prefix+'selected:'+encodeURIComponent(productId);
export function browserSession():SessionStorage|null {try{return window.sessionStorage;}catch{return null;}}

/** Browser storage is untrusted. Reject foreign identities, unknown fields and invalid roles. */
export function validateSessionColours(raw:unknown,productId:string,designId:string):SessionColours {
 const p=colourRecord(raw,['schema','productId','designId','primary','secondary','accent','theme','treatments',...(raw&&typeof raw==='object'&&Object.hasOwn(raw,'neutral')?['neutral']:[])]);
 if(p.schema!=='kanbien.preview-colours/v1'||p.productId!==productId||p.designId!==designId||!colourwayThemes.includes(p.theme as ColourTheme))throw new Error('Invalid saved colour settings');
 const primary=hexColour(p.primary),secondary=hexColour(p.secondary),accent=hexColour(p.accent);
 const neutral=Object.hasOwn(p,'neutral')?hexColour(p.neutral):undefined;
 const input=colourRecord(p.treatments,colourwayThemes);
 const treatments=Object.fromEntries(colourwayThemes.map(theme=>{
  const value=input[theme] as ComposerTreatments;resolveComposerPreview(primary,secondary,accent,theme,value,neutral);
  return [theme,Object.freeze(Object.fromEntries(Object.entries(value).map(([role,treatment])=>[role,typeof treatment==='object'?Object.freeze({...treatment}):treatment])))];
 })) as Record<ColourTheme,ComposerTreatments>;
 const result:SessionColours={schema:'kanbien.preview-colours/v1',productId,designId,primary,secondary,accent,...(neutral?{neutral}:{}),theme:p.theme as ColourTheme,treatments:Object.freeze(treatments)};
 sessionColourDefinition(result);return Object.freeze(result);
}
/** Use the same validated role/theme runtime as compiled product designs. No arbitrary CSS. */
export function sessionColourDefinition(value:SessionColours,primary=value.primary):RuntimeColourwayDefinition {
 const id='session--'+value.designId;
 const themes=Object.fromEntries(colourwayThemes.map(theme=>[theme,resolveComposerPreview(primary,value.secondary,value.accent,theme,value.treatments[theme],value.neutral).roles]));
 return defineRuntimeColourway({schema:'kanbien.runtime-colourway/v1',productId:value.productId,designId:value.designId,recipe:id,recipeVersion:1,engineVersion:'authored-colourway-v1',selection:{theme:value.theme},colourway:{schema:'kanbien.colourway/v1',id,direction:'session',themes}});
}
export function loadSessionColours(storage:SessionStorage|null,productId:string,designId:string,scope='product'):{value:SessionColours|null;notice:string} {
 if(!storage)return {value:null,notice:'Session storage is unavailable. Colours can be previewed but cannot be saved.'};
 try {
  const text=storage.getItem(colourSessionKey(productId,designId,scope));
  if(text===null)return {value:null,notice:''};
  if(text.length>8192)throw new Error();
  return {value:validateSessionColours(JSON.parse(text),productId,designId),notice:''};
 }catch{return {value:null,notice:'Saved colour settings could not be read or validated. Using preview defaults; save again to replace them.'};}
}
export function saveSessionColours(storage:SessionStorage|null,raw:unknown,productId:string,designId:string,scope='product'):SessionColours {
 const value=validateSessionColours(raw,productId,designId);
 if(!storage)throw new Error('Session storage is unavailable. Nothing was saved.');
 try{storage.setItem(colourSessionKey(productId,designId,scope),JSON.stringify(value));}
 catch{throw new Error('Session storage could not save these colours. The previous saved version has not been replaced.');}
 notifySavedDesign();return value;
}
export function selectedSessionDesign(storage:SessionStorage|null,productId:string,ids:readonly string[],fallback:string):string {
 try{const id=storage?.getItem(selectionKey(productId));return id&&ids.includes(id)?id:fallback;}catch{return fallback;}
}
export function selectSessionDesign(storage:SessionStorage|null,productId:string,id:string):boolean {
 try{if(!storage)return false;storage.setItem(selectionKey(productId),id);return true;}catch{return false;}
}
