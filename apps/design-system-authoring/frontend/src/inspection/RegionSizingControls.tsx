import {regionTemplates} from "@kanbien/design-catalogue/regions";
import type {PreviewSettings} from "./PreviewControls";
export interface RegionPreviewSettings {template:string;simulate:boolean;width:number;height:number;percent:number|null;sizeRem:number|null}
export type RegionLayoutSettings = Pick<PreviewSettings,"design"|"composition"|"width"|"placement"|"available"|"overlay"|"compare"|"direction"|"longContent"|"enlarged">;
export function RegionSizingControls({settings,change}:{settings:RegionPreviewSettings;change:(patch:Partial<RegionPreviewSettings>)=>void}) {
  const template=regionTemplates.find(t=>t.id===settings.template)!, policy=template.policy;
  return <fieldset className="region-lab-controls">
    <legend>Height</legend>
    <label><span id="region-template-label">Height template</span><select aria-labelledby="region-template-label" value={settings.template} onChange={e=>{if(regionTemplates.some(t=>t.id===e.target.value))change({template:e.target.value,percent:null,sizeRem:null});}}>{regionTemplates.map(t=><option key={t.id} value={t.id}>{t.label}</option>)}</select></label>
    {"percent" in policy && <label>Height (% of viewport)<output>{settings.percent??policy.percent}%</output><input aria-label="Height (% of viewport)" type="range" min={10} max={100} step={1} value={settings.percent??policy.percent} onChange={e=>{const n=Number(e.target.value);if(Number.isInteger(n)&&n>=10&&n<=100)change({percent:n});}}/></label>}
    {"size" in policy && <label>Template height<output>{settings.sizeRem===null?policy.size:settings.sizeRem+"rem"}</output><input aria-label="Template height" type="range" min={1} max={64} step={1} value={settings.sizeRem??Number.parseFloat(policy.size)} onChange={e=>{const n=Number(e.target.value);if(Number.isInteger(n)&&n>=1&&n<=64)change({sizeRem:n});}}/></label>}
    <p className="layout-note">{policy.mode==="viewport-minimum"?"Minimum "+(settings.percent??policy.percent)+"% of the "+policy.viewport+" viewport; floor "+policy.floor+", target cap "+policy.cap+". Content can grow beyond this.":policy.mode==="bounded"?"Up to "+(settings.percent??policy.percent)+"% of the "+policy.viewport+" viewport, less gutters; capped at "+policy.cap+". Overflow scrolls.":template.description}</p>
    <label className="region-check"><input type="checkbox" checked={settings.simulate} onChange={e=>change({simulate:e.target.checked})}/>Simulate viewport size</label>
    {settings.simulate && ([['width','Preview viewport width',240,1920],['height','Preview viewport height',240,1200]] as const).map(([key,label,min,max])=><label key={key}>{label}<output>{settings[key]}px requested</output><input aria-label={label} type="range" min={min} max={max} step={10} value={settings[key]} onChange={e=>{const n=Number(e.target.value);if(Number.isInteger(n)&&n>=min&&n<=max)change({[key]:n});}}/></label>)}
  </fieldset>;
}
