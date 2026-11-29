import {Button,FieldsScope,FieldGrid,FieldBox,Flex,Heading,SimpleSelect,Text,spacingRoles,spacingRoleDefinitions,spaceMultipliers,validateSurfaceStyleOverrides,type SurfaceStyle,type SurfaceStyleOverrides} from '@kanbien/design-system';
import {colourRoles,colourToneStepRange,shadowPresets,surfaceStyleKeys,surfaceBorderEdges,surfaceCornerSources,surfaceTransparencyRange} from '@kanbien/design-system-contracts/foundations';

type Key=typeof surfaceStyleKeys[number];
type Choice={value:string;label:string;setting:SurfaceStyle[Key]};
const labels:Readonly<Record<Key,string>>={colour:'Background colour',toneSteps:'Colour tone adjustment',transparency:'Transparency',paddingInline:'Horizontal padding',paddingBlock:'Vertical padding',radius:'Corners',border:'Border edges',shadow:'Shadow'};
const named=(values:readonly string[]):Choice[]=>values.map(value=>({value,label:value,setting:value as SurfaceStyle[Key]}));
const integers=(minimum:number,maximum:number,step=1):Choice[]=>Array.from({length:Math.floor((maximum-minimum)/step)+1},(_,index)=>{const setting=minimum+index*step;return {value:String(setting),label:String(setting),setting};});
const choices:Readonly<Record<Key,readonly Choice[]>>={
 colour:named(colourRoles),toneSteps:integers(colourToneStepRange.minimum,colourToneStepRange.maximum),
 transparency:integers(surfaceTransparencyRange.minimum,surfaceTransparencyRange.maximum,surfaceTransparencyRange.step).map(choice=>({...choice,label:choice.label+'%'})),
 paddingInline:[...spacingRoles.map(role=>({value:role,label:spacingRoleDefinitions[role].label,setting:role})),...spaceMultipliers.map((_,index)=>({value:String(index),label:'Spacing step '+index,setting:index}))],
 paddingBlock:[...spacingRoles.map(role=>({value:role,label:spacingRoleDefinitions[role].label,setting:role})),...spaceMultipliers.map((_,index)=>({value:String(index),label:'Spacing step '+index,setting:index}))],
 radius:named(surfaceCornerSources).map(choice=>({...choice,label:choice.value==='shared'?'Shared surface radius':'Square corners'})),
 border:named(surfaceBorderEdges).map(choice=>({...choice,label:choice.value==='both'?'Top and bottom':choice.label})),shadow:named(shadowPresets),
};
function display(key:Key,value:SurfaceStyle[Key]){return choices[key].find(choice=>choice.setting===value)?.label??String(value);}

/** One governed editor for sparse overrides; deleting a property restores inheritance. */
export function SurfaceStyleSettings({overrides,inherited,effective,change,disabled=false,keys=surfaceStyleKeys,inheritLabel='Menu surface'}:{overrides:SurfaceStyleOverrides;inherited:SurfaceStyle;effective:SurfaceStyle;change:(value:SurfaceStyleOverrides)=>void;disabled?:boolean;keys?:readonly Key[];inheritLabel?:string}){
 const set=(key:Key,value:SurfaceStyle[Key]|undefined)=>{const next={...overrides};if(value===undefined)delete next[key];else Object.assign(next,{[key]:value});change(validateSurfaceStyleOverrides(next));};
 return <FieldsScope><Flex direction="column" wrap="nowrap" gap="contentGap">
  {keys.map(key=>{const own=Object.hasOwn(overrides,key);return <section key={key} aria-label={labels[key]}>
   <Heading level={4}>{labels[key]}</Heading>
   <FieldGrid><FieldBox kind="select"><SimpleSelect label={labels[key]+' source'} value={own?'override':'inherit'} disabled={disabled}
    options={[{value:'inherit',label:'Inherit from '+inheritLabel},{value:'override',label:'Override for this component'}]}
    onValueChange={value=>set(key,value==='inherit'?undefined:effective[key])}/></FieldBox>
    {own&&<FieldBox kind="select"><SimpleSelect label={labels[key]+' value'} value={String(overrides[key])} disabled={disabled}
     options={choices[key].map(({value,label})=>({value,label}))} onValueChange={value=>{const selected=choices[key].find(choice=>choice.value===value);if(selected)set(key,selected.setting);}}/></FieldBox>}
   </FieldGrid>
   <Text variant="helper">Inherited: {display(key,inherited[key])}. In use: {display(key,effective[key])}.</Text>
   {key==='transparency'&&<Text variant="helper">Transparency affects the surface, not its contents. Readability must be reviewed against the page underneath.</Text>}
  </section>;})}
  <Button variant="secondary" size="small" disabled={disabled||!keys.some(key=>Object.hasOwn(overrides,key))} onClick={()=>{const next={...overrides};for(const key of keys)delete next[key];change(validateSurfaceStyleOverrides(next));}}>Inherit all from {inheritLabel}</Button>
 </Flex></FieldsScope>;
}
