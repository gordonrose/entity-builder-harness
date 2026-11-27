import {useState} from 'react';
import {FieldsScope,FieldGrid,FieldBox,SimpleSelect,Checkbox,Button,Heading,Text,spacingRoles,spacingRoleDefinitions,spaceMultipliers,shadowPresets,surfaceBorderEdges,surfaceCornerSources,surfaceWidthSources,surfaceTransparencyRange,navigationAppearance,validateNavigationSurfacePolicy,barEdges,barMovements,scrollTriggerKinds,motionDurations,motionEasings,motionDurationRange,validateMotionPolicy,type SurfaceAppearance,type NavigationSurfacePolicy,type MotionPolicy,type SpaceValue} from '@kanbien/design-system';
import type {ColourRole} from '@kanbien/design-system/colour';
import {RoleTonePicker} from './SurfaceColourSettings';
import {FoundationNumberField} from './FoundationNumberField';
import {defaultScrollTrigger} from '@kanbien/design-system-contracts/foundations';
import {surfaceWidthReferences,defaultSurfaceWidthReference,navigationWithMovement,barReservationsForMovement} from '@kanbien/design-system';

const spacingOptions=[...spacingRoles.map(value=>({value,label:'Shared '+spacingRoleDefinitions[value].label.toLowerCase()})),...spaceMultipliers.map((_,value)=>({value:String(value),label:'Step '+value}))];
const space=(value:string):SpaceValue=>spacingRoles.find(role=>role===value)??Number(value) as SpaceValue;
const labels:Record<string,string>={flow:'Move with page content',sticky:'Stick when the edge is reached',pinned:'Remain pinned to the viewport',none:'None',initial:'Reserve the initial size',current:'Reserve the current size',distance:'After a chosen scroll distance','initial-bar-passed':'After the original bar passes the edge','viewport-edge':'When the surface edge reaches the viewport edge',top:'Top',bottom:'Bottom',both:'Top and bottom',all:'All edges',full:'Available width',reading:'Shared reading width',wide:'Shared wide width',shared:'Use shared surface radius',square:'Square',primary:'Primary',instant:'Instant',short:'Short',standard:'Standard',long:'Long','ease-out':'Ease out',ease:'Ease',linear:'Linear'};
export function NavigationSurfaceSettings({value,change,motion,changeMotion,roles,disabled=false}:{value:NavigationSurfacePolicy;change:(value:NavigationSurfacePolicy)=>void;motion:MotionPolicy;changeMotion:(value:MotionPolicy)=>void;roles:Readonly<Record<ColourRole,string>>;disabled?:boolean}){
 const [editing,setEditing]=useState<'initial'|'scrolled'>('initial'),appearance=navigationAppearance(value,editing==='scrolled');
 const edgeDriven=value.scroll.trigger.kind==='viewport-edge',secondLabel=edgeDriven?'Edge':'After scrolling';
 const update=(patch:Partial<NavigationSurfacePolicy>)=>{if(!disabled)change(validateNavigationSurfacePolicy({...value,...patch}));};
 const appearancePatch=(patch:Partial<SurfaceAppearance>)=>{
  if(editing==='initial'){update({initial:{...value.initial,...patch}});return;}
  const scrolled={...value.scrolled,...patch};
  for(const key of Object.keys(patch) as (keyof SurfaceAppearance)[]){const initial=key==='widthReference'?value.initial.widthReference??defaultSurfaceWidthReference:value.initial[key];if(patch[key]===initial)delete scrolled[key];}
  update({scrolled});
 };
 const appearanceChange=<K extends keyof SurfaceAppearance>(key:K,next:SurfaceAppearance[K])=>appearancePatch({[key]:next});
 const select=(label:string,current:string,values:readonly string[],onChange:(value:string)=>void)=><FieldBox kind="select"><SimpleSelect label={label} value={current} options={values.map(value=>({value,label:labels[value]??value}))} disabled={disabled} onValueChange={onChange}/></FieldBox>;
 const spacing=(key:'outerInline'|'outerBlock'|'paddingInline'|'paddingBlock',label:string)=><FieldBox kind="select"><SimpleSelect label={label} value={String(appearance[key])} options={spacingOptions} disabled={disabled} onValueChange={next=>appearanceChange(key,space(next))}/></FieldBox>;
 return <>
  <Text>Only the surface is being authored here. Menu items and their behaviour are not part of these settings.</Text>
  <Text variant="helper">These appearance controls configure the generic Navigation surface preview. The Top nav component has its own inherited/override appearance under Navigation → Top nav; it still uses this surface's placement, width and scrolling behavior.</Text>
  <FieldsScope><FieldGrid><FieldBox kind="select"><SimpleSelect label="Appearance being edited" value={editing} options={[{value:'initial',label:'Initial'},{value:'scrolled',label:secondLabel}]} onValueChange={next=>setEditing(next as typeof editing)}/></FieldBox></FieldGrid></FieldsScope>
  {editing==='scrolled'&&<><Text variant="helper">{secondLabel} settings inherit the initial appearance unless overridden. Choosing its initial value removes an override.</Text><Button variant="secondary" disabled={disabled||!Object.keys(value.scrolled??{}).length} onClick={()=>update({scrolled:{}})}>Clear {secondLabel.toLowerCase()} overrides</Button></>}
  <Heading level={3}>Background</Heading>
  <RoleTonePicker part="Navigation surface" roles={roles} selected={appearance.colour} steps={appearance.toneSteps} onChange={(colour,toneSteps)=>appearancePatch({colour,toneSteps})}/>
  <FieldsScope><FieldGrid><FieldBox kind="text"><FoundationNumberField label="Background transparency (%)" value={appearance.transparency} minimum={surfaceTransparencyRange.minimum} maximum={surfaceTransparencyRange.maximum} disabled={disabled} change={next=>appearanceChange('transparency',next)}/></FieldBox></FieldGrid></FieldsScope>
  <Text variant="helper">0% is solid; 100% is fully transparent. Contents stay fully visible. With transparency, readability also depends on the page beneath it.</Text>
  <Heading level={3}>Spacing and width</Heading><FieldsScope><FieldGrid>
   {spacing('outerInline','Space from left and right edges')}{spacing('outerBlock','Space from top or bottom edge')}
   <FieldBox kind="select"><SimpleSelect label="Width relative to" value={appearance.widthReference??defaultSurfaceWidthReference} options={surfaceWidthReferences.map(value=>({value,label:value==='container'?'Containing area':'Viewport'}))} disabled={disabled} onValueChange={next=>appearanceChange('widthReference',next as SurfaceAppearance['widthReference'])}/></FieldBox>
   {select('Maximum width',appearance.maxWidth,surfaceWidthSources,next=>appearanceChange('maxWidth',next as SurfaceAppearance['maxWidth']))}
   {spacing('paddingInline','Internal horizontal padding')}{spacing('paddingBlock','Internal vertical padding')}
  </FieldGrid></FieldsScope><Text variant="helper">For an edge-to-edge bar, edit {secondLabel} and choose Viewport, Available width and exterior spacing Step 0. Reading/wide limits still cap the width when selected.</Text>
  <Heading level={3}>Edges and shadow</Heading><FieldsScope><FieldGrid>
   {select('Corners',appearance.radius,surfaceCornerSources,next=>appearanceChange('radius',next as SurfaceAppearance['radius']))}
   {select('Border edges',appearance.border,surfaceBorderEdges,next=>appearanceChange('border',next as SurfaceAppearance['border']))}
   {select('Shadow',appearance.shadow,shadowPresets,next=>appearanceChange('shadow',next as SurfaceAppearance['shadow']))}
  </FieldGrid></FieldsScope><Text variant="helper">Border width/style/colour, shared corner radius and lighting are inherited from the design system. Height follows content and the selected padding.</Text>
  <Heading level={3}>Placement and content space</Heading><FieldsScope><FieldGrid>
   {select('Viewport edge',value.layout.edge,barEdges,next=>update({layout:{...value.layout,edge:next as typeof value.layout.edge}}))}
   <FieldBox kind="select"><SimpleSelect label="Movement" value={value.layout.movement} options={barMovements.map(value=>({value,label:value==='sticky'?'Scroll with the page, then attach at the edge':labels[value]!}))} disabled={disabled} onValueChange={next=>update(navigationWithMovement(value,next as typeof value.layout.movement))}/></FieldBox>
   {select('Space reserved for content',value.layout.reservation,barReservationsForMovement(value.layout.movement),next=>update({layout:{...value.layout,reservation:next as typeof value.layout.reservation}}))}
  </FieldGrid></FieldsScope>
  <Heading level={3}>Appearance transition</Heading><FieldsScope><FieldGrid>
   <FieldBox kind="checkbox"><Checkbox label={'Enable '+secondLabel.toLowerCase()+' appearance'} checked={value.scroll.enabled} disabled={disabled} onChange={event=>update({scroll:{...value.scroll,enabled:event.target.checked}})}/></FieldBox>
   {select('Change appearance',value.scroll.trigger.kind,scrollTriggerKinds,next=>update({scroll:{...value.scroll,trigger:next==='distance'?(value.scroll.trigger.kind==='distance'?value.scroll.trigger:defaultScrollTrigger):{kind:next as 'initial-bar-passed'|'viewport-edge'}}}))}
   {value.scroll.trigger.kind==='distance'&&<FieldBox kind="select"><SimpleSelect label="Scroll distance" value={String(value.scroll.trigger.distance)} options={spacingOptions} disabled={disabled} onValueChange={next=>update({scroll:{...value.scroll,trigger:{kind:'distance',distance:space(next)}}})}/></FieldBox>}
  </FieldGrid></FieldsScope><Text variant="helper">The original top edge is used for a top bar, and original bottom edge for a bottom bar. Reaching or passing that viewport edge selects the after-scroll appearance. Shrinking does not move the trigger.</Text>
  <Heading level={3}>Transition</Heading><FieldsScope><FieldGrid>
   <FieldBox kind="checkbox"><Checkbox label="Animate appearance changes" checked={value.transition.enabled} disabled={disabled} onChange={event=>update({transition:{...value.transition,enabled:event.target.checked}})}/></FieldBox>
   {select('Shared duration',value.transition.duration,motionDurations,next=>update({transition:{...value.transition,duration:next as typeof value.transition.duration}}))}
   {select('Easing',value.transition.easing,motionEasings,next=>update({transition:{...value.transition,easing:next as typeof value.transition.easing}}))}
  </FieldGrid></FieldsScope><Text variant="helper">Animation is suppressed when the viewer requests reduced motion.</Text>
  <details><summary>Shared motion duration settings</summary><Text variant="helper">These values belong to the shared motion foundation, not this individual bar. Changing them updates every consumer of that duration.</Text><FieldsScope><FieldGrid>{motionDurations.filter(name=>name!=='instant').map(name=><FieldBox key={name} kind="text"><FoundationNumberField label={labels[name]+' duration (ms)'} value={motion.durations[name]} minimum={motionDurationRange.minimum} maximum={motionDurationRange.maximum} disabled={disabled} change={next=>changeMotion(validateMotionPolicy({durations:{...motion.durations,[name]:next}}))}/></FieldBox>)}</FieldGrid></FieldsScope></details>
 </>;
}
