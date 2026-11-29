import {useId} from 'react';
import {actionHoverTypes, actionPressedTypes, actionUnavailableTypes, actionProcessingTypes, resolveActionInteraction,
  type ActionPolicy, type ActionInteraction, type ActionHover, type ActionPressed, type ActionUnavailable, type ActionProcessing,
  type ActionUnavailableDetails, type ActionProcessingDetails, type ActionColourState} from '@kanbien/design-system';

function Range({label,value,min,max,step=1,unit='px',onChange}:{label:string;value:number;min:number;max:number;step?:number;unit?:string;onChange:(value:number)=>void}) {
  const id=useId();
  return <div className="action-state-parameter"><label htmlFor={id}>{label} <output htmlFor={id}>{value}{unit}</output></label><input id={id} type="range" value={value} min={min} max={max} step={step} onChange={e=>onChange(Number(e.target.value))}/></div>;
}
function InteractionEditor({title,value,onChange}:{title:string;value:ActionInteraction;onChange:(value:ActionInteraction)=>void}) {
  return <div className="action-state-effects">
    <label className="action-state-toggle"><input type="checkbox" checked={value.colour} onChange={e=>onChange({...value,colour:e.target.checked})}/>{title} colour change</label>
    {(['underline','outline','shadow','movement'] as const).map(effect=>{
      const enabled=value[effect]!==0;
      const label=({underline:'underline',outline:'inset edge',shadow:'shadow',movement:'movement'})[effect];
      return <div key={effect}>
        <label className="action-state-toggle"><input type="checkbox" checked={enabled} onChange={e=>onChange({...value,[effect]:e.target.checked?(effect==='movement'?(title==='Hover'?-2:2):2):0})}/>{title} {label}</label>
        {enabled && effect==='movement' && <label>{title} movement direction<select value={value.movement<0?'up':'down'} onChange={e=>onChange({...value,movement:Math.abs(value.movement)*(e.target.value==='up'?-1:1)})}><option value="up">Up</option><option value="down">Down</option></select></label>}
        {enabled && <Range label={`${title} ${label} ${effect==='movement'?'distance':effect==='shadow'?'depth':'width'}`} value={Math.abs(value[effect])} min={.5} max={effect==='shadow'?8:4} step={.5} onChange={n=>onChange({...value,[effect]:effect==='movement'?n*Math.sign(value.movement):n})}/>}
      </div>;
    })}
  </div>;
}
const hoverLabels={standard:'Colour + underline',underline:'Underline',outline:'Inset outline',lift:'Lift + shadow',none:'None'};
const pressedLabels={inset:'Inset edge',depress:'Push down',colour:'Colour only',none:'No extra feedback'};

