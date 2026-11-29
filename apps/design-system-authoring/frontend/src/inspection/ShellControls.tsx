import {useDesignRegistry,validateShellLayout,resolveShellLayout,shellBarSlots,shellSideSlots,shellPanelSlots,type ShellPanelSlot,type ShellLayoutPolicy,type ShellSideSlot,type ShellWidth} from "@kanbien/design-system";
import {shellTemplates} from "@kanbien/design-catalogue/shells";
import {useRef} from "react";
import {normaliseShellEdit,relativePanelEdit} from "./shellEditing";
import {FieldsScope,FieldGrid,FieldBox,SimpleSelect,scrollBoundaryValues,scrollBoundaryLabels,legacyScrollBoundary,type ScrollBoundary} from '@kanbien/design-system';
import type {RegionPreviewSettings} from "./RegionSizingControls";
import type {PreviewSettings} from "./PreviewControls";
export interface ShellPreviewSettings {template:string;policy:ShellLayoutPolicy}
export function ShellControls({settings,design,direction,longContent,viewport,change,changeLayout,changeViewport}:{
 settings:ShellPreviewSettings;design:string;direction:"ltr"|"rtl";longContent:boolean;viewport:RegionPreviewSettings;
 change:(settings:ShellPreviewSettings)=>void;changeLayout:(patch:Partial<Pick<PreviewSettings,"design"|"direction"|"longContent">>)=>void;changeViewport:(patch:Partial<RegionPreviewSettings>)=>void;
}){
 const root=useRef<HTMLDivElement>(null);
 const registry=useDesignRegistry()!,selected=registry.designs.find(d=>d.id===design)!,policy=settings.policy;
 const tryPolicy=(next:unknown)=>{try{return validateShellLayout(normaliseShellEdit(next));}catch{return null;}};
 const update=(next:unknown)=>{const checked=tryPolicy(next);if(checked)change({...settings,policy:checked});};
 const sideChange=(slot:ShellSideSlot,patch:Partial<NonNullable<ShellLayoutPolicy["sides"][ShellSideSlot]>>)=>{
  const sides={...policy.sides,[slot]:{...policy.sides[slot],...patch}};
  // Changing an anchor's side/mode resets dependent placement, not the panel content.
  if(policy.schema!=="kanbien.shell-layout/v4"&&(slot==="primary-panel"&&(patch.mode==="overlay"||patch.side!==undefined)||slot==="secondary-panel"&&(patch.mode==="reflow"||patch.side!==undefined))){
   const secondary=sides["secondary-panel"];if(secondary?.overlayPlacement){const {overlayPlacement,...rest}=secondary;sides["secondary-panel"]=rest;}
  }
  return {...policy,sides} as ShellLayoutPolicy;
 };
 const names={"toolbar-start":"Start toolbar","toolbar-end":"End toolbar","navigation-start":"Start navigation","navigation-end":"End navigation","primary-panel":"Primary panel","secondary-panel":"Secondary panel","tertiary-panel":"Third panel"};
 const reorder=(slot:ShellPanelSlot,target:ShellPanelSlot)=>{
  if(policy.schema!=="kanbien.shell-layout/v4")return policy;
  const to=policy.panelOrder.indexOf(target),order=policy.panelOrder.filter(s=>s!==slot);order.splice(to,0,slot);return {...policy,panelOrder:order};
 };
 const move=(slot:ShellPanelSlot,delta:number)=>{
  if(policy.schema!=="kanbien.shell-layout/v4")return policy;
  const order=[...policy.panelOrder],index=order.indexOf(slot),to=index+delta;if(to<0||to>=order.length)return policy;
  [order[index],order[to]]=[order[to]!,order[index]!];return {...policy,panelOrder:order};
 };
 const controlSlots=policy.schema==="kanbien.shell-layout/v4"?["toolbar-start","navigation-start",...policy.panelOrder,"navigation-end","toolbar-end"] as const:shellSideSlots;
 return <div className="shell-controls" ref={root}>
  <label>Shell template<select value={settings.template} onChange={e=>{const next=selected.shells?.[e.target.value];if(next)change({template:e.target.value,policy:next});}}>{Object.entries(selected.shells??{}).map(([id])=><option key={id} value={id}>{shellTemplates.find(t=>t.id===id)?.label??id}</option>)}</select></label>
  <FieldsScope><FieldGrid><FieldBox kind="select"><SimpleSelect label="Page scrollbar boundary" value={policy.scrollBoundary??legacyScrollBoundary} options={scrollBoundaryValues.map(value=>({value,label:scrollBoundaryLabels[value]}))} onValueChange={value=>update({...policy,scrollBoundary:value as ScrollBoundary})}/></FieldBox></FieldGrid></FieldsScope>
  <p className="layout-note">Floating navigation leaves the scrollbar full-height. Respect attached full-width navigation moves its boundary only when the actual surface spans the scrolling area. Older shells retain their previous behaviour until this setting is selected.</p>
  <details><summary>Template rationale</summary><p className="layout-note">{shellTemplates.find(t=>t.id===settings.template&&t.policy.schema===policy.schema)?.description}</p><p className="layout-note">This is a non-modal layout specimen, not a working navigation system or drawer.</p></details>
  <fieldset className="region-lab-controls"><legend>Content-led bars</legend>{shellBarSlots.map(slot=><label className="region-check" key={slot}><input type="checkbox" checked={!!policy.bars[slot]} onChange={e=>update({...policy,bars:{...policy.bars,[slot]:e.target.checked?{mode:"minimum",size:slot==="title-bar"?"3.5rem":"2.5rem",padding:"0.5rem"}:null}})}/>{slot.replaceAll("-"," ")}</label>)}</fieldset>
  {policy.schema==="kanbien.shell-layout/v4"&&<fieldset className="region-lab-controls shell-order"><legend>Panel order · {direction==="ltr"?"left → right":"right → left"}</legend>
   <p id="panel-order-help" className="layout-note">Drag a row, or use its arrow buttons. Side settings choose which side of main a panel belongs to. Hidden panels keep their position.</p>
   <ol aria-describedby="panel-order-help">{policy.panelOrder.map((slot,index)=><li key={slot} draggable onDragStart={e=>{e.dataTransfer.setData("text/plain",slot);e.dataTransfer.effectAllowed="move";}} onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();const from=e.dataTransfer.getData("text/plain") as ShellPanelSlot;if(shellPanelSlots.includes(from)&&from!==slot)update(reorder(from,slot));}} data-panel-order={slot}>
    <span aria-hidden="true">⠿</span><span>{names[slot]}</span>{([-1,1] as const).map(delta=><button type="button" key={delta} data-panel-move={slot+":"+delta} aria-label={"Move "+names[slot].toLowerCase()+" "+(direction==="ltr"?(delta<0?"left":"right"):(delta<0?"right":"left"))} disabled={index+delta<0||index+delta>=3||!tryPolicy(move(slot,delta))} onClick={()=>{update(move(slot,delta));requestAnimationFrame(()=>root.current?.querySelector<HTMLButtonElement>(`[data-panel-move="${slot}:${delta}"]`)?.focus());}}>{delta<0?(direction==="ltr"?"←":"→"):(direction==="ltr"?"→":"←")}</button>)}</li>)}</ol>
  </fieldset>}
  {controlSlots.map(slot=>{
   const side=policy.sides[slot],panel=slot.endsWith("panel"),rail=slot.startsWith("toolbar-"),preferred={side:slot.endsWith("start")||slot==="primary-panel"?"start":"end",mode:"reflow",width:rail?"twenty-fourth":panel?"quarter":"eighth"} as const;
   const fallback=!panel||tryPolicy({...policy,sides:{...policy.sides,[slot]:preferred}})?preferred:{...preferred,mode:"overlay" as const};
   const options=rail?[["twenty-fourth","1/24 · toolbar"],["thirty-second","1/32 · toolbar"]]:panel?[["eighth","1/8"],["sixth","1/6"],["quarter","1/4"],["third","1/3"],["half","1/2"],["two-thirds","2/3"],["three-quarters","3/4"]]:[["eighth","1/8"],["sixth","1/6"],["quarter","1/4"]];
   const previous=slot==="secondary-panel"?"primary-panel":slot==="tertiary-panel"?"secondary-panel":null;
   const relation=previous&&policy.schema==="kanbien.shell-layout/v4"&&side&&policy.sides[previous]?.side===side.side?(policy.panelOrder.indexOf(slot as ShellPanelSlot)<policy.panelOrder.indexOf(previous)?(direction==="ltr"?"left":"right"):(direction==="ltr"?"right":"left")):"independent";
   return <fieldset key={slot} className="region-lab-controls"><legend>{names[slot]}</legend>
    <label className="region-check"><input data-shell-toggle={slot} type="checkbox" checked={!!side} disabled={!side&&!tryPolicy({...policy,sides:{...policy.sides,[slot]:fallback}})} onChange={e=>{const sides={...policy.sides,[slot]:e.target.checked?fallback:null};if(policy.schema!=="kanbien.shell-layout/v4"&&slot==="primary-panel"&&sides["secondary-panel"]?.overlayPlacement){const {overlayPlacement,...rest}=sides["secondary-panel"];sides["secondary-panel"]=rest;}update({...policy,sides});}}/>Show {names[slot].toLowerCase()}</label>
    {side&&<>{panel&&<><label>{names[slot]} side<select value={side.side} onChange={e=>update(sideChange(slot,{side:e.target.value as "start"|"end"}))}><option value="start">Start (left in LTR)</option><option value="end">End (right in LTR)</option></select></label><label>{names[slot]} behaviour<select value={side.mode} onChange={e=>update(sideChange(slot,{mode:e.target.value as "reflow"|"overlay"}))}>{["reflow","overlay"].map(mode=><option key={mode} value={mode} disabled={!tryPolicy(sideChange(slot,{mode:mode as "reflow"|"overlay"}))}>{mode==="reflow"?"Reflow / squeeze main":"Overlay / non-modal"}</option>)}</select></label></>}
    {slot==="secondary-panel"&&side.mode==="overlay"&&policy.schema==="kanbien.shell-layout/v3"&&<label>Secondary overlay placement<select value={side.overlayPlacement??"shell-edge"} onChange={e=>update(sideChange(slot,{overlayPlacement:e.target.value as "shell-edge"|"beside-primary"|"over-primary"}))}>{[["shell-edge","Shell edge"],["beside-primary","Beside primary"],["over-primary","Over primary"]].map(([value,label])=><option key={value} value={value} disabled={!tryPolicy(sideChange(slot,{overlayPlacement:value as "shell-edge"|"beside-primary"|"over-primary"}))}>{label}</option>)}</select></label>}
    {panel&&side&&previous&&policy.schema==="kanbien.shell-layout/v4"&&policy.sides[previous]&&<label>{names[slot]} relative to {names[previous].toLowerCase()}<select value={relation} onChange={e=>{if(e.target.value!=="independent")update(relativePanelEdit(policy,slot as ShellPanelSlot,previous,(e.target.value==="left")===(direction==="ltr")));}}><option value="independent" disabled>Independent side</option>{["left","right"].map(edge=><option key={edge} value={edge} disabled={!tryPolicy(relativePanelEdit(policy,slot as ShellPanelSlot,previous,(edge==="left")===(direction==="ltr")))}>{edge==="left"?"Left":"Right"} of {names[previous].toLowerCase()}</option>)}</select></label>}
    {panel&&side?.mode==="overlay"&&policy.schema==="kanbien.shell-layout/v4"&&<label>{names[slot]} overlay placement<select value={side.overlayPlacement??"in-order"} onChange={e=>update(sideChange(slot,{overlayPlacement:e.target.value as "in-order"|"over-previous"}))}>{[["in-order","Beside outer neighbour"],["over-previous","Over outer neighbour"]].map(([value,label])=><option key={value} value={value} disabled={!tryPolicy(sideChange(slot,{overlayPlacement:value as "in-order"|"over-previous"}))||value==="over-previous"&&tryPolicy(sideChange(slot,{overlayPlacement:"over-previous"}))?.sides[slot]?.overlayPlacement!=="over-previous"}>{label}</option>)}</select></label>}
    <label>{names[slot]} width<select value={side.width} onChange={e=>update(sideChange(slot,{width:e.target.value as ShellWidth}))}>{options.map(([width,label])=><option key={width} value={width} disabled={!tryPolicy(sideChange(slot,{width:width as ShellWidth}))}>{label}</option>)}</select></label></>}
   </fieldset>;
  })}
  <label>Reading direction<select value={direction} onChange={e=>changeLayout({direction:e.target.value as "ltr"|"rtl"})}><option value="ltr">Left to right</option><option value="rtl">Right to left</option></select></label>
  <label className="region-check"><input type="checkbox" checked={longContent} onChange={e=>changeLayout({longContent:e.target.checked})}/>Long shell content</label>
  <fieldset className="region-lab-controls"><legend>Real viewport</legend><label className="region-check"><input type="checkbox" checked={viewport.simulate} onChange={e=>changeViewport({simulate:e.target.checked})}/>Simulate shell viewport</label>{viewport.simulate&&([['width','Shell viewport width',240,1920],['height','Shell viewport height',240,1200]] as const).map(([key,label,min,max])=><label key={key}>{label}<output>{viewport[key]}px</output><input aria-label={label} type="range" min={min} max={max} step={10} value={viewport[key]} onChange={e=>changeViewport({[key]:Number(e.target.value)})}/></label>)}</fieldset>
  <p className="layout-note">Main: {resolveShellLayout(policy).mainTracks}/24 tracks. Reflow regions stack below {resolveShellLayout(policy).breakpoint}rem of container width. All fractions use the same parent. The six-track floor reserves a quarter of the shell, not a mobile viewport width. In-order overlays follow the panel band without reducing main width. Overlays can cover main; squeezed panels reserve width. Narrow layouts stack squeeze panels and retain only overlay-to-overlay offsets. Disabled choices would leave fewer than six main tracks or over-allocate overlays. Toolbars sit outside adjacent navigation.</p>
 </div>;
}
