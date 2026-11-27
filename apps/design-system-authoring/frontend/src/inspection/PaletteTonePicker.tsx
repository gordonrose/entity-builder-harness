import {useEffect,useId,useMemo,useRef,useState,type KeyboardEvent} from 'react';
import {Button,MenuOverlay,useMenuMobile} from '@kanbien/design-system';
import {adjustColourTone,colourToneStep,contrastRatio,type ColourRole,type ContrastTone} from '@kanbien/design-system/colour';
import {paletteOptions,paletteRoleLabel,type PaletteOption} from './palette-options';
import './palette-tone-picker.css';

/** Approved palette-role editor. Callers own explicit Save/Reset and defaults. */
export function PaletteTonePicker({roles,selected,steps,onChange,part='backdrop',neutralBlack=true,contrast,contrastAgainst='background',toneAdjustment=true}:{
 roles:Readonly<Record<ColourRole,string>>;selected:ColourRole|undefined;steps:number;
 part?:string;neutralBlack?:boolean;
 contrast?:ContrastTone;
 contrastAgainst?:string;
 toneAdjustment?:boolean;
 onChange:(role:ColourRole|undefined,steps:number)=>void;
}){
 const id=useId(),root=useRef<HTMLDivElement>(null),trigger=useRef<HTMLButtonElement>(null),popup=useRef<HTMLDivElement>(null);
 const [enhanced,setEnhanced]=useState(false),[expanded,setExpanded]=useState(false),[active,setActive]=useState(0);
 // The native fallback renders before the enhanced trigger exists.
 const mobile=useMenuMobile(root);
 const search=useRef({value:'',time:0});
 const options=useMemo(()=>paletteOptions(roles,neutralBlack),[roles,neutralBlack]),source=selected?roles[selected]:'#000000';
 const index=options.findIndex(option=>option.hex===source.toUpperCase()),chosen=options[index]!,tone=adjustColourTone(source,steps);
 const sourceLabel=selected?paletteRoleLabel(selected):'Neutral black';
 useEffect(()=>{setEnhanced(typeof root.current?.ownerDocument.createElement('div').showPopover==='function');},[]);
 useEffect(()=>setActive(value=>Math.min(value,options.length-1)),[options]);
 const close=()=>{setExpanded(false);};
 const commit=(option:PaletteOption)=>{
  // Selecting the existing paint preserves its role, even when that role is an alias.
  const role=option.roles.includes(selected!)?selected:option.neutralDefault?undefined:option.roles[0];
  onChange(role,role===selected?steps:0);close();trigger.current?.focus();
 };
 const position=()=>{
  const button=trigger.current,list=popup.current,view=button?.ownerDocument.defaultView;if(mobile||!button||!list||!view)return;
  const r=button.getBoundingClientRect(),edge=8,below=view.innerHeight-r.bottom-edge,above=r.top-edge;
  const down=below>=Math.min(240,above),room=down?below:above,detached=room<Math.min(160,view.innerHeight/3);
  const height=Math.max(44,Math.min(384,detached?view.innerHeight-edge*2:room-4));
  const width=Math.min(Math.max(r.width,352),view.innerWidth-edge*2),left=Math.min(Math.max(edge,r.left),view.innerWidth-edge-width);
  const wanted=detached?(view.innerHeight-height)/2:down?r.bottom+4:r.top-height-4,top=Math.max(edge,Math.min(wanted,view.innerHeight-edge-height));
  Object.assign(list.style,{width:width+'px',maxHeight:height+'px',left:left+'px',top:top+'px'});
 };
 const open=(next=index)=>{setActive(Math.max(0,next));position();setExpanded(true);};
 useEffect(()=>{
  if(!expanded)return;const node=popup.current,view=node?.ownerDocument.defaultView;if(!node||!view)return;
  const update=()=>position();view.addEventListener('resize',update);view.document.addEventListener('scroll',update,true);
  return()=>{view.removeEventListener('resize',update);view.document.removeEventListener('scroll',update,true);};
 },[expanded,mobile]);
 useEffect(()=>{
  if(!expanded)return;const list=popup.current,option=list?.querySelector<HTMLElement>(`[data-option-index="${active}"]`);if(!list||!option)return;
  // A top-layer option's scrollIntoView can also move its modal ancestors.
  // Keep keyboard/pointer exploration inside this native scroll allocation.
  const item=option.getBoundingClientRect(),bounds=list.getBoundingClientRect();
  if(item.top<bounds.top+4)list.scrollTop-=bounds.top+4-item.top;
  else if(item.bottom>bounds.bottom-4)list.scrollTop+=item.bottom-bounds.bottom+4;
 },[active,expanded]);
 const key=(event:KeyboardEvent<HTMLElement>)=>{
  const {key}=event;
  if(key==='Tab'){if(expanded&&!mobile)close();return;}
  if(key==='Escape'&&expanded){event.preventDefault();event.stopPropagation();close();return;}
  if(['ArrowDown','ArrowUp','Home','End','Enter',' '].includes(key)){
   event.preventDefault();event.stopPropagation();
   if(!expanded){open(key==='Home'?0:key==='End'?options.length-1:index);return;}
   if(key==='Enter'||key===' '){commit(options[active]!);return;}
   setActive(key==='Home'?0:key==='End'?options.length-1:Math.max(0,Math.min(options.length-1,active+(key==='ArrowDown'?1:-1))));return;
  }
  if(key.length===1&&!event.altKey&&!event.ctrlKey&&!event.metaKey){
   event.preventDefault();const now=Date.now(),query=(now-search.current.time<700?search.current.value:'')+key.toLowerCase();search.current={value:query,time:now};
   const found=options.findIndex(option=>option.label.toLowerCase().startsWith(query)||option.hex.toLowerCase().startsWith(query));
   if(!expanded)open(found<0?index:found);else if(found>=0)setActive(found);
  }
 };
 const possible=(next:number)=>{if(next < -25||next > 25)return false;const result=adjustColourTone(source,next);return !result.clamped||result.hex!==tone.hex;};
 const displayed=contrast?.effective??tone;
 const nextStep=(direction:-1|1)=>contrast?contrast[direction===-1?'darker':'lighter']?.steps??null:possible(steps+direction)?steps+direction:null;
 const darker=nextStep(-1),lighter=nextStep(1);
 const previewInk=contrastRatio(displayed.hex,'#000000')>=contrastRatio(displayed.hex,'#FFFFFF')?'#000000':'#FFFFFF';
 const groups=[...new Set(options.map(option=>option.group))];
 const title=part[0]!.toUpperCase()+part.slice(1);
 return <div ref={root} className="palette-tone-picker" role="group" aria-label={part==='backdrop'?'Modal backdrop colour':title+' colour'}>
  <span id={id+'-label'} className="palette-tone-label">{title} colour</span>
  {enhanced?<>
   <Button ref={trigger} variant="secondary" className="palette-tone-trigger" role={mobile?undefined:'combobox'} aria-labelledby={id+'-label '+id+'-value'} aria-expanded={expanded} aria-haspopup={mobile?'dialog':'listbox'} aria-controls={expanded?id+'-options':undefined} aria-activedescendant={expanded&&!mobile?id+'-option-'+active:undefined} onKeyDown={key} onClick={()=>expanded?close():open()}>
    <span aria-hidden="true" className="palette-tone-chip" style={{backgroundColor:source}}/>
    <span className="palette-tone-name" id={id+'-value'}><span>{sourceLabel}</span><code dir="ltr">{source.toUpperCase()}</code></span><svg aria-hidden="true" focusable="false" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><path d="m4 6 4 4 4-4"/></svg>
   </Button>
   <MenuOverlay surfaceRef={popup} triggerRef={trigger} initialFocusRef={mobile?popup:undefined} mobile={mobile} open={expanded} onOpenChange={setExpanded} position="custom" title={title+' colours'} id={id+'-options'} role="listbox" aria-label={title+' colours'} tabIndex={mobile?0:undefined} aria-activedescendant={expanded&&mobile?id+'-option-'+active:undefined} className="palette-tone-options ds-scrollbar--minor" onKeyDown={mobile?key:undefined}>
    {groups.map(group=><div key={group} role="group" aria-label={group}><div className="palette-tone-group" aria-hidden="true">{group}</div>{options.map((option,i)=>option.group!==group?null:<div role="option" key={option.hex} id={id+'-option-'+i} aria-selected={chosen.hex===option.hex} data-colour-hex={option.hex} data-colour-roles={option.roles.join(' ')} data-option-index={i} data-active={active===i} className="palette-tone-option" onPointerMove={()=>setActive(i)} onMouseDown={event=>event.preventDefault()} onClick={()=>commit(option)}>
     <span className="palette-tone-chip" aria-hidden="true" style={{backgroundColor:option.hex}}/><span className="palette-tone-name"><span>{option.label}</span><code dir="ltr">{option.hex}</code>{option.roles.length>1&&<small>{option.roles.length} shared roles</small>}</span><svg aria-hidden="true" focusable="false" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">{chosen.hex===option.hex&&<path d="m3 8 3 3 7-7"/>}</svg>
    </div>)}</div>)}
   </MenuOverlay>
  </>:<label className="palette-tone-native">{title} colour<select aria-label={title+' colour'} value={chosen.hex} onChange={event=>commit(options.find(option=>option.hex===event.target.value)!)}>{groups.map(group=><optgroup key={group} label={group}>{options.filter(option=>option.group===group).map(option=><option key={option.hex} value={option.hex}>{option.label} · {option.hex}</option>)}</optgroup>)}</select></label>}
  {(chosen.roles.length>1||chosen.neutralDefault&&chosen.roles.length>0)&&<details className="palette-tone-source"><summary>Shared colour roles</summary><p>This colour is used by several roles. Choose which role to follow when the theme changes.</p><label>Follow design role<select aria-label="Follow design role" value={selected??''} onChange={event=>onChange(event.target.value?event.target.value as ColourRole:undefined,steps)}>{chosen.neutralDefault&&<option value="">Neutral black · fixed default</option>}{chosen.roles.map(role=><option key={role} value={role}>{paletteRoleLabel(role)} · {role}</option>)}</select></label></details>}
  <div className="palette-tone-preview" style={{backgroundColor:displayed.hex,color:previewInk}}><span aria-hidden="true">Aa</span><code dir="ltr">{displayed.hex}</code></div>
  {contrast&&<div className="palette-tone-contrast" aria-live="polite" data-contrast-ratio={contrast.ratio} data-contrast-adjusted={contrast.adjusted}>
   <strong>{contrast.meetsContrast?'Contrast protected':'No passing tone available'}</strong>
   <span dir="ltr">{contrast.ratio.toFixed(2)}:1 against {contrastAgainst} · minimum {contrast.minimum}:1</span>
   <span>Requested <code dir="ltr">{contrast.requested.hex}</code></span>
   <span className="palette-tone-effective"><span aria-hidden="true" className="palette-tone-chip" style={{backgroundColor:contrast.effective.hex}}/>Rendered <code dir="ltr">{contrast.effective.hex}</code></span>
   {!contrast.meetsContrast?<span>This combination needs a different source or background; it must not be approved as accessible.</span>:contrast.adjusted?<span>{contrast.reason==='lightened'?'Lightened':'Darkened'} for contrast against the current {contrastAgainst}. Your saved role and steps are unchanged.</span>:<span>Your requested colour already meets this relationship.</span>}
  </div>}
  {toneAdjustment&&<><div className="palette-tone-adjust" role="group" aria-label={title+' lightness'}>
   <Button variant="secondary" size="small" aria-label={'Darken '+part+' by one step'} disabled={darker===null} onClick={()=>{if(darker!==null)onChange(selected,darker);}}>Darken</Button>
   <Button variant="secondary" size="small" disabled={steps===0} onClick={()=>onChange(selected,0)}>Original</Button>
   <Button variant="secondary" size="small" aria-label={'Lighten '+part+' by one step'} disabled={lighter===null} onClick={()=>{if(lighter!==null)onChange(selected,lighter);}}>Lighten</Button>
  </div>
  <output className="palette-tone-value" aria-live="polite">{steps===0?'Original colour':Math.abs(steps)+' step'+(Math.abs(steps)===1?'':'s')+(steps>0?' lighter':' darker')}{tone.clamped?' · Lightness limit reached':''}{tone.gamutReduced?' · Chroma adjusted for sRGB':''}</output>
  <small className="palette-tone-help">Each step changes OKLCH lightness by {colourToneStep}. {contrast?'The swatch shows the rendered colour. Lighten/Darken move from that shade within its contrast-safe range; repeated HEX values are skipped. Original resets your request, which may still need contrast correction.':'The role and steps follow the selected theme; opacity is applied separately.'}</small></>}
 </div>;
}
