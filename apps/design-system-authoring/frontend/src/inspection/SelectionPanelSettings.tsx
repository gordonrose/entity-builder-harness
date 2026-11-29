import type {ReactNode} from 'react';
import {Button,Checkbox,FieldsScope,Flex,Heading,SimpleSelect,Text,defaultPanelHeaderVisible,defaultSidePanelPolicy,shellPanelWidths,surfaceToneRoles,resolveSelectionPanel,validateSelectionPanelOverrides,type SelectionPanelOverrides} from '@kanbien/design-system';
import {defaultPanelWidthLimits,panelHeightEditorLimits,mobilePanelWidthPercentRange} from '@kanbien/design-system-contracts/panel';
import type {ColourRole,HexColour} from '@kanbien/design-system/colour';
import {usePreviewSurfaces} from './usePreviewSurfaces';
import {PanelWidthSettings} from './PanelWidthSettings';
import {HeightLimitsSettings} from './HeightLimitsSettings';
import {SpacingChoice} from './SpacingSettings';
import {SurfaceColourSettings} from './SurfaceColourSettings';

/** Component overrides, never changes to the catalogue's own shared Side Panel. */
export function SelectionPanelSettings({value,change,roles}:{value:SelectionPanelOverrides|undefined;change:(value:SelectionPanelOverrides|undefined)=>void;roles:Readonly<Record<ColourRole,HexColour>>}){
 const surfaces=usePreviewSurfaces(),base=surfaces.policy.panel??defaultSidePanelPolicy;
 const effective=resolveSelectionPanel(base,value),own=value??{};
 const patch=(next:SelectionPanelOverrides)=>change(validateSelectionPanelOverrides({...own,...next}));
 const clear=(keys:readonly (keyof SelectionPanelOverrides)[])=>{
  const next={...own};for(const key of keys)delete next[key];
  change(Object.keys(next).length?validateSelectionPanelOverrides(next):undefined);
 };
 const source=(key:keyof SelectionPanelOverrides,label:string,initial:SelectionPanelOverrides,editor:ReactNode)=>
  <section key={key}><Heading level={4}>{label}</Heading><SimpleSelect label={label+' source'} value={Object.hasOwn(own,key)?'override':'inherit'} options={[{value:'inherit',label:'Inherit shared Side Panel'},{value:'override',label:'Override for selection panel'}]} onValueChange={choice=>choice==='inherit'?clear([key]):patch(initial)}/>{Object.hasOwn(own,key)&&editor}</section>;
 return <FieldsScope><Flex direction="column" wrap="nowrap" gap="contentGap">
  <Heading level={3}>Selection panel</Heading>
  <Text>Inherits Side Panel under Spacing &amp; Surfaces. Only overrides here are saved for the multi-select panel. It remains a modal picker inside the preview; the catalogue settings panel is not changed.</Text>
  {source('width','Selection panel width',{width:effective.width},<SimpleSelect label="Selection panel width" value={effective.width} options={shellPanelWidths.map(value=>({value,label:value}))} onValueChange={value=>{const width=shellPanelWidths.find(width=>width===value);if(width)patch({width});}}/>)}
  {source('widthLimits','Selection panel width limits',{widthLimits:effective.widthLimits??defaultPanelWidthLimits},<PanelWidthSettings value={effective.widthLimits} showRemainingPageMinimum={false} change={widthLimits=>patch({widthLimits})}/>)}
  {source('side','Selection panel side',{side:effective.side},<SimpleSelect label="Selection panel side" value={effective.side} options={[{value:'start',label:'Start'},{value:'end',label:'End'}]} onValueChange={side=>patch({side:side as 'start'|'end'})}/>)}
  {source('heightLimits','Selection panel height',{heightLimits:panelHeightEditorLimits(effective)},<HeightLimitsSettings value={panelHeightEditorLimits(effective)} change={heightLimits=>patch({heightLimits})}/>)}
  {source('showHeader','Selection panel header',{showHeader:effective.showHeader??defaultPanelHeaderVisible},<Checkbox label="Show selection panel header" checked={effective.showHeader??defaultPanelHeaderVisible} onChange={event=>patch({showHeader:event.currentTarget.checked})}/>)}
  <Text variant="helper">Header appearance inherits the shared Panel header. Options, row colours and search use the shared dropdown settings below.</Text>
  {source('mobile','Selection panel mobile behaviour',{mobile:{mode:effective.mobile!.mode as 'side-overlay'|'fullscreen-overlay',...(effective.mobile?.widthPercent===undefined?{}:{widthPercent:effective.mobile.widthPercent})}},<SimpleSelect label="Selection panel mobile behaviour" value={effective.mobile!.mode} options={[{value:'side-overlay',label:'Side overlay'},{value:'fullscreen-overlay',label:'Fullscreen overlay'}]} onValueChange={mode=>patch({mobile:{mode:mode as 'side-overlay'|'fullscreen-overlay'}})}/>)}
  {own.mobile?.mode==='side-overlay'&&<>
   <Checkbox label="Override selection panel mobile width" checked={own.mobile.widthPercent!==undefined} onChange={event=>{const {widthPercent,...mobile}=own.mobile!;void widthPercent;patch({mobile:event.currentTarget.checked?{...mobile,widthPercent:mobilePanelWidthPercentRange.minimum}:mobile});}}/>
   {own.mobile.widthPercent!==undefined&&<SimpleSelect label="Selection panel mobile width" value={String(own.mobile.widthPercent)} options={Array.from({length:mobilePanelWidthPercentRange.maximum-mobilePanelWidthPercentRange.minimum+1},(_,i)=>{const value=mobilePanelWidthPercentRange.minimum+i;return {value:String(value),label:value+'%'};})} onValueChange={value=>patch({mobile:{mode:'side-overlay',widthPercent:Number(value)}})}/>}
   <Text variant="helper">Without a mobile width override, the panel uses its normal fraction. The percentage choices inherit the shared Side Panel bounds and respect its minimum width.</Text>
  </>}
  {(['padding','gap'] as const).map(key=>source(key,key==='padding'?'Selection panel padding':'Selection panel content gap',{[key]:effective[key]},<SpacingChoice label={key==='padding'?'Selection panel padding':'Selection panel content gap'} value={effective[key]} change={value=>patch({[key]:value})}/>))}
  <section><Heading level={4}>Selection panel background</Heading><SimpleSelect label="Selection panel background source" value={own.colour!==undefined||own.tone!==undefined||own.toneSteps!==undefined?'override':'inherit'} options={[{value:'inherit',label:'Inherit shared Side Panel'},{value:'override',label:'Override for selection panel'}]} onValueChange={choice=>choice==='inherit'?clear(['colour','tone','toneSteps']):patch({colour:effective.colour??surfaceToneRoles[effective.tone][0],toneSteps:effective.toneSteps??0})}/>
   {(own.colour!==undefined||own.tone!==undefined||own.toneSteps!==undefined)&&<SurfaceColourSettings part="Selection panel background" policy={effective} roles={roles} change={next=>{const without={...own};delete without.colour;delete without.toneSteps;change(validateSelectionPanelOverrides({...without,...(next.colour?{colour:next.colour}:{}),...(next.toneSteps===undefined?{}:{toneSteps:next.toneSteps})}));}}/>}
  </section>
  <Button variant="secondary" disabled={!value} onClick={()=>change(undefined)}>Inherit all shared panel settings</Button>
 </Flex></FieldsScope>;
}
