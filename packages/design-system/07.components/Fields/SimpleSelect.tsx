import {useContext,useEffect,useId,useRef,useState,type CSSProperties,type KeyboardEvent} from 'react';
import {FieldFrame} from '../../06.patterns/fields/FieldFrame.js';
import {attributes,options as validateOptions,selection,type FieldOption} from './Fields.js';
import {useFieldAppearance} from '../../04.providers/fieldContext.js';
import {ColourContext} from '../../04.providers/colourContext.js';
import {useSurfacesPolicy} from '../../04.providers/SurfacesScope.js';
import {MenuOverlay,useMenuMobile} from '../../06.patterns/overlays/MenuOverlay.js';
import {defaultDropdownSettings,selectPresentations,validateSelectPresentation,selectPresentationVariables,type SelectPresentation} from '../../field-elements.js';
import {dropdownVariables} from '@kanbien/design-system-contracts/design/dropdown-variables';
import {LayoutInputError} from '../../validation.js';
import {ControlSizingOverride as FieldControlSizing} from '../../04.providers/ControlSizingScope.js';
import type {ControlSizeSelection} from '@kanbien/design-system-contracts/foundations';

export interface SimpleSelectProps {
 id?:string;label:string;helperText?:string|undefined;error?:string|undefined;
 options:readonly FieldOption[];value?:string;defaultValue?:string;
 onValueChange?:(value:string)=>void;name?:string;form?:string;required?:boolean;disabled?:boolean;readOnly?:boolean;
 placeholder?:string;
 /** A single-line trigger without a separate visible label; its accessible name remains. */
 presentation?:SelectPresentation;
 controlSize?:ControlSizeSelection|undefined;
}
/** Images supplement the option label; they never replace its accessible name. */
export interface ThumbnailFieldOption extends FieldOption {readonly thumbnail:string}
export type SimpleSelectThumbnailProps=Omit<SimpleSelectProps,'options'>&{options:readonly ThumbnailFieldOption[]};
/** Single select with a native form value and a top-layer, non-modal popup. */
export function SimpleSelect(props:SimpleSelectProps){
 return <FieldControlSizing size={props.controlSize}><SelectControl props={props} thumbnail={false}/></FieldControlSizing>;
}
/** Same select engine and policy, with leading, square-aspect option media. */
export function SimpleSelectThumbnail(props:SimpleSelectThumbnailProps){
 return <FieldControlSizing size={props.controlSize}><SelectControl props={props} thumbnail/></FieldControlSizing>;
}
function Thumbnail({src}:{src?:string|undefined}){
 const [failed,setFailed]=useState(false);
 return <span className="ds-simple-select__thumbnail" aria-hidden="true">{src&&!failed?<img src={src} alt="" draggable={false} onError={()=>setFailed(true)}/>:<span className="ds-simple-select__thumbnail-fallback">◇</span>}</span>;
}
function SelectControl({props,thumbnail}:{props:SimpleSelectProps|SimpleSelectThumbnailProps;thumbnail:boolean}){
 const {id,label,helperText,error,options:rawOptions,value,defaultValue,onValueChange,name,form,required,disabled,readOnly,placeholder='Choose an option'}=props;
 const presentation=validateSelectPresentation(props.presentation===undefined?selectPresentations[0]:props.presentation);
 if(Object.keys(props).some(k=>!['id','label','helperText','error','options','value','defaultValue','onValueChange','name','form','required','disabled','readOnly','placeholder','presentation','controlSize'].includes(k))||
  [required,disabled,readOnly].some(v=>v!==undefined&&typeof v!=='boolean')||[name,form].some(v=>v!==undefined&&(typeof v!=='string'||!v.trim()||v.length>200))||typeof placeholder!=='string'||onValueChange!==undefined&&typeof onValueChange!=='function')throw new LayoutInputError('fields.props');
 const uid=useId(),fieldId=id??'field-'+uid,listId=fieldId+'-list',searchId=fieldId+'-search';
 const images=new Map<string,string>();
 const choices=validateOptions(thumbnail&&Array.isArray(rawOptions)?rawOptions.map(raw=>{
  if(!raw||typeof raw!=='object'||![Object.prototype,null].includes(Object.getPrototypeOf(raw)))throw new LayoutInputError('fields.props');
  const {thumbnail:src,...option}=raw as ThumbnailFieldOption;
  if(typeof src!=='string'||!src.trim()||src!==src.trim()||src.length>32768||/[\u0000-\u001f\u007f]/.test(src))throw new LayoutInputError('fields.props');
  let url:URL;try{url=new URL(src,'https://design-system.invalid/');}catch{throw new LayoutInputError('fields.props');}
  if(!['http:','https:'].includes(url.protocol)&&!(url.protocol==='data:'&&/^data:image\/(?:png|jpeg|gif|webp|avif|svg\+xml)[;,]/i.test(src)))throw new LayoutInputError('fields.props');
  images.set(option.value,src);return option;
 }):rawOptions,false);selection(value,defaultValue,choices);
 const [local,setLocal]=useState(defaultValue??''),selected=value??local;
 const [open,setOpen]=useState(false),[query,setQuery]=useState(''),[active,setActive]=useState(-1),[invalid,setInvalid]=useState(false),[focused,setFocused]=useState(false);
 const trigger=useRef<HTMLButtonElement>(null),popup=useRef<HTMLDivElement>(null),search=useRef<HTMLInputElement>(null),native=useRef<HTMLSelectElement>(null);
 const list=useRef<HTMLDivElement>(null),mobile=useMenuMobile(trigger);
 const policy=useFieldAppearance('select'),p=policy.dropdown??defaultDropdownSettings,roles=useContext(ColourContext);
 const surfaces=useSurfacesPolicy();
 const effectiveError=error??(invalid?'Choose an option.':undefined);
 const attrs=attributes({},fieldId,label,helperText,effectiveError,undefined,undefined);
 const filtered=choices.map((option,index)=>({option,index})).filter(({option})=>option.label.toLocaleLowerCase().includes(query.toLocaleLowerCase()));
 const enabled=filtered.filter(({option})=>!option.disabled).map(({index})=>index);
 const activeId=open&&enabled.includes(active)?fieldId+'-option-'+active:undefined;
 const close=(restore=false)=>{setOpen(false);if(restore)trigger.current?.focus();};
 const show=(last=false)=>{
  if(disabled||readOnly)return;
  setQuery('');const enabled=choices.map((o,i)=>!o.disabled?i:-1).filter(i=>i>=0);
  const index=choices.findIndex(o=>o.value===selected&&!o.disabled);
  setActive(index>=0?index:(last?enabled.at(-1):enabled[0])??-1);
  setOpen(true);
 };
 const choose=(index:number)=>{
  const option=choices[index];if(!option||option.disabled||disabled||readOnly)return;
  if(value===undefined)setLocal(option.value);setInvalid(false);onValueChange?.(option.value);close(true);
 };
 const typeahead=useRef({text:'',time:0});
 const keys=(event:KeyboardEvent)=>{
  if(disabled||readOnly)return;
  if(event.key==='Tab'){if(open&&!mobile)close(p.search);return;}
  if(event.key==='Escape'&&open){event.preventDefault();event.stopPropagation();close(true);return;}
  if(event.key==='ArrowDown'||event.key==='ArrowUp'){
   event.preventDefault();if(!open){show(event.key==='ArrowUp');return;}
   const at=enabled.indexOf(active),next=event.key==='ArrowDown'?Math.min(enabled.length-1,at+1):Math.max(0,at-1);
   setActive(enabled[next]??-1);return;
  }
  if(open&&event.key==='Enter'){event.preventDefault();choose(active);return;}
  if(open&&!p.search&&event.key===' '){event.preventDefault();choose(active);return;}
  if(open&&!p.search&&(event.key==='Home'||event.key==='End')){event.preventDefault();setActive((event.key==='Home'?enabled[0]:enabled.at(-1))??-1);return;}
  if(!p.search&&!event.altKey&&!event.ctrlKey&&!event.metaKey&&event.key.length===1&&event.key!==' '){
   event.preventDefault();if(!open)show();const now=Date.now(),last=typeahead.current;
   const text=(now-last.time<700?last.text:'')+event.key.toLocaleLowerCase();typeahead.current={text,time:now};
   const found=choices.findIndex(o=>!o.disabled&&o.label.toLocaleLowerCase().startsWith(text));if(found>=0)setActive(found);
  }
 };
 useEffect(()=>{if(disabled||readOnly)close();},[disabled,readOnly,p.search]);
 useEffect(()=>{
  const element=native.current,owner=element?.form;if(!owner)return;
  const reset=()=>{if(value===undefined)setLocal(defaultValue??'');setInvalid(false);close();};
  owner.addEventListener('reset',reset);return ()=>owner.removeEventListener('reset',reset);
 },[value,defaultValue,form]);
 useEffect(()=>{if(open&&activeId)popup.current?.querySelector('[data-option-index="'+active+'"]')?.scrollIntoView({block:'nearest'});},[open,active,activeId]);
 const vars={...dropdownVariables(policy,roles),...selectPresentationVariables(presentation)};
 const selectedOption=choices.find(o=>o.value===selected);
 return <FieldFrame kind="select" id={fieldId} label={label} helperText={helperText} error={effectiveError} required={required} selectPresentation={presentation} labelState={{active:focused||open,filled:!!selected}}>
  <span className="ds-simple-select" data-presentation={presentation} data-thumbnail={thumbnail||undefined} data-open={open} data-readonly={readOnly||undefined} data-arrow-behaviour={p.arrowBehaviour} style={vars as CSSProperties} onFocusCapture={()=>setFocused(true)} onBlurCapture={event=>{if(!event.currentTarget.contains(event.relatedTarget as Node|null))setFocused(false);}}>
    <button {...attrs} ref={trigger} type="button" className={attrs.className+' ds-simple-select__trigger'} disabled={disabled} aria-readonly={!p.search&&!mobile&&readOnly||undefined} aria-disabled={(p.search||mobile)&&readOnly||undefined} aria-invalid={error||invalid?true:undefined}
    aria-label={presentation==='inline'?label:undefined} title={presentation==='inline'?selectedOption?.label??placeholder:undefined}
    role={p.search||mobile?undefined:'combobox'} aria-haspopup={p.search||mobile?'dialog':'listbox'} aria-expanded={open} aria-controls={p.search||mobile?fieldId+'-popup':listId} aria-activedescendant={!p.search&&!mobile?activeId:undefined} aria-required={!p.search&&!mobile&&required||undefined}
    onClick={()=>open?close(true):show()} onKeyDown={keys}><span className="ds-simple-select__value">{thumbnail&&<Thumbnail key={images.get(selected)} src={images.get(selected)}/>}<span className="ds-simple-select__value-text">{selectedOption?.label??placeholder}</span></span><span className="ds-simple-select__arrow" aria-hidden="true"/></button>
   <select className="ds-simple-select__native" ref={native} tabIndex={-1} aria-hidden="true" name={name} form={form} value={selected} disabled={disabled} required={required&&!readOnly} onChange={e=>{if(value===undefined)setLocal(e.target.value);onValueChange?.(e.target.value);}} onInvalid={event=>{event.preventDefault();setInvalid(true);trigger.current?.focus();}}>
    <option value=""/>{choices.map(o=><option key={o.value} value={o.value} disabled={o.disabled}>{o.label}</option>)}
   </select>
   <MenuOverlay surfaceRef={popup} triggerRef={trigger} initialFocusRef={p.search?search:mobile?list:undefined} mobile={mobile} open={open} onOpenChange={value=>{setOpen(value);if(!value)setQuery('');}} title={label.length<=113?'Choose '+label:'Choose an option'} id={fieldId+'-popup'} role={p.search&&!mobile?'dialog':undefined} aria-label={p.search&&!mobile?'Choose '+label:undefined} className="ds-simple-select__popup" scroll="body" shadow={surfaces.card.shadow}
    colour={p.surface} toneSteps={p.surfaceSteps} headerColour={(p.searchHeader??p).surface} headerToneSteps={(p.searchHeader??p).surfaceSteps}
    header={p.search?<input ref={search} id={searchId} type="search" className="ds-simple-select__search" role="combobox" aria-label={'Search '+label} aria-expanded={open} aria-controls={listId} aria-autocomplete="list" aria-activedescendant={activeId} placeholder="Search options" value={query} onChange={e=>{setQuery(e.target.value);setActive(-1);}}/>:undefined}
    data-thumbnail={thumbnail||undefined} data-hover-effect={p.hoverEffect} data-click-effect={p.clickEffect} data-disabled-effect={p.disabledEffect} data-separators={p.separator.enabled}
    onKeyDown={keys}>
    <div ref={list} role="listbox" id={listId} aria-label={label} className="ds-simple-select__list" tabIndex={0} aria-activedescendant={activeId}>
     {filtered.map(({option,index})=><div key={option.value} id={fieldId+'-option-'+index} role="option" aria-selected={selected===option.value} aria-disabled={option.disabled||undefined} data-option-index={index} data-highlighted={active===index||undefined} className="ds-simple-select__option" onPointerMove={()=>{if(!option.disabled)setActive(index);}} onPointerDown={event=>event.preventDefault()} onClick={()=>choose(index)}>
      {thumbnail?<><Thumbnail key={images.get(option.value)} src={images.get(option.value)}/><span className="ds-simple-select__option-copy"><span className="ds-simple-select__option-label">{option.label}</span>{option.description&&<small>{option.description}</small>}</span></>:<><span>{option.label}</span>{option.description&&<small>{option.description}</small>}</>}{selected===option.value&&<span className="ds-simple-select__check" aria-hidden="true">✓</span>}
     </div>)}
    </div>
    {!filtered.length&&<p role="status" className="ds-simple-select__empty">No matching options.</p>}
   </MenuOverlay>
  </span>
 </FieldFrame>;
}