/** App-owned editor. All effects flow through the shared validated action policy. */
export function ActionStateMenu({policy,onChange,onEditColours}:{policy:ActionPolicy;onChange:(policy:ActionPolicy)=>void;onEditColours:(state:ActionColourState,trigger:HTMLButtonElement)=>void}) {
  const unavailable=policy.unavailableDetails??{border:policy.unavailable==='outline'?'dotted':'dashed',width:parseFloat(policy.borderWidth)*16} satisfies ActionUnavailableDetails;
  const processing=policy.processingDetails??{size:1,duration:(policy.processing??'spinner')==='spinner'?0.8:policy.processing==='dots'||policy.processing==='bar'?1.6:1.2,animated:true,outline:0} satisfies ActionProcessingDetails;
  const setHover=(hover:ActionHover)=>{const {hoverEffects,...rest}=policy;onChange({...rest,hover});};
  const setPressed=(pressed:ActionPressed)=>{const {pressedEffects,...rest}=policy;onChange({...rest,pressed});};
  return <details className="action-state-menu" data-testid="action-state-menu"><summary>Action states</summary>
    <details data-state="hover"><summary>Hover <small>{policy.hoverEffects?'Custom':hoverLabels[policy.hover??'standard']}</small></summary>
      <label>Hover treatment<select value={policy.hoverEffects?'custom':policy.hover??'standard'} onChange={e=>setHover(e.target.value as ActionHover)}><option value="custom" disabled>Custom combination</option>{actionHoverTypes.map(v=><option key={v} value={v}>{hoverLabels[v]}</option>)}</select></label>
      <InteractionEditor title="Hover" value={resolveActionInteraction(policy,'hover')} onChange={hoverEffects=>onChange({...policy,hoverEffects})}/>
      <button type="button" aria-haspopup="dialog" onClick={e=>onEditColours('hover',e.currentTarget)}>Hover colours</button>
      <button type="button" onClick={()=>setHover('standard')}>Reset hover</button>
    </details>
    <details data-state="pressed"><summary>Pressed <small>{policy.pressedEffects?'Custom':pressedLabels[policy.pressed??'inset']}</small></summary>
      <label>Pressed treatment<select value={policy.pressedEffects?'custom':policy.pressed??'inset'} onChange={e=>setPressed(e.target.value as ActionPressed)}><option value="custom" disabled>Custom combination</option>{actionPressedTypes.map(v=><option key={v} value={v}>{pressedLabels[v]}</option>)}</select></label>
      <InteractionEditor title="Pressed" value={resolveActionInteraction(policy,'pressed')} onChange={pressedEffects=>onChange({...policy,pressedEffects})}/>
      <button type="button" aria-haspopup="dialog" onClick={e=>onEditColours('pressed',e.currentTarget)}>Pressed colours</button>
      <button type="button" onClick={()=>setPressed('inset')}>Reset pressed</button>
    </details>
    <details data-state="unavailable"><summary>Unavailable <small>{policy.unavailableDetails?'Custom':policy.unavailable??'muted'}</small></summary>
      <label>Unavailable appearance<select value={policy.unavailable??'muted'} onChange={e=>onChange({...policy,unavailable:e.target.value as ActionUnavailable})}>{actionUnavailableTypes.map(v=><option key={v} value={v}>{({muted:'Muted surface',outline:'Outlined',preserve:'Original colours'})[v]}</option>)}</select></label>
      <details><summary>Border characteristics</summary>
        <label>Unavailable border style<select value={unavailable.border} onChange={e=>onChange({...policy,unavailableDetails:{...unavailable,border:e.target.value as ActionUnavailableDetails['border']}})}>{['dashed','dotted','solid'].map(v=><option key={v}>{v}</option>)}</select></label>
        <Range label="Unavailable border width" value={unavailable.width} min={1} max={4} step={.5} onChange={width=>onChange({...policy,unavailableDetails:{...unavailable,width}})}/>
      </details>
      <button type="button" aria-haspopup="dialog" onClick={e=>onEditColours('unavailable',e.currentTarget)}>Unavailable colours</button>
      <button type="button" onClick={()=>{const {unavailableDetails,...rest}=policy;onChange({...rest,unavailable:'muted'});}}>Reset unavailable</button>
    </details>
    <details data-state="processing"><summary>Processing <small>{policy.processingDetails?'Custom':policy.processing??'spinner'}</small></summary>
      <label>Processing indicator<select value={policy.processing??'spinner'} onChange={e=>onChange({...policy,processing:e.target.value as ActionProcessing})}>{actionProcessingTypes.map(v=><option key={v} value={v}>{({spinner:'Spinner',dots:'Pulsing dots',bar:'Pulsing bar','double-ring':'Double ring',orbit:'Orbit',bounce:'Bouncing dots',equalizer:'Equalizer bars'})[v]}</option>)}</select></label>
      <details><summary>Indicator characteristics</summary>
        <Range label="Indicator size" value={processing.size} min={.75} max={1.5} step={.05} unit="×" onChange={size=>onChange({...policy,processingDetails:{...processing,size}})}/>
        <label className="action-state-toggle"><input type="checkbox" checked={processing.animated} onChange={e=>onChange({...policy,processingDetails:{...processing,animated:e.target.checked}})}/>Animate indicator</label>
        {processing.animated && <Range label="Animation cycle" value={processing.duration} min={.6} max={3} step={.1} unit="s" onChange={duration=>onChange({...policy,processingDetails:{...processing,duration}})}/>}
      </details>
      <label className="action-state-toggle"><input type="checkbox" checked={processing.outline>0} onChange={e=>onChange({...policy,processingDetails:{...processing,outline:e.target.checked?2:0}})}/>Processing inset edge</label>
      {processing.outline>0 && <Range label="Processing inset edge width" value={processing.outline} min={1} max={4} step={.5} onChange={outline=>onChange({...policy,processingDetails:{...processing,outline}})}/>}
      <button type="button" aria-haspopup="dialog" onClick={e=>onEditColours('processing',e.currentTarget)}>Processing colours</button>
      <button type="button" onClick={()=>{const {processingDetails,...rest}=policy;onChange({...rest,processing:'spinner'});}}>Reset processing</button>
    </details>
  </details>;
}
