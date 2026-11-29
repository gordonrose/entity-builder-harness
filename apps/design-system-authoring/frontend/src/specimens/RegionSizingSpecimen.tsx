import {useEffect,useMemo,type CSSProperties} from "react";
import {useSpecimenHost} from './useSpecimenHost';
import type {RegionPreviewSettings,RegionLayoutSettings} from "../inspection/RegionSizingControls";
export interface RegionMeasurements {viewportWidth:number;viewportHeight:number;height:number;scrollHeight:number}
export function RegionSizingSpecimen({settings,layout,onMeasure}:{settings:RegionPreviewSettings;layout:RegionLayoutSettings;onMeasure:(metrics:RegionMeasurements)=>void}) {
  const parameters=useMemo(()=>({layout,template:settings.template,percent:settings.percent,sizeRem:settings.sizeRem}),[settings,layout]);
  const {frame:ref,send,attributes}=useSpecimenHost('region',parameters);
  useEffect(()=>{
    const receive=(event:MessageEvent)=>{
      if(event.origin!==location.origin||event.source!==ref.current?.contentWindow||!event.data||typeof event.data!=="object")return;
      const p=event.data;
      if(p.type!=="kanbien.region-measurements/v1"||p.template!==settings.template||![p.viewportWidth,p.viewportHeight,p.height,p.scrollHeight].every(n=>typeof n==="number"&&Number.isFinite(n)&&n>=0&&n<=200000))return;
      onMeasure({viewportWidth:p.viewportWidth,viewportHeight:p.viewportHeight,height:p.height,scrollHeight:p.scrollHeight});
    };
    window.addEventListener("message",receive);return()=>window.removeEventListener("message",receive);
  },[send,settings.template,onMeasure]);
  return <iframe ref={ref} {...attributes} title="Layout preview" src="/__fixtures/region-sizing" className={"region-lab-frame"+(settings.simulate?" region-lab-frame--simulated":"")} onLoad={send}
    style={settings.simulate?{"--region-lab-width":settings.width+"px","--region-lab-height":settings.height+"px"} as CSSProperties:undefined}/>;
}
