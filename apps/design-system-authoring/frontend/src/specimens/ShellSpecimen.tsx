import {useEffect,useMemo,type CSSProperties} from "react";
import {useSpecimenHost} from './useSpecimenHost';
import {shellPanelSlots,type ShellPanelSlot} from "@kanbien/design-system";
import type {ShellPreviewSettings} from "../inspection/ShellControls";
import type {RegionPreviewSettings} from "../inspection/RegionSizingControls";
export function ShellSpecimen({settings,design,direction,longContent,viewport,onDismiss}:{settings:ShellPreviewSettings;design:string;direction:"ltr"|"rtl";longContent:boolean;viewport:RegionPreviewSettings;onDismiss:(slot:ShellPanelSlot)=>void}){
 const parameters=useMemo(()=>({template:settings.template,policy:settings.policy,design,direction,longContent}),[settings,design,direction,longContent]);
 const {frame:ref,send,attributes}=useSpecimenHost('shell',parameters);
 useEffect(()=>{
  const receive=(event:MessageEvent)=>{if(event.origin!==location.origin||event.source!==ref.current?.contentWindow||!event.data||typeof event.data!=="object")return;
   if(event.data.type==="kanbien.shell-dismiss/v1"&&shellPanelSlots.includes(event.data.slot))onDismiss(event.data.slot);
  };window.addEventListener("message",receive);return()=>window.removeEventListener("message",receive);
 },[send,onDismiss]);
 return <iframe ref={ref} {...attributes} title="Application shell preview" src="/__fixtures/application-shell" onLoad={send} className={"region-lab-frame"+(viewport.simulate?" region-lab-frame--simulated":"")} style={viewport.simulate?{"--region-lab-width":viewport.width+"px","--region-lab-height":viewport.height+"px"} as CSSProperties:undefined}/>;
}
