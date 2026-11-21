import {createContext,useContext,useEffect,useRef,useState,useId,useLayoutEffect,type ReactNode} from 'react';
import {Button,IconButton} from '../07.components/Actions/Actions.js';
import {DesignSettingsScope,useDesignSettings} from '../04.providers/DesignSettingsScope.js';
import {presetName,settingsFail,type DesignSettings} from '../settings.js';
import {validateDesignSettings} from './validate.js';
import {readDesignBundle,writeDesignBundle,bundleFilename,bundleLimits,type DesignBundle} from './archive.js';
import {collectDesignBundle} from './capture.js';
import {loadBundleWorkspace,saveBundleWorkspace,loadWorkingSettings,saveWorkingSettings,loadBundleFonts} from './browserStore.js';

interface Workspace {
 readonly bundles:readonly DesignBundle[];readonly active:DesignBundle|null;readonly aliases:Readonly<Record<string,string>>;readonly notice:string;readonly revision:number;
 register:(source:ExportSource)=>()=>void;capture:()=>DesignSettings;remember:(settings:DesignSettings)=>void;apply:(bundle:DesignBundle|null,mode?:'replace'|'copy')=>Promise<void>;
}
type ExportSource={readonly source:DesignSettings['source'];readonly read:(previous:DesignSettings|null)=>DesignSettings};
const Context=createContext<Workspace|null>(null);
/** Register one caller-owned saved snapshot reader; native rendering is independent. */
export function useDesignBundleCapture(source:DesignSettings['source'],read:ExportSource['read']){
 const workspace=useContext(Context),reader=useRef(read);reader.current=read;
 const register=workspace?.register;
 useLayoutEffect(()=>register?.({source,read:previous=>reader.current(previous)}),[register,source.productId,source.designId]);
}
export function DesignBundleWorkspace({children,source}:{children:ReactNode;source:DesignSettings['source']}){
 const inherited=useDesignSettings();
 const exportSource=useRef<ExportSource|null>(null),lastSnapshot=useRef<{key:string;settings:DesignSettings}|null>(null);
 const register=useRef((entry:ExportSource)=>{if(exportSource.current)return settingsFail();exportSource.current=entry;return()=>{if(exportSource.current===entry)exportSource.current=null;};}).current;
 const [state,setState]=useState<{ready:boolean;bundles:readonly DesignBundle[];active:DesignBundle|null;aliases:Readonly<Record<string,string>>;notice:string;revision:number;revisions:Readonly<Record<string,number>>}>({ready:false,bundles:[],active:null,aliases:{},notice:'',revision:0,revisions:{}});
 const faces=useRef<readonly FontFace[]>([]),locked=useRef(false);
 useEffect(()=>{let alive=true;
  (async()=>{
   try{const restored=await loadBundleWorkspace(),active=restored.bundles.find(b=>b.settings.id===restored.active)??null;
    const loaded=active?await loadBundleFonts(active):{aliases:{},faces:[]};if(!alive)return;
    loaded.faces.forEach(f=>document.fonts.add(f));faces.current=loaded.faces;setState({ready:true,bundles:restored.bundles,active,aliases:loaded.aliases,notice:'',revision:active?restored.revisions[active.settings.id]??0:0,revisions:restored.revisions});
   }catch{if(alive)setState(s=>({...s,ready:true,notice:'Local presets could not be restored. Product defaults remain active.'}));}
  })();return()=>{alive=false;faces.current.forEach(f=>document.fonts.delete(f));};
 },[]);
 const capture=()=>{
  const entry=exportSource.current;if(!entry||entry.source.productId!==source.productId||entry.source.designId!==source.designId)return settingsFail();
  // The registered source is the host identity; imported source IDs remain provenance.
  const namespace=state.active?.settings.id??'product',key=namespace+':'+entry.source.productId+':'+entry.source.designId;
  const baseline=state.active?.settings??inherited?.settings;
  const working=lastSnapshot.current?.key===key?lastSnapshot.current.settings:loadWorkingSettings(entry.source,namespace);
  const previous=baseline?(working?.id===baseline.id?working:baseline):working;
  const settings=validateDesignSettings(entry.read(previous??null));
  lastSnapshot.current={key,settings};
  try{saveWorkingSettings(entry.source,settings,namespace);}catch{/* ZIP export does not require session caching. */}
  return settings;
 };
 const remember=(settings:DesignSettings)=>{
  const entry=exportSource.current;if(!entry)return settingsFail();
  const checked=validateDesignSettings(settings);
  const namespace=state.active?.settings.id??'product';
  lastSnapshot.current={key:namespace+':'+entry.source.productId+':'+entry.source.designId,settings:checked};
  try{saveWorkingSettings(entry.source,checked,namespace);}catch{/* Downloaded ZIP remains the durable copy. */}
 };
 const apply=async(candidate:DesignBundle|null,mode:'replace'|'copy'='replace')=>{
  if(locked.current)throw new Error('busy');locked.current=true;
  try{
   const bundle=candidate&&mode==='copy'?{...candidate,settings:validateDesignSettings({...candidate.settings,id:'preset-'+crypto.randomUUID()})}:candidate;
   const loaded=bundle?await loadBundleFonts(bundle):{aliases:{},faces:[]};
   const bundles=bundle?[...state.bundles.filter(b=>b.settings.id!==bundle.settings.id),bundle]:state.bundles;
   const id=bundle?.settings.id,known=id&&state.bundles.some(b=>b.settings.id===id);
   const reset=known&&(!state.bundles.includes(candidate!)||state.active?.settings.id===id);
   const revision=id?(state.revisions[id]??0)+(reset?1:0):0;
   const revisions={...state.revisions,...(id?{[id]:revision}:{})};
   await saveBundleWorkspace(bundles,id??null,revisions);
   loaded.faces.forEach(f=>document.fonts.add(f));faces.current.forEach(f=>document.fonts.delete(f));faces.current=loaded.faces;
   lastSnapshot.current=null;
   setState(s=>({...s,bundles,active:bundle,aliases:loaded.aliases,notice:'',revision,revisions}));
   window.dispatchEvent(new Event('design-bundle-activated'));
  }finally{locked.current=false;}
 };
 const context:Workspace={...state,register,capture,remember,apply};
 return <Context.Provider value={context}>{!state.ready?<p role="status">Loading local design presets…</p>:<DesignSettingsScope settings={state.active?.settings??inherited?.settings??null} fonts={state.active?state.aliases:inherited?.fonts??{}} revision={state.active?state.revision:inherited?.revision??0} origin={state.active?'preset':inherited?.origin??'preset'}>{children}</DesignSettingsScope>}</Context.Provider>;
}

