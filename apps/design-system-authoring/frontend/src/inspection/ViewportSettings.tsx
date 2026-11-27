import {useEffect,useId,useState} from 'react';

export interface ViewportState {enabled:boolean;width:number;height:number}
const viewportPresets=[[480,720],[768,1024],[1280,800],[1920,1080],[2560,1440],[3840,1600]] as const;
function PixelInput({label,value,min,max,change}:{label:string;value:number;min:number;max:number;change:(value:number)=>void}){
 const [text,setText]=useState(String(value)),hint=useId();
 useEffect(()=>setText(String(value)),[value]);
 const valid=text!==''&&Number.isInteger(Number(text))&&Number(text)>=min&&Number(text)<=max;
 return <label>{label}<input aria-label={label} type="number" min={min} max={max} step="1" value={text} aria-describedby={hint} aria-invalid={!valid||undefined}
  onChange={e=>{const next=e.target.value;setText(next);const number=Number(next);if(next!==''&&Number.isInteger(number)&&number>=min&&number<=max)change(number);}}
  onBlur={()=>{if(!valid)setText(String(value));}}/><small id={hint}>{min}–{max}px</small></label>;
}
export function ViewportSettings({viewport,change,gutters}:{viewport:ViewportState;change:(value:ViewportState)=>void;gutters?:{left:number;right:number;changeLeft:(value:number)=>void;changeRight:(value:number)=>void}}){
 return <>
  <label className="foundation-check surfaces-check"><input type="checkbox" checked={viewport.enabled} onChange={e=>change({...viewport,enabled:e.target.checked})}/>Use exact viewport</label>
  <label>Viewport preset<select value={viewportPresets.some(([w,h])=>w===viewport.width&&h===viewport.height)?viewport.width+'x'+viewport.height:'custom'} onChange={e=>{const [width,height]=e.target.value.split('x').map(Number);if(width&&height)change({enabled:true,width,height});}}>
   <option value="custom" disabled>Custom size</option>{viewportPresets.map(([w,h])=><option key={w+'x'+h} value={w+'x'+h}>{w} × {h}</option>)}
  </select></label>
  <PixelInput label="Viewport width" value={viewport.width} min={480} max={3840} change={width=>change({...viewport,width})}/>
  <PixelInput label="Viewport height" value={viewport.height} min={720} max={1600} change={height=>change({...viewport,height})}/>
  {gutters&&<><PixelInput label="Left padding" value={gutters.left} min={0} max={200} change={gutters.changeLeft}/><PixelInput label="Right padding" value={gutters.right} min={0} max={200} change={gutters.changeRight}/></>}
  <p>Exact mode uses a real viewport, scaled down to fit the available canvas. Viewport dimensions{gutters?' and physical gutters':''} are inspection settings, not saved design values. Switch exact mode off to inspect at the browser's normal scale.</p>
 </>;
}
