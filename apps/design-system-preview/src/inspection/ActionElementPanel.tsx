import {useEffect,useLayoutEffect,useRef,useState} from 'react';
import {ActionsScope,Button,IconButton,ShadowScope,actionVariants,actionSizes,shadowPresets,type ActionPolicy,type ActionColourState,type ActionColourPart,type ActionVariant,type ActionSize,type ShadowPreset,type ShadowPolicy} from '@kanbien/design-system';
import {ColourScope} from '@kanbien/design-system/colour/react';
import type {ColourTheme,RuntimeColourwayDefinition,RuntimeColourDefinition} from '@kanbien/design-system/colour';
import {ActionStateMenu} from './ActionStateMenu';
import {ActionBaseColours} from './ActionBaseColours';
import type {ActionElement,ActionOverride} from './InspectableActions';

export function ActionElementPanel({element,source,policy,shadowPolicy,definition,theme,onPolicy,onAppearance,onSave,saveNotice,onReset,onEditColours,onClose}:{element:ActionElement;source:HTMLElement|null;policy:ActionPolicy;shadowPolicy:ShadowPolicy;definition:RuntimeColourwayDefinition|RuntimeColourDefinition;theme:ColourTheme;onPolicy:(policy:ActionPolicy)=>void;onAppearance:(value:ActionOverride)=>void;onSave:()=>void;saveNotice:string;onReset:()=>void;onEditColours:(state:ActionColourState,trigger:HTMLButtonElement,part?:ActionColourPart)=>void;onClose:()=>void}){
  const dialog=useRef<HTMLDialogElement>(null),heading=useRef<HTMLHeadingElement>(null);
  const [classes,setClasses]=useState('');
  useLayoutEffect(()=>{setClasses(source?.querySelector<HTMLElement>('.ds-action,.ds-link')?.className??'');},[source,element.variant,element.size]);
  useEffect(()=>{dialog.current?.showModal();heading.current?.focus();},[]);
  const close=()=>{dialog.current?.close();onClose();};
  return <dialog ref={dialog} className="action-colour-panel action-element-panel" aria-labelledby="action-element-heading" onCancel={e=>{e.preventDefault();close();}}>
    <header><h2 id="action-element-heading" tabIndex={-1} ref={heading}>Edit action</h2><button type="button" aria-label="Close action settings" onClick={close}>×</button></header>
    <p><strong>{element.label}</strong></p>
    <p className="action-element-classes">Element class <code data-testid="selected-action-classes">{classes}</code></p>
    <p><button type="button" onClick={onSave}>Save to design</button></p>
    <details><summary>What is saved?</summary><p>Style edits update the shared page draft immediately. Shape, states and shadow assignments are shared; colours follow their variant/state mappings. Save keeps that style across pages. Variant and size below are specimen choices, not design defaults. Product files are unchanged; export a ZIP to keep the saved design beyond this tab session.</p></details>
    <p role="status" aria-label="Action save status">{saveNotice}</p>
    <ColourScope definition={definition} theme={theme} settings="local"><ShadowScope policy={shadowPolicy} settings="local"><ActionsScope policy={policy} settings="local">
      {element.kind==='icon'?<IconButton aria-label="Selected action preview" variant={element.variant} size={element.size} disabled={element.disabled} loading={element.loading}><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12h14"/></svg></IconButton>:<Button variant={element.variant} size={element.size} disabled={element.disabled} loading={element.loading}>{element.label}</Button>}
    </ActionsScope></ShadowScope></ColourScope>
    <details open><summary>Appearance</summary>
      <label>Selected variant<select value={element.variant} onChange={e=>onAppearance({variant:e.target.value as ActionVariant})}>{actionVariants.map(v=><option key={v}>{v}</option>)}</select></label>
      <label>Selected size<select value={element.size} onChange={e=>onAppearance({size:e.target.value as ActionSize})}>{actionSizes.map(v=><option key={v}>{v}</option>)}</select></label>
      <label>Selected corner radius <output>{parseFloat(policy.radius)}rem</output><input aria-label="Selected corner radius" type="range" min="0" max="2" step="0.0625" value={parseFloat(policy.radius)} onChange={e=>onPolicy({...policy,radius:`${e.target.value}rem`})}/></label>
      <label>Selected density<select value={policy.density} onChange={e=>onPolicy({...policy,density:e.target.value as ActionPolicy['density']})}><option value="comfortable">Comfortable</option><option value="compact">Compact</option></select></label>
      <ActionBaseColours policy={policy} variant={element.variant} onEdit={(part,trigger)=>onEditColours('rest',trigger,part)}/>
      <label><input type="checkbox" checked={(policy.restInset??0)>0} onChange={e=>{if(e.target.checked)onPolicy({...policy,restInset:2});else{const {restInset,...rest}=policy;onPolicy(rest);}}}/> Default inset edge</label>
      {(policy.restInset??0)>0&&<><label>Default inset edge width <output>{policy.restInset}px</output><input aria-label="Default inset edge width" type="range" min="0.5" max="4" step="0.5" value={policy.restInset} onChange={e=>onPolicy({...policy,restInset:Number(e.target.value)})}/></label><button type="button" aria-label="Inset edge colour" aria-haspopup="dialog" onClick={e=>onEditColours('rest',e.currentTarget,'inset')}>Inset edge colour · {policy.colours?.rest?.[element.variant]?.inset??'Matches text colour'}</button></>}
    </details>
    <details><summary>Shadows</summary><p><a href="/surfaces?section=shadow" target="_blank" rel="noopener noreferrer">Explore shadow classes</a></p>
      {(['rest','hover','pressed'] as const).map(state=><label key={state}>{state==='rest'?'Normal':state==='hover'?'Hover':'Pressed'} shadow<select value={policy.shadows?.[state]??'default'} onChange={e=>{const shadows={...policy.shadows};if(e.target.value==='default')delete shadows[state];else shadows[state]=e.target.value as ShadowPreset;onPolicy({...policy,shadows});}}><option value="default">Default</option>{shadowPresets.map(v=><option key={v}>{v}</option>)}</select></label>)}
    </details>
    <ActionStateMenu policy={policy} onChange={onPolicy} onEditColours={onEditColours}/>
    <p><button type="button" onClick={onReset}>Reset action style</button></p>
  </dialog>;
}
