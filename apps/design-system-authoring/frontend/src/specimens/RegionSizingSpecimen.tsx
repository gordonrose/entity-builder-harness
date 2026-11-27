import {useCallback,useEffect,useRef,type CSSProperties} from "react";
import type {RegionPreviewSettings,RegionLayoutSettings} from "../inspection/RegionSizingControls";
export interface RegionMeasurements {viewportWidth:number;viewportHeight:number;height:number;scrollHeight:number}
export function RegionSizingSpecimen({settings,layout,onMeasure}:{settings:RegionPreviewSettings;layout:RegionLayoutSettings;onMeasure:(metrics:RegionMeasurements)=>void}) {
  const ref=useRef<HTMLIFrameElement>(null);
  const send=useCallback(()=>ref.current?.contentWindow?.postMessage({type:"kanbien.region-settings/v2",layout,template:settings.template,percent:settings.percent,sizeRem:settings.sizeRem},location.origin),[settings,layout]);
  useEffect(()=>{send();},[send]);
  useEffect(()=>{
    const receive=(event:MessageEvent)=>{
      if(event.origin!==location.origin||event.source!==ref.current?.contentWindow||!event.data||typeof event.data!=="object")return;
      if(event.data.type==="kanbien.region-ready/v2"){send();return;}
      const p=event.data;
      if(p.type!=="kanbien.region-measurements/v1"||p.template!==settings.template||![p.viewportWidth,p.viewportHeight,p.height,p.scrollHeight].every(n=>typeof n==="number"&&Number.isFinite(n)&&n>=0&&n<=200000))return;
      onMeasure({viewportWidth:p.viewportWidth,viewportHeight:p.viewportHeight,height:p.height,scrollHeight:p.scrollHeight});
    };
    window.addEventListener("message",receive);return()=>window.removeEventListener("message",receive);
  },[send,settings.template,onMeasure]);
  return <iframe ref={ref} title="Layout preview" src="/__fixtures/region-sizing" className={"region-lab-frame"+(settings.simulate?" region-lab-frame--simulated":"")} onLoad={send}
    style={settings.simulate?{"--region-lab-width":settings.width+"px","--region-lab-height":settings.height+"px"} as CSSProperties:undefined}/>;
}
