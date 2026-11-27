import {Button,FieldsScope,FieldGrid,FieldBox,Flex,SimpleSelect,Text,allocationUnits,spacingRoles,spacingRoleDefinitions,spaceMultipliers,defaultNavigationPolicy,validateNavigationPolicy,type NavigationPolicy,type SpaceValue} from '@kanbien/design-system';

export function SecondaryNavSettings({policy,change,disabled}:{policy:NavigationPolicy;change:(value:NavigationPolicy)=>void;disabled:boolean}){
 const sizing=policy.secondary;
 const patch=(value:Partial<NavigationPolicy['secondary']>)=>change(validateNavigationPolicy({...policy,secondary:{...sizing,...value}}));
 return <FieldsScope><Flex direction="column" wrap="nowrap" gap="controlGap">
  <FieldGrid><FieldBox kind="select"><SimpleSelect label="Column size source" value={sizing.unit} disabled={disabled}
   options={allocationUnits.map(value=>({value,label:value==='control'?'Shared control height':value.startsWith('action-')?'Legacy shared '+value.slice(7)+' button height':spacingRoleDefinitions[value as keyof typeof spacingRoleDefinitions].label}))}
   onValueChange={value=>patch({unit:value as typeof sizing.unit})}/></FieldBox></FieldGrid>
  <Text variant="helper">Shared control height follows Control size below. Older button-height sources also follow it, using their named size until overridden. Spacing sources remain separate column choices. Button text and minimum touch sizes can require a larger column.</Text>
  <FieldGrid><FieldBox kind="select"><SimpleSelect label="Item gap source" value={typeof sizing.gap==='number'?'step':sizing.gap} disabled={disabled}
   options={[...spacingRoles.map(value=>({value,label:'Use '+spacingRoleDefinitions[value].label.toLowerCase()})),{value:'step',label:'Explicit spacing step'}]}
   onValueChange={value=>patch({gap:value==='step'?(typeof sizing.gap==='number'?sizing.gap:spacingRoleDefinitions[sizing.gap].step):value as SpaceValue})}/></FieldBox></FieldGrid>
  {typeof sizing.gap==='number'&&<FieldGrid><FieldBox kind="select"><SimpleSelect label="Item gap step" value={String(sizing.gap)} disabled={disabled}
   options={spaceMultipliers.map((multiple,index)=>({value:String(index),label:'Step '+index+' · '+multiple+' spacing units'}))}
   onValueChange={value=>patch({gap:Number(value) as SpaceValue})}/></FieldBox></FieldGrid>}
  <Text variant="helper">Surface appearance is configured separately below. The app supplies its content and column assignments. Empty columns disappear before occupied columns shrink.</Text>
  <Button variant="secondary" size="small" disabled={disabled} onClick={()=>change({...policy,secondary:defaultNavigationPolicy.secondary})}>Restore shared defaults</Button>
  <Text variant="helper">Changes affect the preview and the live secondary row immediately. Save, then Publish to make them available to consuming apps.</Text>
 </Flex></FieldsScope>;
}
