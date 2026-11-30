import {menuSurfaceDefaults,surfaceTones} from '../../surfaces.js';
import {actionVariants} from '../../06.patterns/actions/actions.js';
import {useContext,useEffect,useId,useLayoutEffect,useRef,useState,type CSSProperties,type KeyboardEvent,type RefCallback} from 'react';
import {FieldFrame} from '../../06.patterns/fields/FieldFrame.js';
import {attributes,options as validateOptions,type FieldOption} from './fieldHelpers.js';
import {Checkbox} from './Checkbox.js';
import {useFieldAppearance} from '../../04.providers/fieldContext.js';
import {ColourContext} from '../../04.providers/colourContext.js';
import {useSurfacesPolicy,SurfacePaintContext} from '../../04.providers/SurfacesScope.js';
import {MenuOverlay,useMenuMobile} from '../../06.patterns/overlays/MenuOverlay.js';
import {dropdownVariables,dropdownOptionColours} from '@kanbien/design-system-contracts/design/dropdown-variables';
import {Surface} from '../../05.primitives/Surface/Surface.js';
import {Button} from '../Actions/Actions.js';
import {defaultDropdownSettings,dropdownOptionState} from '../../field-elements.js';
import {LayoutInputError} from '../../validation.js';
import {ControlSizingOverride as FieldControlSizing} from '../../04.providers/ControlSizingScope.js';
import type {ControlSizeSelection} from '@kanbien/design-system-contracts/foundations';