export function DesignBundleControls({licenceUrl}:{licenceUrl:string}){
 const workspace=useContext(Context),id=useId(),dialog=useRef<HTMLDialogElement>(null),heading=useRef<HTMLHeadingElement>(null),trigger=useRef<HTMLButtonElement>(null);
 const [open,setOpen]=useState(false),[name,setName]=useState(''),[description,setDescription]=useState(''),[pending,setPending]=useState<DesignBundle|null>(null),[mode,setMode]=useState<'replace'|'copy'>('copy'),[busy,setBusy]=useState(false),[notice,setNotice]=useState('');
 const select=useRef<HTMLSelectElement>(null);
 const selected=workspace?.active?.settings.id??'';
 useEffect(()=>{if(open){dialog.current?.showModal();heading.current?.focus();}else dialog.current?.close();},[open]);
 if(!workspace)return null;
 const close=()=>{if(busy)return;dialog.current?.close();setOpen(false);setPending(null);trigger.current?.focus();};
 const show=()=>{setNotice('');setPending(null);try{const snapshot=workspace.capture();setName(snapshot.name==='Untitled design'?'':snapshot.name);setDescription(snapshot.description);}catch{setName(workspace.active?.settings.name??'');setDescription(workspace.active?.settings.description??'');}setOpen(true);};
 const exportZip=async()=>{setBusy(true);setNotice('');try{
  const captured=workspace.capture(),settings=validateDesignSettings({...captured,name:presetName(name),description});
  const bundle=await collectDesignBundle(settings,licenceUrl,workspace.active),bytes=await writeDesignBundle(bundle);
  const url=URL.createObjectURL(new Blob([Uint8Array.from(bytes).buffer],{type:'application/zip'})),a=document.createElement('a');a.href=url;a.download=bundleFilename(settings.name);a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  workspace.remember(settings);setNotice('Design ZIP exported. Keep the file to share or restore this preset.');
 }catch{setNotice('Export could not complete. Enter a name and ensure saved settings, required font files and licences are available on this site. Nothing was replaced.');}finally{setBusy(false);}};
 const inspect=async(file:File|undefined)=>{if(!file)return;setBusy(true);setPending(null);setNotice('');try{
  if(file.size>bundleLimits.archive)throw new Error('size');const bundle=await readDesignBundle(new Uint8Array(await file.arrayBuffer()));setPending(bundle);setMode(workspace.bundles.some(b=>b.settings.id===bundle.settings.id)?'copy':'replace');
 }catch{setNotice('This file is not a supported, complete design ZIP. Existing settings are unchanged.');}finally{setBusy(false);}};
 const apply=async(bundle:DesignBundle|null,choice:'replace'|'copy'='replace')=>{setBusy(true);setNotice('');try{await workspace.apply(bundle,choice);setPending(null);setNotice(bundle?'Preset applied. Page-local controls can override it.':'Product defaults restored.');requestAnimationFrame(()=>select.current?.focus());}catch{setNotice('The preset could not be applied or saved in this session. Existing settings are unchanged.');}finally{setBusy(false);}};
 const collision=pending&&workspace.bundles.some(b=>b.settings.id===pending.settings.id);
 return <><Button variant="secondary" size="small" ref={trigger} className="design-bundle-trigger" onClick={show} aria-haspopup="dialog">Design presets</Button>
  <dialog ref={dialog} className="design-bundle-dialog" aria-labelledby={id+'-heading'} onCancel={e=>{e.preventDefault();close();}}>
   <header><h2 id={id+'-heading'} ref={heading} tabIndex={-1}>Design presets</h2><IconButton variant="secondary" aria-label="Close design presets" onClick={close} disabled={busy}>×</IconButton></header>
   <label>Active design preset<select ref={select} value={selected} disabled={busy} onChange={e=>void apply(workspace.bundles.find(b=>b.settings.id===e.target.value)??null)}><option value="">Product defaults / working design</option>{workspace.bundles.map(b=><option key={b.settings.id} value={b.settings.id}>{b.settings.name} · {b.settings.id.slice(-6)}</option>)}</select></label>
   {workspace.active&&<Button variant="secondary" disabled={busy} onClick={()=>void apply(workspace.active)}>Reset to imported preset</Button>}
   <form onSubmit={e=>{e.preventDefault();void exportZip();}}><h3>Export current design</h3><label>Preset name<input required maxLength={80} value={name} onChange={e=>setName(e.target.value)} disabled={busy}/></label><label>Description (optional)<textarea maxLength={500} value={description} onChange={e=>setDescription(e.target.value)} disabled={busy}/></label>
    <p>Includes explicitly saved design settings and required fonts, with imported or product defaults for unchanged subsets. Unsaved live drafts, page-local overrides, sidebar state, viewport simulation and page content are excluded.</p>
    <Button type="submit" disabled={busy}>Export ZIP</Button>
   </form>
   <section aria-label="Import design preset"><h3>Import a design</h3><label>Design ZIP<input type="file" accept=".zip,application/zip" disabled={busy} onChange={e=>{const file=e.currentTarget.files?.[0];e.currentTarget.value='';void inspect(file);}}/></label>
    {pending&&<div><h4>{pending.settings.name}</h4><p>{pending.settings.description}</p><p>{pending.fonts.length} font faces · source {pending.settings.source.productId} / {pending.settings.source.designId}</p><p>Typography, layout, colours, actions and shadows will form a local preset. Product files are unchanged.</p>
      {collision&&<fieldset><legend>This preset ID already exists</legend><label><input type="radio" checked={mode==='copy'} onChange={()=>setMode('copy')} disabled={busy}/>Import a separate copy</label><label><input type="radio" checked={mode==='replace'} onChange={()=>setMode('replace')} disabled={busy}/>Replace the existing local preset</label></fieldset>}
      <Button disabled={busy} onClick={()=>void apply(pending,mode)}>Apply imported preset</Button><Button variant="secondary" disabled={busy} onClick={()=>setPending(null)}>Cancel import</Button>
    </div>}
   </section>
   <p role="status">{busy?'Working…':notice||workspace.notice}</p><p>Presets are local to this browser tab session. ZIP files transfer them between sites; no server or repository save occurs.</p>
  </dialog>
 </>;
}
