import {Button,Surface,SurfacesScope,Flex,Heading,Text,layoutBreakpoints,spacingRoles,spacingRoleDefinitions,spaceMultipliers,type SurfacesPolicy,type LayoutPrimitivesPolicy,type SpacingRole,type Responsive,type SpaceStep,type SpaceValue} from '@kanbien/design-system';
export function SpacingChoice({label,value,change}:{label:string;value:SpaceValue;change:(value:SpaceValue)=>void}){
 return <div className="spacing-choice">
  <label>{label} source<select aria-label={label+' source'} value={typeof value==='number'?'step':value} onChange={e=>change(e.target.value==='step'?(typeof value==='number'?value:spacingRoleDefinitions[value].step):e.target.value as SpacingRole)}>
   <option value="step">Explicit step (override)</option>{spacingRoles.map(role=><option key={role} value={role}>Use {spacingRoleDefinitions[role].label.toLowerCase()}</option>)}
  </select></label>
  {typeof value==='number'&&<label>{label}<output>Step {value}</output><input aria-label={label} type="range" min="0" max="9" step="1" value={value} onChange={e=>change(Number(e.target.value) as SpaceStep)}/></label>}
 </div>;
}
export function SpacingSettings({policy,change}:{policy:LayoutPrimitivesPolicy;change:(policy:LayoutPrimitivesPolicy)=>void}){
 const setRole=(role:SpacingRole,value:Responsive<SpaceStep>|undefined)=>{
  const roles={...policy.roles};if(value===undefined)delete roles[role];else roles[role]=value;
  change({...policy,roles});
 };
 const options=spaceMultipliers.map((n,i)=><option key={i} value={i}>Step {i} · {Number((n*policy.spaceUnit*policy.scaling).toFixed(4))}rem</option>);
 return <div className="spacing-settings">
  <p>The scale defines available distances. Roles give those distances a reusable purpose; components can follow a role or keep an explicit step.</p>
  <details open><summary>Scale</summary>
   <label>Spacing unit<output>{policy.spaceUnit}rem</output><input aria-label="Spacing unit" type="range" min=".125" max=".5" step=".025" value={policy.spaceUnit} onChange={e=>change({...policy,spaceUnit:Number(e.target.value)})}/></label>
   <label>Spacing scaling<output>{policy.scaling}×</output><input aria-label="Spacing scaling" type="range" min=".85" max="1.25" step=".05" value={policy.scaling} onChange={e=>change({...policy,scaling:Number(e.target.value)})}/></label>
   <ol className="surface-spacing-scale">{spaceMultipliers.map((n,i)=><li key={i}>Step {i}: {Number((n*policy.spaceUnit*policy.scaling).toFixed(4))}rem</li>)}</ol>
  </details>
  <details open><summary>Spacing roles</summary>
   {spacingRoles.map(role=>{
    const definition=spacingRoleDefinitions[role],value=policy.roles?.[role]??definition.step,values=typeof value==='number'?{initial:value}:value;
    return <details className="spacing-role-setting" key={role}><summary>{definition.label}</summary><p>{definition.description}</p>
     <label>{definition.label} step<select aria-label={definition.label+' step'} value={values.initial} onChange={e=>setRole(role,typeof value==='number'?Number(e.target.value) as SpaceStep:{...value,initial:Number(e.target.value) as SpaceStep})}>{options}</select></label>
     <details><summary>Responsive overrides</summary>{Object.entries(layoutBreakpoints).filter(([point])=>point!=='initial').map(([point,min])=><label key={point}>{definition.label} at {point} ({min}rem+)<select aria-label={definition.label+' at '+point} value={(values as Partial<Record<string,SpaceStep>>)[point]??'inherit'} onChange={e=>{const next:Record<string,SpaceStep>={...values};if(e.target.value==='inherit')delete next[point];else next[point]=Number(e.target.value) as SpaceStep;setRole(role,next as {initial:SpaceStep});}}><option value="inherit">Use preceding breakpoint</option>{options}</select></label>)}</details>
     <Button variant="secondary" size="small" onClick={()=>setRole(role,undefined)}>Use default {definition.label.toLowerCase()}</Button>
    </details>;
   })}
  </details>
  <p>Live here until Save to design. Explicit component steps remain overrides; changing a role does not replace them. Typography keeps its font sizes and line heights.</p>
 </div>;
}
/** Explicitly role-bound recipe: it demonstrates roles even when the saved card retains numeric overrides. */
export function SpacingRoleSpecimen({policy}:{policy:SurfacesPolicy}){
 return <SurfacesScope policy={{...policy,card:{...policy.card,padding:'surfaceInset',gap:'contentGap'}}}>
  <Flex direction="column" gap="sectionGap" className="spacing-role-demo" role="group" aria-label="Spacing roles preview">
   <Surface as="section" className="spacing-role-card" aria-labelledby="spacing-role-title">
    <Heading level={2} id="spacing-role-title">Room inside, rhythm between.</Heading>
    <Text>This card follows Surface inset and Content gap. Its surrounding stack follows Section gap.</Text>
    <Flex gap="controlGap" className="spacing-role-controls"><Button variant="secondary">First action</Button><Button variant="secondary">Second action</Button></Flex>
   </Surface>
   <Flex direction="column" gap="captionGap" className="spacing-role-caption">
    <Surface><Text>A second surface, with a separate caption.</Text></Surface>
    <Text variant="caption">Caption gap separates this text from its surface. Explicit card overrides elsewhere stay unchanged.</Text>
   </Flex>
  </Flex>
 </SurfacesScope>;
}
