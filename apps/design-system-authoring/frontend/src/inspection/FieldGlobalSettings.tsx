import {SimpleSelect,Text,fieldLabelColumnWidths,defaultFieldLabelColumnWidth,Button,defaultFieldPolicy,defaultFieldLayout,fieldBorderStyles,fieldLabelPlacements,fieldSizeRanges,resolveFieldColours,type FieldPolicy,type FieldState,type FieldColourPart,type FieldSize,type LayoutColumns} from '@kanbien/design-system';
import type {ColourRole,HexColour} from '@kanbien/design-system/colour';
import {useState} from 'react';
import {RoleTonePicker} from './SurfaceColourSettings';
import {SpacingChoice} from './SpacingSettings';
import './palette-tone-picker.css';

export const controlStateLabels=[['rest','Inactive / resting'],['hover','Hover'],['focus','Focus indicator'],['active','Active / editing'],['disabled','Disabled'],['invalid','Error']] as const;
export const fieldGlobalSections=[['width','Width and boxes'],['geometry','Text box size'],['borders','Borders'],['labels','Label behaviour'],['sizes','Text sizes'],['colours','State colours']] as const;
export type FieldGlobalSection=typeof fieldGlobalSections[number][0];
const defaults={surface:'surface.raised',text:'text.primary',border:'border.control',label:'text.primary',placeholder:'text.secondary',helper:'text.secondary',error:'status.error.foreground',focusRing:'focus.ring'} satisfies Partial<Record<FieldColourPart,ColourRole>>;
const labelNames={above:'Above',beside:'In front / logical start',notched:'Inset in border',inside:'Multiline inside field',replacement:'In field — replaces placeholder until active'};
export function FieldGlobalSettings({section,policy,change,roles,receiver}:{section:FieldGlobalSection;policy:FieldPolicy;change:(value:FieldPolicy)=>void;roles:Readonly<Record<ColourRole,HexColour>>;receiver:string}){
 const layout=policy.layout??defaultFieldLayout;
 const [state,setState]=useState<FieldState>('rest'),[part,setPart]=useState<keyof typeof defaults>('surface');
 const setLayout=(patch:Partial<typeof layout>)=>change({...policy,layout:{...layout,...patch}});
 const fallback:Partial<Record<FieldColourPart,ColourRole>>={...defaults,...(state==='disabled'?{surface:'surface.section',text:'text.secondary'}:{}),...(state==='invalid'?{border:'status.error.foreground'}:{}),...(['focus','active'].includes(state)?{border:'focus.ring'}:{})};
 const selected=policy.colours?.[state]?.[part]??(state==='active'?policy.colours?.focus?.[part]:undefined)??policy.colours?.rest?.[part]??fallback[part]!;
 const steps=policy.colourSteps?.[state]?.[part]??(state==='active'?policy.colourSteps?.focus?.[part]:undefined)??policy.colourSteps?.rest?.[part]??0;
 const report=resolveFieldColours(policy,roles,state,receiver);
 const contrast=part==='surface'?undefined:report[part];
 const size=(key:FieldSize,label:string,step:number=.05)=>{
  const [min,max,fallback]=fieldSizeRanges[key],value=policy.sizes?.[key]??(key==='minHeight'&&policy.density==='compact'?2.5:key==='paddingBlock'&&policy.density==='compact'?.5:fallback);
  return <label key={key}>{label}<output>{value} {['insetGap','insetWidth','minHeight','paddingBlock'].includes(key)?'rem':'× field text size'}</output><input aria-label={label} type="range" min={min} max={max} step={step} value={value} onChange={e=>change({...policy,sizes:{...policy.sizes,[key]:Number(e.target.value)}})}/></label>;
 };
 return <section aria-label="Global form properties">
  <p>{section==='geometry'?'Shared box sizing for text inputs, text areas and select triggers. Buttons and choice indicators stay separate.':'Shared by all form fields. Buttons stay separate.'} Changes preview live; Save to design makes them available to other pages.</p>
  {section==='width'&&<>
   <label>Minimum span<output>{layout.minSpan??1} / 24</output><input aria-label="Minimum span" type="range" min="1" max="24" value={layout.minSpan??1} onChange={e=>{const minSpan=Number(e.target.value) as LayoutColumns;setLayout({minSpan,maxSpan:Math.max(minSpan,layout.maxSpan??layout.span) as LayoutColumns});}}/></label>
   <label>Maximum span<output>{layout.maxSpan??layout.span} / 24</output><input aria-label="Maximum span" type="range" min="1" max="24" value={layout.maxSpan??layout.span} onChange={e=>{const maxSpan=Number(e.target.value) as LayoutColumns;setLayout({maxSpan,minSpan:Math.min(maxSpan,layout.minSpan??1) as LayoutColumns});}}/></label>
   <label>Maximum columns<input aria-label="Maximum columns" type="number" min="1" max="24" value={layout.maxColumns??24} onChange={e=>{const n=e.target.valueAsNumber;if(Number.isInteger(n)&&n>=1&&n<=24)setLayout({maxColumns:n as LayoutColumns});}}/></label>
   <SpacingChoice label="Field gap" value={layout.gap} change={gap=>setLayout({gap})}/>
   <label className="controls-check"><input type="checkbox" checked={layout.boxed??false} onChange={e=>setLayout({boxed:e.target.checked})}/>Box form items</label>
   <p>Spans use the shared 24-track grid. The column ceiling can leave unused tracks. Narrow allocations use a full row rather than squashing the field.</p>
  </>}
  {section==='geometry'&&<>
   {size('minHeight','Minimum box height',.125)}
   {size('paddingBlock','Top and bottom padding',.0625)}
   <label>Start and end padding<output>{parseFloat(policy.paddingInline)} rem</output><input aria-label="Start and end padding" type="range" min=".5" max="2" step=".0625" value={parseFloat(policy.paddingInline)} onChange={e=>change({...policy,paddingInline:e.target.value+'rem'})}/></label>
   <Button variant="quiet" onClick={()=>{const {sizes,...base}=policy,remaining={...sizes};delete remaining.minHeight;delete remaining.paddingBlock;change({...base,paddingInline:defaultFieldPolicy.paddingInline,...(Object.keys(remaining).length?{sizes:remaining}:{})});}}>Reset box sizing</Button>
   <p>Minimum height changes the box, not the font. Content and labels can still make it taller; text is never clipped to a fixed height. Padding follows the reading direction. Set grid width under Width and boxes, and multiline height under Text Area.</p>
  </>}
  {section==='borders'&&<>
   <label>Border style<select value={policy.borderStyle??'solid'} onChange={e=>change({...policy,borderStyle:e.target.value as NonNullable<FieldPolicy['borderStyle']>})}>{fieldBorderStyles.map(s=><option key={s}>{s}</option>)}</select></label>
   <label>Border placement<select value={policy.borderPlacement??'box'} onChange={e=>change({...policy,borderPlacement:e.target.value as 'box'|'bottom'})}><option value="box">Surround the field</option><option value="bottom">Bottom line only</option></select></label>
   <label>Outer border width<output>{parseFloat(policy.borderWidth)*16} px at a 16px root</output><input aria-label="Outer border width" type="range" min=".0625" max=".1875" step=".0625" value={parseFloat(policy.borderWidth)} onChange={e=>change({...policy,borderWidth:e.target.value+'rem'})}/></label>
   <label className="controls-check"><input type="checkbox" checked={policy.insetEdge??false} onChange={e=>change({...policy,insetEdge:e.target.checked})}/>Inset double edge</label>
   {policy.insetEdge&&<>{size('insetGap','Inset edge gap',.0625)}{size('insetWidth','Inset edge width',.0625)}</>}
   <p>The inset edge follows the state's border colour. It is decorative, not a focus ring. Bottom-line mode keeps two lines instead of a surrounding box. Choose border colours under State colours.</p>
  </>}
  {section==='labels'&&<>
   <SimpleSelect label="Label column width" value={policy.labelColumnWidth??defaultFieldLabelColumnWidth} options={fieldLabelColumnWidths.map(value=>({value,label:({content:'Content — natural label width',quarter:'Quarter — 6 of 24 columns',third:'Third — 8 of 24 columns',half:'Half — 12 of 24 columns'})[value]}))} onValueChange={labelColumnWidth=>change({...policy,labelColumnWidth:labelColumnWidth as NonNullable<FieldPolicy['labelColumnWidth']>})}/>
   <Text variant="helper">Shared by side-by-side labels and property rows. Fractions keep controls in one vertical line; long labels wrap within their column. Content follows each label up to half the row. Narrow containing areas stack labels above controls. Above and inset labels are unchanged.</Text>
   {policy.labelColumnWidth!==undefined&&<Button variant="quiet" onClick={()=>{const {labelColumnWidth,...rest}=policy;void labelColumnWidth;change(rest);}}>Use shared label column width</Button>}
   <label>Label placement<select value={policy.labelPlacement??'above'} onChange={e=>change({...policy,labelPlacement:e.target.value as NonNullable<FieldPolicy['labelPlacement']>})}>{fieldLabelPlacements.map(s=><option key={s} value={s}>{labelNames[s]}</option>)}</select></label>
   {['inside','notched','replacement'].includes(policy.labelPlacement??'above')?<>
    <label className="controls-check"><input type="checkbox" checked={policy.floatingLabel??false} onChange={e=>change({...policy,floatingLabel:e.target.checked})}/>Floating label</label>
    {policy.floatingLabel&&<>
     <label>Floating speed<output>{policy.floatingLabelDuration??150} ms duration</output><input aria-label="Floating duration" type="range" min="0" max="500" step="10" value={policy.floatingLabelDuration??150} onChange={e=>change({...policy,floatingLabelDuration:Number(e.target.value)})}/></label>
     <label>Floating resize amount<output>{Math.round((1-(policy.floatingLabelScale??.85))*100)}% smaller</output><input aria-label="Floating resize amount" type="range" min="0" max="25" step="1" value={Math.round((1-(policy.floatingLabelScale??.85))*100)} onChange={e=>change({...policy,floatingLabelScale:(100-Number(e.target.value))/100})}/></label>
    </>}
    <label className="controls-check"><input type="checkbox" checked={policy.disappearingLabel??false} onChange={e=>change({...policy,disappearingLabel:e.target.checked})}/>Disappear label when editing or filled</label>
   </>:<p>Choose an in-field or inset-in-border placement to enable Floating and Disappear.</p>}
   <p>With Floating off, an in-field label disappears on focus and the placeholder takes its place. With Floating on, the label moves up into the border and stays there while filled. An empty field resets immediately, without a downward animation. Smaller duration means faster upward movement. Disappear also hides a floating label while editing or filled. The accessible name is retained. Keep essential instructions in helper text. Choice and select controls retain their native labels. Reduced-motion preferences disable movement.</p>
  </>}
  {section==='sizes'&&<>
   {size('controlText','Entered text size')}{size('label','Label font size')}{size('placeholder','Placeholder font size')}{size('helper','Helper font size')}{size('error','Error font size')}
   <p>Sizes are relative to the design system's field typography, not fixed pixels. Each part can be set independently; labels and messages grow naturally.</p>
  </>}
  {section==='colours'&&<>
   <label>Appearance state<select value={state} onChange={e=>setState(e.target.value as FieldState)}>{controlStateLabels.map(([key,label])=><option key={key} value={key}>{label}</option>)}</select></label>
   <p>Active lasts while an editable field has focus, including after the mouse button is released. Focus settings remain a separate cue; Active inherits Focus colours unless overridden.</p>
   <label>Colour part<select value={part} onChange={e=>setPart(e.target.value as typeof part)}>{Object.keys(defaults).map(p=><option key={p}>{p}</option>)}</select></label>
   <RoleTonePicker part={state+' '+part} roles={roles} selected={selected} steps={steps} {...(contrast?{contrast,contrastAgainst:['text','placeholder'].includes(part)?'field surface':'receiving surface'}:{})} onChange={(role,value)=>change({...policy,colours:{...policy.colours,[state]:{...policy.colours?.[state],[part]:role}},colourSteps:{...policy.colourSteps,[state]:{...policy.colourSteps?.[state],[part]:value}}})}/>
   <Button variant="quiet" onClick={()=>{const colours={...policy.colours},colourSteps={...policy.colourSteps};const c={...colours[state]},s={...colourSteps[state]};delete c[part];delete s[part];colours[state]=c;colourSteps[state]=s;change({...policy,colours,colourSteps});}}>Use inherited state colour</Button>
   <p>Roles and brightness steps are saved, not fixed theme HEX values. Reading ink and placeholders adapt to 4.5:1; required boundaries and focus adapt to 3:1. Theme switches preserve saved requests.</p>
  </>}
 </section>;
}
