import {PanelHeaderVisibility} from './PanelHeaderSettings';
import {FieldsScope,FieldGrid,FieldBox,SimpleSelect,Heading,Text,shellPanelWidths,mobilePanelModes,sideMenuScrollModes,sideMenuScrollbars,validateSideMenuPanelPolicy,type SideMenuPanelPolicy} from '@kanbien/design-system';
import {panelSides,panelModes,mobilePanelWidthPercentRange,panelHeightEditorLimits} from '@kanbien/design-system-contracts/panel';
import type {ColourRole} from '@kanbien/design-system/colour';
import {SurfaceColourSettings} from './SurfaceColourSettings';
import {PanelWidthSettings} from './PanelWidthSettings';
import {HeightLimitsSettings} from './HeightLimitsSettings';

function Choice<Value extends string>({label,value,values,labels,disabled,change}:{label:string;value:Value;values:readonly Value[];labels?:Partial<Record<Value,string>>;disabled:boolean;change:(value:Value)=>void}){
 return <FieldBox kind="select"><SimpleSelect label={label} value={value} disabled={disabled}
  options={values.map(value=>({value,label:labels?.[value]??value}))}
  onValueChange={next=>{const value=values.find(value=>value===next);if(value!==undefined)change(value);}}/></FieldBox>;
}

const mobileModes=['default',...mobilePanelModes] as const;
const widthPercentages=['default',...Array.from({length:mobilePanelWidthPercentRange.maximum-mobilePanelWidthPercentRange.minimum+1},(_,index)=>String(index+mobilePanelWidthPercentRange.minimum))];

/** Menu construction stays shared; its container selects a governed colour role. */
export function SideMenuPanelSettings({policy,change,roles,disabled=false}:{policy:SideMenuPanelPolicy;change:(value:SideMenuPanelPolicy)=>void;roles:Readonly<Record<ColourRole,string>>;disabled?:boolean}){
 const patch=(value:Partial<SideMenuPanelPolicy>)=>change(validateSideMenuPanelPolicy({...policy,...value}));
 const mobile=policy.mobile;
 return <FieldsScope>
  <PanelHeaderVisibility label="Show side menu panel header" value={policy.showHeader} change={showHeader=>patch({showHeader})} disabled={disabled}/>
  <Heading level={3}>Panel colour</Heading>
  {disabled?<Text variant="helper">Colour editing is available when the design system is ready.</Text>:<SurfaceColourSettings part="Side menu panel" policy={{...policy,tone:'raised' as const}} roles={roles} change={({tone,...settings})=>{void tone;change(validateSideMenuPanelPolicy(settings));}}/>}
  <FieldGrid aria-label="Side menu panel settings">
   <Choice label="Side menu width" value={policy.width} values={shellPanelWidths} disabled={disabled} change={width=>patch({width})}/>
   <Choice label="Side menu placement" value={policy.side} values={panelSides} labels={{start:'Start (left in LTR)',end:'End (right in LTR)'}} disabled={disabled} change={side=>patch({side})}/>
   <Choice label="Side menu mode" value={policy.mode} values={panelModes} labels={{docked:'Docked / squeeze','overlay-nonmodal':'Overlay / non-modal',overlay:'Modal overlay'}} disabled={disabled} change={mode=>patch({mode})}/>
   <Choice label="Menu scrolling" value={policy.scrolling} values={sideMenuScrollModes} labels={{auto:'Scroll when needed',always:'Always reserve a scroll track'}} disabled={disabled} change={scrolling=>patch({scrolling})}/>
   <Choice label="Menu scrollbar" value={policy.scrollbar} values={sideMenuScrollbars} labels={{major:'Major scrollbar',minor:'Minor scrollbar'}} disabled={disabled} change={scrollbar=>patch({scrollbar})}/>
  </FieldGrid>
  <PanelWidthSettings value={policy.widthLimits} disabled={disabled} change={widthLimits=>patch({widthLimits})}/>
  <HeightLimitsSettings value={panelHeightEditorLimits(policy)} disabled={disabled} change={heightLimits=>patch({heightLimits})}/>
  {!policy.heightLimits&&(policy.height||policy.mobile?.height)&&<Text variant="helper">Existing saved height rules remain active until you change these limits. New selections replace those legacy fields on Save.</Text>}
  <Heading level={3}>Mobile behaviour</Heading>
  <FieldGrid aria-label="Side menu mobile settings">
   <Choice label="Mobile menu presentation" value={mobile?.mode??'default'} values={mobileModes} labels={{default:'Standard responsive layout','top-push':'Top panel / push page down','side-overlay':'Modal side overlay','fullscreen-overlay':'Modal full-screen overlay'}} disabled={disabled} change={mode=>{
    if(mode==='default'){const {mobile,...rest}=policy;void mobile;change(validateSideMenuPanelPolicy({...rest,heightLimits:panelHeightEditorLimits(policy)}));return;}
    patch({heightLimits:panelHeightEditorLimits(policy),mobile:{mode,...(mode==='side-overlay'&&mobile?.widthPercent!==undefined?{widthPercent:mobile.widthPercent}:{})}});
   }}/>
   {mobile?.mode==='side-overlay'&&<Choice label="Mobile menu width" value={mobile.widthPercent===undefined?'default':String(mobile.widthPercent)} values={widthPercentages} labels={{...Object.fromEntries(widthPercentages.filter(value=>value!=='default').map(value=>[value,value+'% of viewport'])),default:'Use standard width'}} disabled={disabled} change={value=>{
    const {widthPercent,...rest}=mobile;void widthPercent;
    patch({mobile:value==='default'?rest:{...rest,widthPercent:Number(value)}});
   }}/>}
  </FieldGrid>
  <Text variant="helper">Overlay menus retain shared Close, Escape and focus handling. Scrollbar visibility also follows browser and operating-system preferences.</Text>
 </FieldsScope>;
}
