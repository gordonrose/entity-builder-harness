import {FieldsScope,FieldGrid,FieldBox,SimpleSelect,Checkbox,Text,defaultScrollbarAppearance,scrollbarShapeRanges,type ScrollbarVariant,defaultResizeBarPolicy,defaultScrollbars,resolveScrollbarColours,resolveResizeColours,resizeAppearances,type SurfacesPolicy,type ScrollbarPolicy,type ResizeBarPolicy} from '@kanbien/design-system';
import type {ColourRole,HexColour} from '@kanbien/design-system/colour';
import {SpacingChoice} from './SpacingSettings';
import {RoleTonePicker} from './SurfaceColourSettings';
export function SurfaceInteractionSettings({kind,policy,change,roles}:{kind:'resize'|ScrollbarVariant;policy:SurfacesPolicy;change:(p:SurfacesPolicy)=>void;roles:Readonly<Record<ColourRole,HexColour>>}){
 if(kind==='resize'){
  const value=policy.resizeBar??defaultResizeBarPolicy,patch=(p:Partial<ResizeBarPolicy>)=>change({...policy,resizeBar:{...value,...p}});
  const resolved=resolveResizeColours(value,roles);
  return <><label>Resize appearance<select value={value.appearance??'line'} onChange={e=>patch({appearance:e.target.value as NonNullable<ResizeBarPolicy['appearance']>})}>{resizeAppearances.map(appearance=><option key={appearance} value={appearance}>{appearance==='line'?'Full line':appearance==='pill'?'Pill handle':appearance==='grip'?'Dotted grip':'Double line'}</option>)}</select></label>
   <label>Resize line thickness<output>{value.thickness}px</output><input aria-label="Resize line thickness" type="range" min="1" max="4" step=".5" value={value.thickness} onChange={e=>patch({thickness:Number(e.target.value)})}/></label>
   <SpacingChoice label="Gap from resizable surface" value={value.gap??0} change={gap=>patch({gap})}/>
   <p>Step 0 places the visible handle directly beside the surface. Higher steps add your design's spacing. The 24px grab area extends away from the surface, without adding a hidden gap.</p>
   {(value.appearance??'line')!=='line'&&<label>Resize handle length<output>{value.length??48}px</output><input aria-label="Resize handle length" type="range" min="24" max="128" step="1" value={value.length??48} onChange={e=>patch({length:Number(e.target.value)})}/></label>}
   {value.appearance!=='grip'&&<label>Resize corner radius<output>{value.radius??12}px</output><input aria-label="Resize corner radius" type="range" min="0" max="12" step="1" value={value.radius??12} onChange={e=>patch({radius:Number(e.target.value)})}/></label>}
   {(['colour','hoverColour'] as const).map(key=><details key={key}><summary>{key==='colour'?'Resize line colour':'Resize hover/focus colour'}</summary><RoleTonePicker part={'resize '+key} roles={roles} selected={value[key]} steps={value[key==='colour'?'colourSteps':'hoverColourSteps']??0} contrast={key==='colour'?resolved.line:resolved.hover} contrastAgainst={value.track?'track':'page surface'} onChange={(colour,steps)=>patch({[key]:colour,[key==='colour'?'colourSteps':'hoverColourSteps']:steps})}/></details>)}
   <details><summary>Resize track colour</summary><label className="surfaces-check"><input type="checkbox" checked={!!value.track} onChange={e=>{if(e.target.checked)patch({track:'surface.page'});else{const {track,trackSteps,...resizeBar}=value;void track;void trackSteps;change({...policy,resizeBar});}}}/>Use a coloured resize track</label>{value.track?<RoleTonePicker part="resize track" roles={roles} selected={value.track} steps={value.trackSteps??0} onChange={(track,trackSteps)=>patch({track,trackSteps})}/>:<p>Transparent track</p>}</details>
   <p>The line and hover/focus keep at least 3:1 against their opaque track (or page surface when transparent). Nested shared surfaces resolve against their own paint. A decorated or otherwise unknown receiver requires review, not a base-only contrast claim.</p><p>The visible line can be thin; its interaction strip remains 24px. Drag, use arrows/Home/End, or use the size buttons. Specimen dimensions are local, not saved appearance.</p></>;
 }
 const all=policy.scrollbars??defaultScrollbars,value=all[kind]??defaultScrollbars[kind],patch=(p:Partial<ScrollbarPolicy>)=>change({...policy,scrollbars:{...all,[kind]:{...value,...p}}});
 const resolved=resolveScrollbarColours(value,roles),shape=value.appearance;
 const options=(range:readonly [number,number,number],current:number,maximum=range[1])=>[...new Set([...Array.from({length:Math.floor((maximum-range[0])/range[2])+1},(_,i)=>range[0]+i*range[2]),current])].sort((a,b)=>a-b).map(n=>({value:String(n),label:n+' px'}));
 const insetMaximum=(thickness:number)=>Math.min(scrollbarShapeRanges.inset[1],Math.floor((thickness-scrollbarShapeRanges.minimumThumb)/2));
 return <FieldsScope><FieldGrid>
  <FieldBox kind="select"><SimpleSelect label="Scrollbar weight" value={value.width} options={[{value:'auto',label:'Standard'},{value:'thin',label:'Thin'}]} onValueChange={width=>patch({width:width as ScrollbarPolicy['width']})}/></FieldBox>
  <FieldBox kind="checkbox"><Checkbox label="Custom native scrollbar shape" checked={!!shape} onChange={event=>{if(event.target.checked)patch({appearance:defaultScrollbarAppearance});else{const {appearance,...rest}=value;change({...policy,scrollbars:{...all,[kind]:rest}});}}}/></FieldBox>
  {shape&&<>
   <FieldBox kind="select"><SimpleSelect label="Scrollbar thickness" value={String(shape.thickness)} options={options(scrollbarShapeRanges.thickness,shape.thickness)} onValueChange={raw=>{const thickness=Number(raw);patch({appearance:{...shape,thickness,inset:Math.min(shape.inset,insetMaximum(thickness))}});}}/></FieldBox>
   <FieldBox kind="select"><SimpleSelect label="Scrollbar corner radius" value={String(shape.radius)} options={options(scrollbarShapeRanges.radius,shape.radius)} onValueChange={raw=>patch({appearance:{...shape,radius:Number(raw)}})}/></FieldBox>
   <FieldBox kind="select"><SimpleSelect label="Scrollbar thumb inset" value={String(shape.inset)} options={options(scrollbarShapeRanges.inset,shape.inset,insetMaximum(shape.thickness))} onValueChange={raw=>patch({appearance:{...shape,inset:Number(raw)}})}/></FieldBox>
  </>}
 </FieldGrid>
 {shape&&<details><summary>Scrollbar hover colour</summary><RoleTonePicker part={kind+' scrollbar hover'} roles={roles} selected={shape.hover} steps={shape.hoverSteps??0} contrast={resolved.hover} contrastAgainst="track" onChange={(hover,hoverSteps)=>patch({appearance:{...shape,hover,hoverSteps}})}/></details>}
 {(['thumb','track'] as const).map(key=><details key={key}><summary>{key==='thumb'?'Scrollbar thumb colour':'Scrollbar track colour'}</summary><RoleTonePicker part={kind+' scrollbar '+key} roles={roles} selected={value[key]} steps={value[key==='thumb'?'thumbSteps':'trackSteps']??0} {...(key==='thumb'?{contrast:resolved.thumb}:{})} contrastAgainst="track" onChange={(colour,steps)=>patch({[key]:colour,[key==='thumb'?'thumbSteps':'trackSteps']:steps})}/></details>)}
 <Text variant="helper">The track keeps its requested colour. Thumb and hover tones adjust to maintain 3:1 contrast against it in each theme. Saved roles and steps stay unchanged.</Text>
 <Text variant="helper">Shape controls apply where native WebKit scrollbar styling is supported. Other browsers retain weight and colours. Browser preferences can override appearance; forced colours restore native styling.</Text>
 </FieldsScope>;
}