export interface MultiSelectProps {
 id?:string;label:string;helperText?:string|undefined;error?:string|undefined;
 options:readonly FieldOption[];value?:readonly string[];defaultValue?:readonly string[];
 onValueChange?:(value:readonly string[])=>void;name?:string;form?:string;
 required?:boolean;disabled?:boolean;readOnly?:boolean;placeholder?:string;
 controlSize?:ControlSizeSelection|undefined;
}
/** Checkbox choices commit immediately; closing never rolls back selections. */
export function MultiSelectSimple(props:MultiSelectProps){return <FieldControlSizing size={props.controlSize}><MultiSelectControl props={props} presentation="dropdown"/></FieldControlSizing>;}
export function MultiSelectPanel(props:MultiSelectProps){return <FieldControlSizing size={props.controlSize}><MultiSelectControl props={props} presentation="panel"/></FieldControlSizing>;}
function MultiSelectControl({props,presentation}:{props:MultiSelectProps;presentation:'dropdown'|'panel'}){
 const {id,label,helperText,error,options:raw,value,defaultValue,onValueChange,name,form,required,disabled,readOnly,placeholder='Choose options'}=props;
 if(Object.keys(props).some(k=>!['id','label','helperText','error','options','value','defaultValue','onValueChange','name','form','required','disabled','readOnly','placeholder','controlSize'].includes(k))||[required,disabled,readOnly].some(v=>v!==undefined&&typeof v!=='boolean')||[name,form].some(v=>v!==undefined&&(typeof v!=='string'||!v.trim()||v.length>200))||typeof placeholder!=='string'||onValueChange!==undefined&&typeof onValueChange!=='function'||value!==undefined&&defaultValue!==undefined)throw new LayoutInputError('fields.props');
 const choices=validateOptions(raw,false);
 for(const selection of [value,defaultValue])if(selection!==undefined&&(!Array.isArray(selection)||new Set(selection).size!==selection.length||selection.some(v=>typeof v!=='string'||!choices.some(o=>o.value===v))))throw new LayoutInputError('fields.props');
 const uid=useId(),fieldId=id??'field-'+uid;
 const [local,setLocal]=useState<readonly string[]>(defaultValue??[]),selected=value??local;
 const [open,setOpen]=useState(false),[query,setQuery]=useState(''),[invalid,setInvalid]=useState(false),[focused,setFocused]=useState(false);
 const trigger=useRef<HTMLButtonElement>(null),popup=useRef<HTMLDivElement>(null),search=useRef<HTMLInputElement>(null),native=useRef<HTMLSelectElement>(null);
 const checks=useRef(new Map<string,HTMLInputElement>()),restoreChoice=useRef<string|null>(null),firstChoice=useRef<HTMLInputElement>(null);
 const mobile=useMenuMobile(trigger),modal=mobile||presentation==='panel';
 const policy=useFieldAppearance('select'),p=policy.dropdown??defaultDropdownSettings,roles=useContext(ColourContext),surfaces=useSurfacesPolicy();
 const attrs=attributes({},fieldId,label,helperText,error??(invalid?'Choose at least one option.':undefined),undefined,undefined);
 const effectiveError=error??(invalid?'Choose at least one option.':undefined);
 const filtered=choices.filter(o=>o.label.toLocaleLowerCase().includes(query.toLocaleLowerCase()));
 const separate=presentation==='panel'&&!!p.multiSelect?.separateSelected;
 const ordered=presentation==='panel'&&p.multiSelect?.selectedFirst?[...filtered.filter(o=>selected.includes(o.value)),...filtered.filter(o=>!selected.includes(o.value))]:filtered;
 const close=(restore=false)=>{setOpen(false);setQuery('');if(restore)trigger.current?.focus();};
 const change=(next:readonly string[])=>{if(disabled||readOnly)return;if(value===undefined)setLocal(next);setInvalid(false);onValueChange?.(Object.freeze([...next]));};
 const toggle=(option:FieldOption)=>{if(option.disabled)return;restoreChoice.current=option.value;change(selected.includes(option.value)?selected.filter(v=>v!==option.value):choices.filter(o=>selected.includes(o.value)||o.value===option.value).map(o=>o.value));};
 useLayoutEffect(()=>{const target=restoreChoice.current;if(target&&open){checks.current.get(target)?.focus();restoreChoice.current=null;}},[selected,open,separate,p.multiSelect?.selectedFirst]);
 useEffect(()=>{if(disabled||readOnly)close();},[disabled,readOnly]);
 useEffect(()=>{const owner=native.current?.form;if(!owner)return;const reset=()=>{if(value===undefined)setLocal(defaultValue??[]);setInvalid(false);close();};owner.addEventListener('reset',reset);return()=>owner.removeEventListener('reset',reset);},[defaultValue,value,form]);
 const keys=(event:KeyboardEvent)=>{
  if(event.key==='Escape'&&open){event.preventDefault();event.stopPropagation();close(true);return;}
  if(['ArrowDown','ArrowUp','Home','End'].includes(event.key)){
   if(event.target===search.current&&['Home','End'].includes(event.key))return;
   event.preventDefault();if(disabled||readOnly)return;if(!open){setOpen(true);return;}
   const order=separate?[...filtered.filter(o=>selected.includes(o.value)),...filtered.filter(o=>!selected.includes(o.value))]:ordered;
   const available=order.filter(o=>!o.disabled),at=available.findIndex(o=>checks.current.get(o.value)===trigger.current?.ownerDocument.activeElement);
   const index=event.key==='Home'?0:event.key==='End'?available.length-1:event.key==='ArrowDown'?Math.min(available.length-1,at+1):Math.max(0,at<0?available.length-1:at-1);
   const option=available[index];if(option)checks.current.get(option.value)?.focus();
  }
 };
 const firstOption=(separate?[...filtered.filter(o=>selected.includes(o.value)),...filtered.filter(o=>!selected.includes(o.value))]:ordered).find(o=>!o.disabled);
 const row=(option:FieldOption)=><MultiSelectOption key={option.value} option={option} id={fieldId+'-check-'+choices.indexOf(option)} checked={selected.includes(option.value)} disabled={!!(disabled||option.disabled)} onChange={()=>toggle(option)} inputRef={node=>{if(node)checks.current.set(option.value,node);else checks.current.delete(option.value);if(option.value===firstOption?.value)firstChoice.current=node;}}/>;
 return <FieldFrame kind="select" id={fieldId} label={label} helperText={helperText} error={effectiveError} required={required} labelState={{active:focused||open,filled:!!selected.length}}>
  <span className="ds-simple-select ds-multiselect" data-open={open} data-empty={!selected.length||undefined} data-readonly={readOnly||undefined} data-arrow-behaviour={p.arrowBehaviour} style={dropdownVariables(policy,roles) as CSSProperties} onFocusCapture={()=>setFocused(true)} onBlurCapture={event=>{if(!event.currentTarget.contains(event.relatedTarget as Node|null)){setFocused(false);if(!modal)close();}}}>
   <button {...attrs} ref={trigger} type="button" className={attrs.className+' ds-simple-select__trigger'} disabled={disabled} aria-disabled={readOnly||undefined} aria-haspopup="dialog" aria-expanded={open} aria-controls={open?fieldId+'-popup':undefined} onClick={()=>open?close(true):!readOnly&&setOpen(true)} onKeyDown={keys}>
    <span className="ds-simple-select__value"><span className="ds-simple-select__value-text">{selected.length?choices.filter(o=>selected.includes(o.value)).map(o=>o.label).join(', '):placeholder}</span></span><span className="ds-simple-select__arrow" aria-hidden="true"/>
   </button>
   <select ref={native} className="ds-simple-select__native" multiple tabIndex={-1} aria-hidden="true" name={name} form={form} value={[...selected]} disabled={disabled} required={required&&!readOnly} onChange={event=>change(Array.from(event.currentTarget.selectedOptions,o=>o.value))} onInvalid={event=>{event.preventDefault();setInvalid(true);trigger.current?.focus();}}>{choices.map(o=><option key={o.value} value={o.value} disabled={o.disabled}>{o.label}</option>)}</select>
   <MenuOverlay surfaceRef={popup} triggerRef={trigger} initialFocusRef={p.search?search:firstChoice} mobile={mobile} presentation={presentation} panel={p.selectionPanel} open={open} onOpenChange={value=>{setOpen(value);if(!value)setQuery('');}} title={label.length<=113?'Choose '+label:'Choose options'} id={fieldId+'-popup'} role={!modal?'dialog':undefined} aria-label={!modal?'Choose '+label:undefined} className="ds-simple-select__popup ds-multiselect-popup" scroll="body" shadow={surfaces.card.shadow} colour={p.surface} toneSteps={p.surfaceSteps} headerColour={(p.searchHeader??p).surface} headerToneSteps={(p.searchHeader??p).surfaceSteps}
    header={p.search?<input ref={search} type="search" className="ds-simple-select__search" aria-label={'Search '+label} placeholder="Search options" value={query} onChange={event=>setQuery(event.currentTarget.value)}/>:undefined}
    footer={<div className="ds-multiselect-footer"><span role="status">{selected.length} selected</span><Button variant={actionVariants[1]} onClick={()=>close(true)}>Done</Button></div>}
    data-hover-effect={p.hoverEffect} data-click-effect={p.clickEffect} data-disabled-effect={p.disabledEffect} data-separators={p.separator.enabled} onKeyDown={keys}>
    <div role="group" aria-label={label} className="ds-multiselect-options">
     {separate?<><Surface as="section" variant={menuSurfaceDefaults.variant} tone={surfaceTones[1]} aria-label="Selected options"><h3 className="ds-type ds-type--heading-4">Selected ({filtered.filter(o=>selected.includes(o.value)).length})</h3>{filtered.filter(o=>selected.includes(o.value)).map(row)}{!filtered.some(o=>selected.includes(o.value))&&<p>No selected options.</p>}</Surface><section aria-label="Available options"><h3 className="ds-type ds-type--heading-4">Available options</h3>{filtered.filter(o=>!selected.includes(o.value)).map(row)}</section></>:ordered.map(row)}
     {!filtered.length&&<p role="status" className="ds-simple-select__empty">No matching options.</p>}
    </div>
   </MenuOverlay>
  </span>
 </FieldFrame>;
}

