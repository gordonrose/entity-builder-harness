import {useId,useState,type CSSProperties} from 'react';
import {Surface,ScrollArea,ResizeBar,Button,Heading,Text} from '@kanbien/design-system';
export function ResizeSurfaceSpecimen(){
 const [value,setValue]=useState(45),[orientation,setOrientation]=useState<'vertical'|'horizontal'>('vertical'),id=useId();
 const change=(next:number)=>setValue(Math.max(15,Math.min(85,next)));
 return <section aria-label="Resize bar specimen"><Heading level={2}>Resize a shared surface</Heading>
  <div className="surface-resize-tools"><label>Resize direction<select value={orientation} onChange={e=>setOrientation(e.target.value as typeof orientation)}><option value="vertical">Width / vertical bar</option><option value="horizontal">Height / horizontal bar</option></select></label>
   <Button variant="secondary" size="small" onClick={()=>change(value-5)} disabled={value<=15}>Decrease size</Button><Button variant="secondary" size="small" onClick={()=>change(value+5)} disabled={value>=85}>Increase size</Button>
   <label>Surface size (%)<input aria-label="Surface size (%)" type="number" min="15" max="85" step="1" value={value} onChange={e=>{if(e.target.value!==''&&Number.isFinite(e.target.valueAsNumber))change(e.target.valueAsNumber);}}/></label>
  </div>
  <div className="surface-resize-demo" data-resize-orientation={orientation} style={{'--demo-resize-size':value+'%'} as CSSProperties}>
   <Surface id={id} className="surface-resize-controlled ds-scrollbar--major"><Heading level={3}>Resizable surface</Heading><Text>The shared bar changes this surface's {orientation==='vertical'?'width':'height'}. Logical start/end follows the reading direction.</Text></Surface>
   <ResizeBar label="Resizable surface" controls={id} orientation={orientation} value={value} min={15} max={85} onValueChange={setValue}/>
   <div className="surface-resize-remainder ds-scrollbar--major"><Text>Remaining space</Text></div>
  </div><Text variant="helper">Arrows change 1%; Shift + arrow changes 10%. Home/End reach the limits. Escape during a drag restores its starting size. The buttons and number input do not require dragging.</Text>
 </section>;
}
export function ScrollAreaSpecimen({variant}:{variant:'major'|'minor'|'tooltip'}){
 return <section aria-label={variant+' scrollbar specimen'}><Heading level={2}>{variant==='major'?'Major scroll area':variant==='tooltip'?'Tooltip scroll area':'Minor scroll area'}</Heading><Text>Scroll with the wheel, touch or keyboard. The allocation stays bounded; the content remains native and selectable.</Text>
  <Surface><ScrollArea label={variant==='major'?'Main reading region':'Compact details region'} variant={variant} className="surface-scroll-demo">{Array.from({length:18},(_,i)=><p key={i}>Section {i+1}. A clear place for useful details. This content uses the selected typography and theme while the {variant} scrollbar uses its saved palette roles.</p>)}</ScrollArea></Surface>
 </section>;
}
