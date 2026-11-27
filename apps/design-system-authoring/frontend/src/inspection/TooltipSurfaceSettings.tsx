import {Button,FieldsScope,FieldGrid,FieldBox,SimpleSelect,Flex,Text,defaultTooltipSurfacePolicy,validateTooltipSurfacePolicy,tooltipSizeBounds,tooltipBorderValues,surfaceCornerSources,shadowPresets,textVariants,scrollbarVariants,scrollbarLabels,spacingRoles,spacingRoleDefinitions,spaceMultipliers,resolveSurfaceColours,type TooltipSurfacePolicy,type SpaceValue} from '@kanbien/design-system';
import type {ColourRole,HexColour} from '@kanbien/design-system/colour';
import {PaletteTonePicker} from './PaletteTonePicker';
import {SurfaceContrastSummary} from './SurfaceColourSettings';
import {defaultTooltipPolicy,validateTooltipPolicy,tooltipDelayValues,type TooltipPolicy} from '@kanbien/design-system';
const spaces=[...spacingRoles.map(value=>({value,label:spacingRoleDefinitions[value].label})),...spaceMultipliers.map((_,value)=>({value:String(value),label:'Spacing step '+value}))];
const space=(value:string):SpaceValue=>spacingRoles.find(role=>role===value)??Number(value) as SpaceValue;
export function TooltipSurfaceSettings({policy,change,roles,behaviour,changeBehaviour,disabled=false}:{policy:TooltipSurfacePolicy;change:(value:TooltipSurfacePolicy)=>void;roles:Readonly<Record<ColourRole,HexColour>>;behaviour:TooltipPolicy|undefined;changeBehaviour:(value:TooltipPolicy)=>void;disabled?:boolean}){
 const update=(patch:Partial<TooltipSurfacePolicy>)=>change(validateTooltipSurfacePolicy({...policy,...patch}));
 const interaction=behaviour??defaultTooltipPolicy;
 const contrast=resolveSurfaceColours(policy,[policy.colour,policy.textColour],roles);
 return <FieldsScope><Flex direction="column" wrap="nowrap" gap="contentGap">
  <Text>These settings control the shared bubble, arrow and interactive tooltips throughout the selected design system.</Text>
  <FieldGrid>
   {(['openDelay','resetDelay','closeDelay'] as const).map(key=><FieldBox key={key} kind="select"><SimpleSelect label={{openDelay:'Tooltip opening delay',resetDelay:'Tooltip browsing reset delay',closeDelay:'Tooltip pointer crossing grace'}[key]} value={String(interaction[key])} options={tooltipDelayValues.map(value=>({value:String(value),label:value===0?'Immediate':value+' ms'}))} disabled={disabled} onValueChange={value=>changeBehaviour(validateTooltipPolicy({...interaction,[key]:Number(value)}))}/></FieldBox>)}
  </FieldGrid>
  <Text variant="helper">The first hover waits before opening. Moving between tooltips is immediate until the browsing reset delay has passed since closing one. Pointer crossing grace lets you move into the bubble. Keyboard focus opens it immediately; Escape closes it.</Text>
  <fieldset className="panel-authoring-fields" disabled={disabled} aria-label="Tooltip colours">
   <PaletteTonePicker part="Tooltip background" roles={roles} selected={policy.colour} steps={0} neutralBlack={false} toneAdjustment={false} onChange={colour=>{if(colour)update({colour});}}/>
   <PaletteTonePicker part="Tooltip text" roles={roles} selected={policy.textColour} steps={0} neutralBlack={false} toneAdjustment={false} contrast={contrast.ink} contrastAgainst="tooltip background" onChange={textColour=>{if(textColour)update({textColour});}}/>
   <SurfaceContrastSummary resolved={contrast}/>
  </fieldset>
  <FieldGrid>
   <FieldBox kind="select"><SimpleSelect label="Tooltip typography" value={policy.typography} options={textVariants.map(value=>({value,label:value}))} disabled={disabled} onValueChange={value=>{const typography=textVariants.find(v=>v===value);if(typography)update({typography});}}/></FieldBox>
   {(['maxWidth','maxHeight'] as const).map(key=>{const bounds=tooltipSizeBounds[key];return <FieldBox key={key} kind="select"><SimpleSelect label={key==='maxWidth'?'Tooltip maximum width':'Tooltip maximum height'} value={String(policy[key])} options={Array.from({length:(bounds.maximum-bounds.minimum)/bounds.step+1},(_,i)=>{const value=bounds.minimum+i*bounds.step;return {value:String(value),label:value+' rem'};})} disabled={disabled} onValueChange={value=>update({[key]:Number(value)})}/></FieldBox>;})}
   {(['paddingInline','paddingBlock','arrowSize','viewportInset'] as const).map(key=><FieldBox key={key} kind="select"><SimpleSelect label={{paddingInline:'Tooltip horizontal padding',paddingBlock:'Tooltip vertical padding',arrowSize:'Tooltip arrow size',viewportInset:'Tooltip viewport inset'}[key]} value={String(policy[key])} options={spaces} disabled={disabled} onValueChange={value=>update({[key]:space(value)})}/></FieldBox>)}
   <FieldBox kind="select"><SimpleSelect label="Tooltip corners" value={policy.radius} options={surfaceCornerSources.map(value=>({value,label:value==='shared'?'Shared surface radius':'Square'}))} disabled={disabled} onValueChange={value=>{const radius=surfaceCornerSources.find(v=>v===value);if(radius)update({radius});}}/></FieldBox>
   <FieldBox kind="select"><SimpleSelect label="Tooltip border" value={policy.border} options={tooltipBorderValues.map(value=>({value,label:value==='none'?'None':'Shared border'}))} disabled={disabled} onValueChange={value=>{const border=tooltipBorderValues.find(v=>v===value);if(border)update({border});}}/></FieldBox>
   <FieldBox kind="select"><SimpleSelect label="Tooltip shadow" value={policy.shadow} options={shadowPresets.map(value=>({value,label:value}))} disabled={disabled} onValueChange={value=>{const shadow=shadowPresets.find(v=>v===value);if(shadow)update({shadow});}}/></FieldBox>
   <FieldBox kind="select"><SimpleSelect label="Tooltip scrollbar" value={policy.scrollbar} options={scrollbarVariants.map(value=>({value,label:scrollbarLabels[value]}))} disabled={disabled} onValueChange={value=>{const scrollbar=scrollbarVariants.find(v=>v===value);if(scrollbar)update({scrollbar});}}/></FieldBox>
  </FieldGrid>
  <Text variant="helper">Short content keeps its natural height. Long content scrolls inside the cap; the arrow stays outside. Rem sizes follow browser text size. Radius, border and shadow reuse the shared foundations. Tooltip scrollbar appearance has its own entry in Foundations.</Text>
  <Button variant="secondary" disabled={disabled} onClick={()=>change(defaultTooltipSurfacePolicy)}>Restore tooltip surface defaults</Button>
 </Flex></FieldsScope>;
}
