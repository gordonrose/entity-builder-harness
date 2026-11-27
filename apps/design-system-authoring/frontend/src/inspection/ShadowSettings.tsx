import {type ShadowPolicy} from '@kanbien/design-system';
import type {ColourRole} from '@kanbien/design-system/colour';
import {RoleTonePicker} from './SurfaceColourSettings';
export function ShadowSettings({policy,change,roles}:{policy:ShadowPolicy;change:(policy:ShadowPolicy)=>void;roles:Readonly<Record<ColourRole,string>>}){
 return <>
  {([['direction','Light direction',-1,1,.1],['softness','Softness',.5,2,.1],['strength','Strength',0,2,.1]] as const).map(([key,label,min,max,step])=><label key={key}>{label}<output>{policy[key]}</output><input aria-label={label} type="range" min={min} max={max} step={step} value={policy[key]} onChange={e=>change({...policy,[key]:Number(e.target.value)})}/></label>)}
  <label>Shadow colour mode<select value={policy.colourMode??'role'} onChange={e=>change({...policy,colourMode:e.target.value as 'role'|'surface-blend'})}><option value="surface-blend">Object + receiving surface</option><option value="role">Selected design colour</option></select></label>
  {policy.colourMode==='surface-blend'?<label>Object colour contribution<output>{Math.round((policy.objectMix??.5)*100)}% object</output><input aria-label="Object colour contribution" type="range" min="0" max="1" step=".05" value={policy.objectMix??.5} onChange={e=>change({...policy,objectMix:Number(e.target.value)})}/></label>:<details><summary>Shadow colour</summary><RoleTonePicker part="shadow" roles={roles} selected={policy.colour} steps={policy.colourSteps??0} onChange={(colour,colourSteps)=>change({...policy,colour,colourSteps})}/></details>}
  <label>Shadow darkness<output>{Math.round((policy.darkness??.62)*100)}%</output><input aria-label="Shadow darkness" type="range" min="0" max="1" step=".05" value={policy.darkness??.62} onChange={e=>change({...policy,darkness:Number(e.target.value)})}/></label>
  <p>Colour blends the object and its receiving surface in OKLab. Darkness and opacity are independent; this is an art-direction model, not physical simulation. Shadows are decorative, not required boundaries or focus indicators, so their translucent paint is not forced to 3:1.</p>
 </>;
}