/** Private composition: the row owns paint/layout; the shared Checkbox owns its controls/text. */
function MultiSelectOption({option,id,checked,disabled,onChange,inputRef}:{option:FieldOption;id:string;checked:boolean;disabled:boolean;onChange:()=>void;inputRef:RefCallback<HTMLInputElement>}){
 const policy=useFieldAppearance('select'),roles=useContext(ColourContext),receiver=useContext(SurfacePaintContext);
 const p=policy.dropdown??defaultDropdownSettings,node=useRef<HTMLInputElement>(null);
 const [hovered,setHovered]=useState(false),[pressed,setPressed]=useState(false);
 const state=dropdownOptionState(p,{disabled,selected:checked,hovered,pressed}),row=dropdownOptionColours(policy,roles,state);
 const release=()=>setPressed(false);
 return <div className="ds-simple-select__option ds-multiselect-option" data-row-state={state} data-selected={checked} data-disabled={disabled||undefined} aria-disabled={disabled||undefined} style={{'--ds-multiselect-row-surface':row.surface} as CSSProperties}
  onPointerEnter={event=>{if(event.pointerType!=='touch')setHovered(true);}} onPointerLeave={()=>{setHovered(false);release();}}
  onPointerDown={event=>{if(event.button===0&&!disabled)setPressed(true);}} onPointerUp={release} onPointerCancel={release} onBlurCapture={release}
  onMouseDown={event=>{if(!disabled&&!(event.target as Element).closest('input'))event.preventDefault();}}
  onKeyDownCapture={event=>{if(event.key===' '&&!disabled)setPressed(true);}} onKeyUpCapture={release}
  onClick={event=>{if(disabled||event.defaultPrevented||(event.target as Element).closest('input,label'))return;node.current?.click();}}>
  <SurfacePaintContext.Provider value={row.paint??receiver}>
   <Checkbox ref={element=>{node.current=element;inputRef(element);}} id={id} label={option.label} helperText={option.description} checked={checked} disabled={disabled} onChange={onChange}/>
  </SurfacePaintContext.Provider>
 </div>;
}
