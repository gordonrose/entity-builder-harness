import {useEffect,useMemo,useRef,useState} from "react";
import {ApplicationShell,DesignProvider,defineDesignRegistry,useDesignRegistry,validateShellLayout,shellPanelSlots,type ShellPanelSlot,type ShellSlot,type ShellContent} from "@kanbien/design-system";
import "./shell-lab.css";
import {normaliseShellEdit} from "../inspection/shellEditing";
export function ShellFrame(){
 const registry=useDesignRegistry()!,initial=registry.designs.find(d=>d.id===registry.defaultDesign)!;
 const [current,setCurrent]=useState({template:"dashboard",policy:initial.shells!.dashboard!,design:initial.id,direction:"ltr" as "ltr"|"rtl",longContent:false});
 const notes=useRef<HTMLInputElement>(null);
 useEffect(()=>{
  const receive=(event:MessageEvent)=>{
   if(event.origin!==location.origin||event.source!==window.parent||window.parent===window||!event.data||typeof event.data!=="object"||Array.isArray(event.data))return;
   const p=event.data,keys=["type","template","policy","design","direction","longContent"];
   const available=typeof p.design==="string"?registry.designs.find(d=>d.id===p.design)?.shells:undefined;
   if(Object.keys(p).length!==keys.length||Object.keys(p).some(k=>!keys.includes(k))||p.type!=="kanbien.shell-settings/v1"||typeof p.template!=="string"||!available||!Object.hasOwn(available,p.template)||!["ltr","rtl"].includes(p.direction)||typeof p.longContent!=="boolean")return;
   try{const policy=validateShellLayout(p.policy);setCurrent({template:p.template,policy,design:p.design,direction:p.direction,longContent:p.longContent});}catch{}
  };window.addEventListener("message",receive);window.parent.postMessage({type:"kanbien.shell-ready/v1"},location.origin);return()=>window.removeEventListener("message",receive);
 },[registry]);
 const scoped=useMemo(()=>defineDesignRegistry({...registry,schema:"kanbien.runtime-design-registry/v3",designs:registry.designs.map(d=>({...d,regions:d.regions??{},shells:{...d.shells,[current.template]:current.policy}}))}),[registry,current.policy,current.template]);
 const dismiss=(slot:ShellPanelSlot)=>{
  setCurrent(s=>({...s,policy:validateShellLayout(normaliseShellEdit({...s.policy,sides:{...s.policy.sides,[slot]:null}}))}));
  window.parent.postMessage({type:"kanbien.shell-dismiss/v1",slot},location.origin);
 };
 const link=(text:string)=><a href="#shell-article">{text}</a>;
 const tools=(side:"start"|"end")=><div className="shell-demo-tools">{[
  ["Workspace","M3 10 12 3l9 7v11h-6v-7H9v7H3Z"],
  ["Search","M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14M15 15l6 6"],
  ["Add item","M12 4v16M4 12h16"],
 ].map(([label,path])=><a href="#shell-article" key={label} aria-label={`${side} tools: ${label}`} title={label}><svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d={path}/></svg></a>)}</div>;
 const slots:Partial<Record<ShellSlot,ShellContent>>&{main:ShellContent}={
  "title-bar":{label:"Specimen title",content:<div className="shell-demo-bar"><h1>Application dashboard</h1><span>Shared shell · {current.template}</span></div>},
  "sub-navigation":{label:"Specimen sections",content:<div className="shell-demo-links">{link("Overview")}{link("Activity")}{link("Files")}</div>},
  "toolbar-start":{label:"Start tools",content:tools("start")},
  "toolbar-end":{label:"End tools",content:tools("end")},
  "navigation-start":{label:"Start navigation",content:<><h2>Navigate</h2><div className="shell-demo-links shell-demo-links--vertical">{link("Workspace")}{link("Projects")}{link("Settings")}</div></>},
  "navigation-end":{label:"End navigation",content:<><h2>Shortcuts</h2><div className="shell-demo-links shell-demo-links--vertical">{link("Help")}{link("Recent")}</div></>},
  main:{label:"Workspace main",content:<article id="shell-article"><p className="shell-demo-kicker">Main content</p><h2>A place for the work</h2><p>Navigation and supporting panels share one 24-track parent. Change the template, panel side, width or behaviour to see the main area respond.</p><label>Workspace notes<input ref={notes} defaultValue="Keep this content while changing layout"/></label><div className="shell-demo-cards">{["Plan","Build","Review"].map(text=><section key={text}><h3>{text}</h3><p>A content row stretches within the remaining workspace.</p></section>)}</div>{current.longContent&&Array.from({length:18},(_,i)=><p key={i}>Content section {i+1}. This longer passage demonstrates local scrolling and responsive growth without discarding the page or hiding overflow.</p>)}</article>},
  "bottom-navigation":{label:"Specimen bottom navigation",content:<div className="shell-demo-links">{link("Home")}{link("Search")}{link("Account")}</div>},
  footer:{label:"Specimen footer",content:<p>Layout specimen only · no backend actions or modal behaviour</p>},
 };
 for(const slot of shellPanelSlots){
  const side=current.policy.sides[slot],name=slot==="primary-panel"?"Primary panel":slot==="secondary-panel"?"Secondary panel":"Third panel";
  slots[slot]={label:name,content:<><div className="shell-demo-panel-heading"><h2>{name}</h2>{side?.mode==="overlay"&&<button type="button" onClick={()=>dismiss(slot)}>Close {name.toLowerCase()}</button>}</div><p>{side?.width} · {side?.mode} · logical {side?.side}</p><p>Supporting information uses the same parent width as every other side region.</p>{current.longContent&&Array.from({length:12},(_,i)=><p key={i}>Supporting detail {i+1}: panels retain their own keyboard-accessible scrolling when allocated a bounded height.</p>)}</>};
 }
 return <main className="shell-demo-page" aria-label="Application shell specimen"><DesignProvider registry={scoped} design={current.design} className="shell-demo-scope" dir={current.direction}><ApplicationShell shell={current.template} slots={slots}/></DesignProvider></main>;
}
