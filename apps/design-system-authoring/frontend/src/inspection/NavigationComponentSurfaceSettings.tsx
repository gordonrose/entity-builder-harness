import {Flex,Heading,Text,FieldsScope,SimpleSelect,controlSizeSelections,resolveSecondaryNavControlSize,defaultSurfaceMenuSpacing,resolveMenuSurfaceStyle,resolveNavigationSurfaceStyle,validateNavigationPolicy,type ControlSizeSelection,type NavigationPolicy,type MenuPolicy,type SurfaceStyleOverrides} from '@kanbien/design-system';
import {SurfaceStyleSettings} from './SurfaceStyleSettings';

export function NavigationComponentSurfaceSettings({component,policy,menu,change,disabled}:{component:'top'|'secondary';policy:NavigationPolicy;menu:MenuPolicy|undefined;change:(value:NavigationPolicy)=>void;disabled:boolean}){
 const initial=resolveNavigationSurfaceStyle(menu,policy,component),base=resolveMenuSurfaceStyle(menu??defaultSurfaceMenuSpacing);
 const set=(surface:SurfaceStyleOverrides)=>change(validateNavigationPolicy({...policy,[component]:{...policy[component],surface}}));
 return <Flex direction="column" wrap="nowrap" gap="contentGap">
  <Heading level={3}>Control sizing</Heading>
  <FieldsScope><SimpleSelect label="Control size" value={component==='secondary'?resolveSecondaryNavControlSize(policy.secondary):policy.top?.controlSize??'inherit'} disabled={disabled}
   options={controlSizeSelections.map(value=>({value,label:value==='inherit'?'Inherit shared control size':value[0]!.toUpperCase()+value.slice(1)}))}
   onValueChange={controlSize=>change(validateNavigationPolicy({...policy,[component]:{...policy[component],controlSize:controlSize as ControlSizeSelection}}))}/></FieldsScope>
  <Text variant="helper">Buttons, dropdowns and links use this size together, including text, padding and icons. Inherit follows the surrounding control size, or the selected design system’s default. Individual controls can still choose an explicit size.</Text>
  <Heading level={3}>Surface appearance</Heading>
  <Text variant="helper">Only overrides are saved. Properties left on inherit follow Menu surface. Existing saved appearances are represented by explicit overrides where needed.</Text>
  <SurfaceStyleSettings overrides={policy[component]?.surface??{}} inherited={base} effective={initial} change={set} disabled={disabled}/>
  {component==='top'&&<>
   <Heading level={3}>Appearance at the viewport edge</Heading>
   <Text variant="helper">Edge properties inherit the initial appearance unless overridden here. Placement and the scroll trigger stay in Navigation surface settings.</Text>
   <SurfaceStyleSettings overrides={policy.top?.edgeSurface??{}} inherited={initial} effective={resolveNavigationSurfaceStyle(menu,policy,'top','edge')} inheritLabel="initial appearance" disabled={disabled}
    change={edgeSurface=>change(validateNavigationPolicy({...policy,top:{...policy.top,edgeSurface}}))}/>
  </>}
 </Flex>;
}
