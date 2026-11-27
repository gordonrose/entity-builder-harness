import {useCallback,useEffect,useRef,type CSSProperties} from "react";
import {shellPanelSlots,type ShellPanelSlot} from "@kanbien/design-system";
import type {ShellPreviewSettings} from "../inspection/ShellControls";
import type {RegionPreviewSettings} from "../inspection/RegionSizingControls";
export function ShellSpecimen({settings,design,direction,longContent,viewport,onDismiss}:{settings:ShellPreviewSettings;design:string;direction:"ltr"|"rtl";longContent:boolean;viewport:RegionPreviewSettings;onDismiss:(slot:ShellPanelSlot)=>void}){
 const ref=useRef<HTMLIFrameElement>(null);
 const send=useCallback(()=>ref.current?.contentWindow?.postMessage({type:"kanbien.shell-settings/v1",template:settings.template,policy:settings.policy,design,direction,longContent},location.origin),[settings,design,direction,longContent]);
 useEffect(()=>{send();},[send]);
 useEffect(()=>{
  const receive=(event:MessageEvent)=>{if(event.origin!==location.origin||event.source!==ref.current?.contentWindow||!event.data||typeof event.data!=="object")return;
   if(event.data.type==="kanbien.shell-ready/v1")send();
   if(event.data.type==="kanbien.shell-dismiss/v1"&&shellPanelSlots.includes(event.data.slot))onDismiss(event.data.slot);
  };window.addEventListener("message",receive);return()=>window.removeEventListener("message",receive);
 },[send,onDismiss]);
 return <iframe ref={ref} title="Application shell preview" src="/__fixtures/application-shell" onLoad={send} className={"region-lab-frame"+(viewport.simulate?" region-lab-frame--simulated":"")} style={viewport.simulate?{"--region-lab-width":viewport.width+"px","--region-lab-height":viewport.height+"px"} as CSSProperties:undefined}/>;
}
