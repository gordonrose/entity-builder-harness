import {createContext,useContext,useEffect,useLayoutEffect,useMemo,useRef,useState,type ReactNode} from 'react';
import {DesignSettingsScope,useDesignSettings,type DesignSettings} from '@kanbien/design-system';
import {validateDesignSettings} from '@kanbien/design-system-contracts/settings';
import {usePreviewDesign} from '../colour/usePreviewDesign';
import {SystemRequestError,savedSystem,systemRequest} from './design-system-client';
type Patch=Partial<Omit<DesignSettings,'id'|'schema'|'source'>>;
type Capture=(previous:DesignSettings|null)=>DesignSettings;
interface Working{identity:string;baseline:DesignSettings|null;patch:Patch;revision:number;ready:boolean;loadFailed:boolean;busy:boolean;notice:string;noticeKind:'status'|'detail'}
function cacheKey(id:string){return 'kanbien.design-system-working/v1:'+id;}
function cached(id:string):{patch:Patch;revision:number;notice:string}{try{const raw=sessionStorage.getItem(cacheKey(id));if(!raw)return {patch:{},revision:0,notice:''};const v=JSON.parse(raw);if(!v||!Number.isSafeInteger(v.revision)||v.revision<0||!v.patch||typeof v.patch!=='object'||Array.isArray(v.patch)||Object.keys(v.patch).some(k=>!['name','description','tokens','colours','actions','shadows','page','fields','layoutPrimitives','surfaces','motion','tooltip','navigation','regions','shells','authoring'].includes(k)))throw Error();return {...v,notice:''};}catch{return {patch:{},revision:0,notice:'The local working copy could not be restored. Saved server settings are unchanged.'};}}
function remember(s:Working){try{sessionStorage.setItem(cacheKey(s.identity),JSON.stringify({patch:s.patch,revision:s.revision}));return true;}catch{return false;}}
function useWorking(){
 const {design,template}=usePreviewDesign(),inherited=useDesignSettings();
 const initial=(id:string):Working=>{const working=cached(id);return {identity:id,baseline:template??inherited?.settings??null,patch:working.patch,revision:working.revision,ready:false,loadFailed:false,busy:false,notice:working.notice,noticeKind:working.notice?'detail':'status'};};
 const [state,setState]=useState(()=>initial(design)),[systems,setSystems]=useState<readonly {id:string;label:string}[]>([]);
 const active=state.identity===design?state:initial(design),ref=useRef(active);ref.current=active;
 const reader=useRef<{id:string;read:Capture}|null>(null),[captureIdentity,setCaptureIdentity]=useState<string|null>(null);
 const register=useRef((id:string,read:Capture)=>{const value={id,read};reader.current=value;setCaptureIdentity(id);return()=>{if(reader.current===value){reader.current=null;setCaptureIdentity(null);}};}).current;
 useEffect(()=>{let alive=true;setState(initial(design));void Promise.all([systemRequest(''),systemRequest('/'+encodeURIComponent(design))]).then(([list,raw])=>{
  if(!alive)return;const saved=savedSystem(raw,design);if(!Array.isArray(list)||list.some(d=>!d||typeof d.id!=='string'||typeof d.label!=='string'))throw Error();setSystems(list);
  setState(previous=>{const working=cached(design),dirty=Object.keys(working.patch).length>0;return {...previous,identity:design,baseline:saved.settings??template??null,patch:working.patch,revision:dirty?working.revision:saved.revision,ready:true,loadFailed:false,noticeKind:working.notice?'detail':'status',notice:working.notice||(dirty?'Unsaved changes retained for this design system.':saved.revision?'Loaded saved revision '+saved.revision+'.':'Ready to save this design system.')};});
 }).catch(cause=>{if(alive)setState(s=>({...s,loadFailed:true,noticeKind:'detail',notice:cause instanceof SystemRequestError?cause.message:'The selected design system could not be loaded. Saving is unavailable.'}));});return()=>{alive=false;};},[design]);
 const update=(patch:Patch)=>{const s=ref.current,next:Working={...s,patch:{...s.patch,...patch},notice:'Unsaved changes',noticeKind:'status'};if(!remember(next)){next.notice='Unsaved changes are in memory only; browser storage is unavailable.';next.noticeKind='detail';}ref.current=next;setState(next);};
 const capture=()=>{const s=ref.current,entry=reader.current;if(!entry||entry.id!==s.identity)throw new Error('design-system.capture-unavailable');return validateDesignSettings({...entry.read(s.baseline),...s.patch});};
 const save=async()=>{const s=ref.current;if(s.busy||!s.ready||!reader.current||reader.current.id!==s.identity)return false;setState({...s,busy:true});try{const settings=capture(),saved=savedSystem(await systemRequest('/'+encodeURIComponent(s.identity),'PUT',{expectedRevision:s.revision,settings}),s.identity);if(ref.current.identity!==s.identity)return false;
  // Compare with the submitted edits, not their normalized representation.
  // Edits made while the request was in flight remain pending, not falsely saved.
  const now=ref.current,remaining=Object.fromEntries(Object.entries(now.patch).filter(([key,value])=>JSON.stringify(value)!==JSON.stringify(s.patch[key as keyof Patch]))),next:Working={...now,baseline:saved.settings,revision:saved.revision,patch:remaining,busy:false,noticeKind:'status',notice:Object.keys(remaining).length?'Saved submitted changes to '+s.identity+' at revision '+saved.revision+'. Newer edits are still unsaved.':'Saved all changes to '+s.identity+' at revision '+saved.revision+'.'};remember(next);ref.current=next;setState(next);return true;
 }catch(cause){if(ref.current.identity===s.identity)setState({...ref.current,busy:false,noticeKind:'detail',notice:cause instanceof SystemRequestError?cause.message:'The design system could not be saved. Your changes are retained.'});return false;}};
 const publish=async()=>{const s=ref.current;if(!s.ready||s.busy||Object.keys(s.patch).length||!s.revision)return false;setState({...s,busy:true});try{const value=await systemRequest('/'+encodeURIComponent(s.identity)+'/publications','POST',{expectedRevision:s.revision});if(ref.current.identity===s.identity)setState({...ref.current,busy:false,noticeKind:'status',notice:'Published design system version '+value.version+'.'});return ref.current.identity===s.identity;}catch(cause){if(ref.current.identity===s.identity)setState({...ref.current,busy:false,noticeKind:'detail',notice:cause instanceof SystemRequestError?cause.message:'The design system could not be published.'});return false;}};
 const settings=useMemo(()=>active.baseline?{...active.baseline,...active.patch}:null,[active.baseline,active.patch]);
 return {...active,systems,settings,update,save,publish,register,capture,captureReady:captureIdentity===active.identity,dirty:Object.keys(active.patch).length>0};
}
const Context=createContext<ReturnType<typeof useWorking>|null>(null);
export function DesignSystemWorkspace({children}:{children:ReactNode}){const working=useWorking();return <Context.Provider value={working}><DesignSettingsScope settings={working.settings} revision={working.revision} origin="product">{children}</DesignSettingsScope></Context.Provider>;}
export function useOptionalDesignSystem(){return useContext(Context);}
export function useDesignSystem(){const value=useOptionalDesignSystem();if(!value)throw Error('Design-system workspace is missing');return value;}
export function useDesignSystemCapture(id:string,read:Capture,available=true){const workspace=useDesignSystem(),ref=useRef(read);ref.current=read;useLayoutEffect(()=>available?workspace.register(id,previous=>ref.current(previous)):undefined,[workspace.register,id,available]);}
