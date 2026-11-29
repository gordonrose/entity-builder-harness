import {FieldsScope,FieldGrid,FieldBox,SimpleSelect,Text} from '@kanbien/design-system';
import {panelWidthLimitChoices,panelWidthLimitBounds,resolvePanelWidthLimits,type PanelWidthLimits} from '@kanbien/design-system-contracts/panel';

/** One editor for the common shape; each caller saves only its own surface. */
export function PanelWidthSettings({value,change,disabled=false,showRemainingPageMinimum=true}:{value:PanelWidthLimits|undefined;change:(value:PanelWidthLimits)=>void;disabled?:boolean;showRemainingPageMinimum?:boolean}){
 const limits=resolvePanelWidthLimits(value);
 const choice=(key:keyof PanelWidthLimits,label:string)=><FieldBox kind="select"><SimpleSelect label={label} value={String(limits[key])} disabled={disabled}
  options={panelWidthLimitChoices[key].map(value=>({value:String(value),label:value===panelWidthLimitBounds[key].minimum?'None':value+' rem'}))}
  onValueChange={value=>{const selected=panelWidthLimitChoices[key].find(choice=>String(choice)===value);if(selected!==undefined)change({...limits,[key]:selected});}}/></FieldBox>;
 return <FieldsScope><FieldGrid>{choice('minimum','Minimum surface width')}{showRemainingPageMinimum&&choice('mainMinimum','Minimum remaining page width')}</FieldGrid>
  <Text variant="helper">No surface minimum is imposed by default. Docked content stacks when an explicit minimum cannot fit; overlays honour the surface minimum within their available width. These settings belong to this surface only.</Text>
 </FieldsScope>;
}
