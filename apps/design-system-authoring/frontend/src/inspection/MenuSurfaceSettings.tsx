import {FieldsScope,FieldGrid,FieldBox,SimpleSelect,Checkbox,Heading,Text,headingVariants,spacingRoles,spacingRoleDefinitions,spaceMultipliers,defaultMenuHeader,defaultMenuSections,validateMenuPolicy,resolveMenuSurfaceStyle,menuAppearanceKeys,type MenuPolicy,type HeadingVariant,type SpaceValue} from '@kanbien/design-system';
import {SurfaceStyleSettings} from './SurfaceStyleSettings';

const spacingOptions=[...spacingRoles.map(role=>({value:role,label:'Use '+spacingRoleDefinitions[role].label.toLowerCase()})),...spaceMultipliers.map((_,index)=>({value:String(index),label:'Explicit step '+index}))];
const typographyOptions=headingVariants.map(value=>({value,label:value.replaceAll('-',' ').replace(/^./,text=>text.toUpperCase())}));

/** All controls consume the selected design's fields; values use shared admission. */
export function MenuSurfaceSettings({policy,change,disabled=false}:{policy:MenuPolicy;change:(policy:MenuPolicy)=>void;disabled?:boolean}){
 const header=policy.header??defaultMenuHeader,sections=policy.sections??defaultMenuSections;
 const {appearance:unused,...inheritedMenu}=policy;void unused;
 const update=(value:Partial<MenuPolicy>)=>change(validateMenuPolicy({...policy,...value}));
 const spacing=(key:'padding'|'gap',label:string)=><FieldBox kind="select"><SimpleSelect label={label} value={String(policy[key])} options={spacingOptions} disabled={disabled} onValueChange={value=>{
  const resolved=spacingRoles.find(role=>role===value)??Number(value) as SpaceValue;
  update({[key]:resolved});
 }}/></FieldBox>;
 const typography=(label:string,value:HeadingVariant,change:(value:HeadingVariant)=>void,hidden:boolean)=><FieldBox kind="select"><SimpleSelect label={label} value={value} options={typographyOptions} disabled={disabled||hidden} onValueChange={value=>{const role=headingVariants.find(role=>role===value);if(role)change(role);}}/></FieldBox>;
 return <FieldsScope>
  <Text variant="helper">Components inherit these shared menu settings unless they have their own governed overrides. App code supplies the titles and items; this design system supplies their presentation. Standalone menu headers use the settings below. Side menu panel headers instead inherit Panel header; their scrolling pinning still follows the menu setting.</Text>
  <FieldGrid><FieldBox kind="checkbox"><Checkbox label="Show menu border" checked={policy.border??false} disabled={disabled} onChange={event=>update({border:event.target.checked})}/></FieldBox></FieldGrid>
  <Text variant="helper">Off by default. When enabled, the border uses this design system’s shared surface border width, style and colour.</Text>
  <Heading level={3}>Spacing</Heading><FieldGrid>{spacing('padding','Menu padding')}{spacing('gap','Menu content gap')}</FieldGrid>
  <Heading level={3}>Surface appearance</Heading>
  <SurfaceStyleSettings overrides={policy.appearance??{}} inherited={resolveMenuSurfaceStyle(inheritedMenu)} effective={resolveMenuSurfaceStyle(policy)} keys={menuAppearanceKeys} inheritLabel="shared defaults" disabled={disabled}
   change={appearance=>update({appearance})}/>
  <Heading level={3}>Menu header</Heading><FieldGrid>
   <FieldBox kind="checkbox"><Checkbox label="Show menu header" checked={header.visible} disabled={disabled} onChange={event=>update({header:{...header,visible:event.target.checked}})}/></FieldBox>
   <FieldBox kind="checkbox"><Checkbox label="Keep menu header visible while scrolling" checked={header.sticky} disabled={disabled||!header.visible} onChange={event=>update({header:{...header,sticky:event.target.checked}})}/></FieldBox>
   {typography('Menu header typography',header.typography,typography=>update({header:{...header,typography}}),!header.visible)}
  </FieldGrid>
  <Heading level={3}>Section headers</Heading><FieldGrid>
   <FieldBox kind="checkbox"><Checkbox label="Show section headers" checked={sections.visible} disabled={disabled} onChange={event=>update({sections:{...sections,visible:event.target.checked,collapsible:event.target.checked&&sections.collapsible}})}/></FieldBox>
   <FieldBox kind="checkbox"><Checkbox label="Keep section header visible while scrolling" checked={sections.sticky} disabled={disabled||!sections.visible} onChange={event=>update({sections:{...sections,sticky:event.target.checked}})}/></FieldBox>
   <FieldBox kind="checkbox"><Checkbox label="Allow sections to collapse and expand" checked={sections.collapsible} disabled={disabled||!sections.visible} onChange={event=>update({sections:{...sections,collapsible:event.target.checked}})}/></FieldBox>
   {typography('Section header typography',sections.typography,typography=>update({sections:{...sections,typography}}),!sections.visible)}
  </FieldGrid>
  <Text variant="helper">Typography roles supply font, size, weight and line height from this design system. Hidden section headers keep all items expanded. Hiding a menu title does not remove its accessible name or an overlay’s Close button.</Text>
 </FieldsScope>;
}
