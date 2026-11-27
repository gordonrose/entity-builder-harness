import {Button,surfaceToneRoles,resolveSurfaceColours,type SurfaceTone} from '@kanbien/design-system';
import type {ColourRole,HexColour,ContrastTone} from '@kanbien/design-system/colour';
import {PaletteTonePicker} from './PaletteTonePicker';

/** Required role binding; neutral black is a backdrop default, not a palette role. */
export function RoleTonePicker({part,roles,selected,steps=0,onChange,contrast,contrastAgainst}:{part:string;roles:Readonly<Record<ColourRole,string>>;selected:ColourRole;steps?:number;contrast?:ContrastTone;contrastAgainst?:string;onChange:(role:ColourRole,steps:number)=>void}){
 return <PaletteTonePicker part={part} roles={roles} selected={selected} steps={steps} neutralBlack={false} {...(contrast?{contrast}:{})} {...(contrastAgainst?{contrastAgainst}:{})} onChange={(role,value)=>onChange(role??selected,value)}/>;
}
type SurfacePaint={readonly tone:SurfaceTone;readonly colour?:ColourRole;readonly toneSteps?:number};
/** Tone remains the legacy pair; optional paint edits do not mutate the palette. */
export function SurfaceColourSettings<T extends SurfacePaint>({part,policy,change,roles}:{part:string;policy:T;change:(value:T)=>void;roles:Readonly<Record<ColourRole,string>>}){
 const resolved=resolveSurfaceColours(policy,surfaceToneRoles[policy.tone],roles as Readonly<Record<ColourRole,HexColour>>);
 return <>
  <RoleTonePicker part={part} roles={roles} selected={policy.colour??surfaceToneRoles[policy.tone][0]} steps={policy.toneSteps??0} onChange={(colour,toneSteps)=>change({...policy,colour,toneSteps})}/>
  <Button variant="secondary" size="small" disabled={!policy.colour&&!policy.toneSteps} onClick={()=>{const {colour,toneSteps,...rest}=policy;void colour;void toneSteps;change(rest as T);}}>Use paired surface default</Button>
  <SurfaceContrastSummary resolved={resolved}/>
 </>;
}
/** Background edits keep their requested paint; foregrounds adapt independently. */
export function SurfaceContrastSummary({resolved}:{resolved:ReturnType<typeof resolveSurfaceColours>}){
 return <div className="palette-tone-contrast" role="group" aria-live="polite" aria-label="Surface contrast relationships">
  <strong>Surface contrast protection</strong>
  {(['ink','link','focus'] as const).map(key=>{const value=resolved[key];return <span key={key} data-surface-contrast={key} data-contrast-ratio={value.ratio}><span aria-hidden="true" className="palette-tone-chip" style={{backgroundColor:value.effective.hex}}/>{key==='ink'?'Reading text':key==='link'?'Links':'Focus ring'} <code dir="ltr">{value.effective.hex}</code> <span dir="ltr">{value.ratio.toFixed(2)}:1 · minimum {value.minimum}:1</span>{!value.meetsContrast?' — Needs a different combination':value.adjusted?' — Adapted to this surface':''}</span>;})}
  <small>The surface retains its requested colour. Text, links and focus resolve after theme changes; saved roles and steps are not rewritten. Decorative borders and shadows are not essential indicators.</small>
 </div>;
}
