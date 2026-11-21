import {readDesignBundle,writeDesignBundle,bundleLimits,type DesignBundle} from './archive.js';
import type {DesignSettings} from '../settings.js';
import {validateDesignSettings} from './validate.js';
const key='kanbien.design-workspace/v1';
export interface BundleWorkspace {readonly entries:readonly {readonly id:string;readonly bytes:Uint8Array;readonly revision?:number}[];readonly active:string|null}
function session(){let value=sessionStorage.getItem(key);if(!value){value=crypto.randomUUID();sessionStorage.setItem(key,value);}if(!/^[a-f0-9-]{36}$/.test(value))throw new Error('workspace');return value;}
function db():Promise<IDBDatabase>{return new Promise((resolve,reject)=>{const request=indexedDB.open('kanbien-design-bundles',1);request.onupgradeneeded=()=>request.result.createObjectStore('sessions');request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(new Error('workspace'));});}
export async function loadBundleWorkspace():Promise<{bundles:DesignBundle[];active:string|null;revisions:Readonly<Record<string,number>>}>{
 const database=await db(),id=session();
 try{
  const raw=await new Promise<unknown>((resolve,reject)=>{const r=database.transaction('sessions').objectStore('sessions').get(id);r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(new Error('workspace'));});
  if(raw===undefined)return {bundles:[],active:null,revisions:{}};
  const state=raw as BundleWorkspace;
  if(!state||!Array.isArray(state.entries)||state.entries.length>12||state.entries.reduce((n,e)=>n+(e.bytes?.length??Infinity),0)>64*1024*1024)throw new Error('workspace');
  const bundles:DesignBundle[]=[],revisions:Record<string,number>={};
  for(const item of state.entries){const revision=item.revision??0;if(!Number.isSafeInteger(revision)||revision<0||!(item.bytes instanceof Uint8Array)||item.bytes.length>bundleLimits.archive)throw new Error('workspace');const b=await readDesignBundle(item.bytes);if(item.id!==b.settings.id||bundles.some(v=>v.settings.id===item.id))throw new Error('workspace');bundles.push(b);revisions[item.id]=revision;}
  if(state.active!==null&&!bundles.some(b=>b.settings.id===state.active))throw new Error('workspace');return {bundles,active:state.active,revisions};
 }finally{database.close();}
}
export async function saveBundleWorkspace(bundles:readonly DesignBundle[],active:string|null,revisions:Readonly<Record<string,number>>={}):Promise<void>{
 if(bundles.length>12||active!==null&&!bundles.some(b=>b.settings.id===active))throw new Error('workspace');
 const entries:BundleWorkspace['entries']=await Promise.all(bundles.map(async b=>{const revision=revisions[b.settings.id]??0;if(!Number.isSafeInteger(revision)||revision<0)throw new Error('workspace');return {id:b.settings.id,bytes:await writeDesignBundle(b),revision};}));
 if(entries.reduce((n,e)=>n+e.bytes.length,0)>64*1024*1024)throw new Error('workspace');
 const database=await db(),id=session();
 try{await new Promise<void>((resolve,reject)=>{const t=database.transaction('sessions','readwrite');t.objectStore('sessions').put({entries,active},id);t.oncomplete=()=>resolve();t.onerror=t.onabort=()=>reject(new Error('workspace'));});}finally{database.close();}
}
// Old DOM-captured drafts are not authoritative saved settings; leave them untouched.
const draftKey=(source:DesignSettings['source'],preset:string)=>key+':saved-export/v2:'+source.productId+':'+source.designId+':'+preset;
export function loadWorkingSettings(source:DesignSettings['source'],preset='product'):DesignSettings|null{
 try{const raw=sessionStorage.getItem(draftKey(source,preset));return raw&&raw.length<=128*1024?validateDesignSettings(JSON.parse(raw)):null;}catch{return null;}
}
export function saveWorkingSettings(source:DesignSettings['source'],settings:DesignSettings,preset='product'){sessionStorage.setItem(draftKey(source,preset),JSON.stringify(validateDesignSettings(settings)));}
export async function loadBundleFonts(bundle:DesignBundle):Promise<{aliases:Readonly<Record<string,string>>;faces:readonly FontFace[]}>{
 const aliases:Record<string,string>={},faces:FontFace[]=[];
 try{
  for(const font of bundle.fonts){
   aliases[font.family]??=`"${bundle.settings.id}-font-${Object.keys(aliases).length}"`;
   const face=new FontFace(aliases[font.family]!.slice(1,-1),Uint8Array.from(bundle.files[font.path]!).buffer,{style:font.style,weight:font.weight,unicodeRange:font.unicodeRange,display:'swap'});
   await face.load();faces.push(face);
  }
  return {aliases:Object.freeze(aliases),faces:Object.freeze(faces)};
 }catch{throw new Error('fonts');}
}
