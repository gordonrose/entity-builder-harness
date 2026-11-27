import {useEffect, useRef, useState} from 'react';
import {ActionsScope, ShadowScope, defaultShadowPolicy, Button, actionColourParts, actionColourStates, actionVariants, type ActionColourState, type ActionColourPart, type ActionColourVariant, type ActionPolicy, type ShadowPolicy} from '@kanbien/design-system';
import {type ColourRole, type HexColour, type ColourTheme, type RuntimeColourwayDefinition, type RuntimeColourDefinition} from '@kanbien/design-system/colour';
import {ColourScope} from '@kanbien/design-system/colour/react';
import {PaletteRolePicker} from './PaletteRolePicker';

const labels={rest:'Normal',hover:'Hover',pressed:'Pressed',unavailable:'Unavailable',processing:'Processing'};

/** Native dialog keeps keyboard focus in the editor, including on small screens. */
export function ActionColourPanel({policy,shadowPolicy,roles,definition,state,theme,initialVariant='primary',initialPart='surface',onTheme,onState,onChange,onClose}:{policy:ActionPolicy;shadowPolicy?:ShadowPolicy;roles:Readonly<Record<ColourRole,HexColour>>;definition:RuntimeColourwayDefinition|RuntimeColourDefinition;state:ActionColourState;theme:ColourTheme;initialVariant?:ActionColourVariant;initialPart?:ActionColourPart;onTheme:(theme:ColourTheme)=>void;onState:(state:ActionColourState)=>void;onChange:(policy:ActionPolicy)=>void;onClose:()=>void}) {
  const [variant,setVariant]=useState<ActionColourVariant>(initialVariant);
  const [part,setPart]=useState<ActionColourPart>(initialPart);
  const supportsInset=state==='rest'||state==='hover'||state==='pressed'||state==='processing';
  useEffect(()=>{if(!supportsInset&&part==='inset')setPart('surface');},[supportsInset,part]);
  const heading=useRef<HTMLHeadingElement>(null);
  const dialog=useRef<HTMLDialogElement>(null);
  useEffect(()=>{dialog.current?.showModal();heading.current?.focus();},[]);
  const dismiss=()=>{dialog.current?.close();onClose();};
  const chosen=policy.colours?.[state]?.[variant]?.[part];
  const partLabel=part==='inset'?'inset edge':part;
  const select=(role:ColourRole|undefined)=>{
    const values={...policy.colours?.[state]?.[variant]};
    if(role)values[part]=role;else delete values[part];
    onChange({...policy,colours:{...policy.colours,[state]:{...policy.colours?.[state],[variant]:values}}});
  };
  const reset=()=>{
    const values={...policy.colours?.[state]};delete values[variant];
    onChange({...policy,colours:{...policy.colours,[state]:values}});
  };
  return <dialog ref={dialog} className="action-colour-panel" aria-labelledby="action-colour-heading" onCancel={e=>{e.preventDefault();dismiss();}}>
    <header><h2 id="action-colour-heading" tabIndex={-1} ref={heading}>Action colours</h2><button type="button" aria-label="Close action colours" onClick={dismiss}>×</button></header>
    {state==='rest'&&<p>Default appearance, before any hover, press or processing. Choose a design-palette role for the button's surface, text, border or inset edge. Interaction colours are configured separately.</p>}
    <label>Action state<select value={state} onChange={e=>onState(e.target.value as ActionColourState)}>{actionColourStates.map(v=><option key={v} value={v}>{labels[v]}</option>)}</select></label>
    <label>Action variant<select value={variant} onChange={e=>setVariant(e.target.value as ActionColourVariant)}>{actionVariants.map(v=><option key={v} value={v}>{v[0]!.toUpperCase()+v.slice(1)}</option>)}</select></label>
    <label>Theme<select value={theme} onChange={e=>onTheme(e.target.value as ColourTheme)}><option value="light">Default</option><option value="dark">Dark</option><option value="desert">Desert</option></select></label>
    <div className="action-colour-sample"><ColourScope definition={definition} theme={theme} settings="local"><ShadowScope policy={shadowPolicy??defaultShadowPolicy} settings="local"><ActionsScope policy={policy} settings="local"><Button variant={variant} disabled={state==='unavailable'} loading={state==='processing'}>Preview action</Button></ActionsScope></ShadowScope></ColourScope></div>
    {state==='hover'&&<p>Hover the sample to preview.</p>}{state==='pressed'&&<p>Hold the sample to preview.</p>}
    <fieldset className="action-colour-parts"><legend>Colour for</legend>{actionColourParts.filter(v=>v!=='inset'||supportsInset).map(v=><label key={v}><input type="radio" name="action-colour-part" value={v} checked={part===v} onChange={()=>setPart(v)}/>{v==='inset'?'Inset edge':v[0]!.toUpperCase()+v.slice(1)}</label>)}</fieldset>
    <p className="action-colour-selection">{chosen??(state==='rest'&&part==='inset'?'Matches text colour':'Default for this state')}</p>
    {part==='text'&&<p>The selected role is saved as your preference. If it falls below 4.5:1 against this state's surface in a theme, the preview uses a contrasting foreground instead.</p>}
    <PaletteRolePicker part={part} roles={roles} selected={chosen} onSelect={select} defaultLabel={state==='rest'&&part==='inset'?'Match text colour':`Use default ${partLabel}`}/>
    <button type="button" onClick={reset}>Reset {variant} {labels[state].toLowerCase()} colours</button>
  </dialog>;
}
