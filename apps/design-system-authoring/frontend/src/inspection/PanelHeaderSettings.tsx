import {FieldsScope,FieldGrid,FieldBox,SimpleSelect,Checkbox,Flex,Button,surfaceBorderEdges,Text,headingVariants,spacingRoles,spacingRoleDefinitions,spaceMultipliers,defaultPanelHeaderPolicy,defaultPanelHeaderVisible,validatePanelHeaderPolicy,type PanelHeaderPolicy,type SpaceValue} from '@kanbien/design-system';
import type {ColourRole,HexColour} from '@kanbien/design-system/colour';
import {PaletteTonePicker} from './PaletteTonePicker';
import {SurfaceContrastSummary} from './SurfaceColourSettings';
import {resolveSurfaceColours} from '@kanbien/design-system';
const spaces=[...spacingRoles.map(value=>({value,label:spacingRoleDefinitions[value].label})),...spaceMultipliers.map((_,value)=>({value:String(value),label:'Spacing step '+value}))];
const space=(value:string):SpaceValue=>spacingRoles.find(role=>role===value)??Number(value) as SpaceValue;
/** Shared header settings enter the same validated design-system working document. */
export function PanelHeaderSettings({policy,change,roles,disabled=false}:{roles:Readonly<Record<ColourRole,string>>;policy:PanelHeaderPolicy;change:(value:PanelHeaderPolicy)=>void;disabled?:boolean}){
 const update=(patch:Partial<PanelHeaderPolicy>)=>change(validatePanelHeaderPolicy({...policy,...patch}));
 const contrast=resolveSurfaceColours(policy,[policy.colour,policy.textColour],roles as Readonly<Record<ColourRole,HexColour>>);
 return <FieldsScope><Flex direction="column" wrap="nowrap" gap="contentGap">
  <Text>Side panels, side menu panels and modals inherit this surface. Each has its own Show header setting.</Text>
  <fieldset className="panel-authoring-fields" disabled={disabled} aria-label="Panel header colours">
   <PaletteTonePicker part="Header background" roles={roles} selected={policy.colour} steps={0} neutralBlack={false} toneAdjustment={false} onChange={role=>{if(role)update({colour:role});}}/>
   <PaletteTonePicker part="Header title" roles={roles} selected={policy.textColour} steps={0} neutralBlack={false} toneAdjustment={false} contrast={contrast.ink} contrastAgainst="header background" onChange={role=>{if(role)update({textColour:role});}}/>
   <SurfaceContrastSummary resolved={contrast}/>
  </fieldset>
  <FieldGrid>
   <FieldBox kind="select"><SimpleSelect label="Header border" value={policy.border??defaultPanelHeaderPolicy.border!} options={surfaceBorderEdges.map(value=>({value,label:value==='none'?'None':value==='both'?'Top and bottom':value==='all'?'All edges':value==='top'?'Top':'Bottom'}))} disabled={disabled} onValueChange={value=>{const border=surfaceBorderEdges.find(edge=>edge===value);if(border)update({border});}}/></FieldBox>
   <FieldBox kind="select"><SimpleSelect label="Header height" value={String(policy.height)} options={[{value:'content',label:'Content-based'},...spaces]} disabled={disabled} onValueChange={value=>update({height:value==='content'?'content':space(value)})}/></FieldBox>
   <FieldBox kind="select"><SimpleSelect label="Header title typography" value={policy.typography} options={headingVariants.map(value=>({value,label:value.replaceAll('-',' ')}))} disabled={disabled} onValueChange={value=>{const typography=headingVariants.find(role=>role===value);if(typography)update({typography});}}/></FieldBox>
   {(['paddingInline','paddingBlock','gap'] as const).map(key=><FieldBox key={key} kind="select"><SimpleSelect label={key==='paddingInline'?'Header horizontal padding':key==='paddingBlock'?'Header vertical padding':'Header title/control gap'} value={String(policy[key])} options={spaces} disabled={disabled} onValueChange={value=>update({[key]:space(value)})}/></FieldBox>)}
  </FieldGrid>
  <Text variant="helper">Border width, style and colour inherit the shared Border foundation. None is the default. Height is a minimum from the shared spacing scale, not a cap: wrapped titles and Close can grow taller. Title colour is contrast-protected against the selected background; the saved colour request is retained. Font metrics and spacing resolve from the selected design system.</Text>
  <Button variant="secondary" size="small" disabled={disabled} onClick={()=>change(defaultPanelHeaderPolicy)}>Restore shared header defaults</Button>
 </Flex></FieldsScope>;
}

/** Shared editor for each consuming surface's independent visibility selection. */
export function PanelHeaderVisibility({label,value,change,disabled=false}:{label:string;value:boolean|undefined;change:(visible:boolean)=>void;disabled?:boolean}){
 return <FieldsScope><FieldGrid><FieldBox kind="checkbox"><Checkbox label={label} checked={value??defaultPanelHeaderVisible} disabled={disabled} onChange={event=>change(event.target.checked)}/></FieldBox></FieldGrid><Text variant="helper">Appearance inherits Panel header under Spacing &amp; Surfaces. Hiding removes the whole header and its button. The accessible title remains; modal overlays provide Close in the footer.</Text></FieldsScope>;
}
