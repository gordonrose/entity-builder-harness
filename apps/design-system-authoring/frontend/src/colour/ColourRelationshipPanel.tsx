import {useEffect,useRef,useState} from 'react';
import {composerHueFamilies,hueFamilyIds,type HueFamily,type ColourRelationship,type generateColourCandidates} from '@kanbien/colour-catalogue';
import {hexColour} from '@kanbien/design-system/colour';

type Field={key:keyof ColourRelationship;label:string;min:number;max:number;step:number};
const relationships=[
 {value:0,label:'Same hue'},
 {value:30,label:'Nearby hue — clockwise'},
 {value:-30,label:'Nearby hue — anticlockwise'},
 {value:180,label:'Complementary'},
 {value:150,label:'Split complementary — clockwise'},
 {value:-150,label:'Split complementary — anticlockwise'},
 {value:120,label:'Triadic — clockwise'},
 {value:-120,label:'Triadic — anticlockwise'},
];
const common:Field[]=[
 {key:'lightnessOffset',label:'Lightness shift from primary',min:-.8,max:.8,step:.01},
 {key:'lightnessSpread',label:'Lightness variation (±)',min:0,max:.3,step:.01},
 {key:'chromaFactor',label:'Chroma multiplier from primary',min:.1,max:2,step:.05},
 {key:'minimumPrimaryContrast',label:'Minimum contrast to primary',min:1,max:21,step:.1},
 {key:'minimumSeparation',label:'Minimum OKLab separation',min:0,max:.5,step:.01},
];
type Props={stage:'secondary'|'accent';primary:string;secondary:string;selected:string;options:ColourRelationship;family:HueFamily|null;onFamily:(family:HueFamily|null)=>void;result:ReturnType<typeof generateColourCandidates>|null;error:string;onChange:(value:ColourRelationship)=>void;onSelect:(hex:string)=>void;onClose:()=>void};
export function ColourRelationshipPanel({stage,primary,secondary,selected,options,family,onFamily,result,error,onChange,onSelect,onClose}:Props){
 const [draft,setDraft]=useState(selected),[hexError,setHexError]=useState('');
 useEffect(()=>{setDraft(selected);setHexError('');},[selected]);
 const applyHex=()=>{try{const input=draft.trim(),hex=hexColour(input.startsWith('#')?input:'#'+input);onSelect(hex);setDraft(hex);setHexError('');}catch{setHexError('Enter a six-digit HEX colour, for example #D4EAFF.');}};
 const heading=useRef<HTMLHeadingElement>(null);
 useEffect(()=>{heading.current?.focus();},[stage]);
 const title=stage==='secondary'?'Secondary':'Accent';
 const fields=stage==='secondary'?common:[...common,{key:'minimumSecondaryContrast',label:'Minimum contrast to secondary',min:1,max:21,step:.1} as Field];
 return <section id="composer-relationship-panel" className="composer-panel-content" aria-labelledby="composer-panel-title" onKeyDown={e=>{if(e.key==='Escape'){e.stopPropagation();onClose();}}}>
  <div className="composer-panel-heading"><h2 id="composer-panel-title" tabIndex={-1} ref={heading}>{title} relationship</h2><button type="button" onClick={onClose} aria-label="Back to colour settings">Back to colour settings</button></div>
  <p className="colour-note">Primary {primary}{stage==='accent'&&<> · Secondary {secondary}</>}. Candidates update automatically. Select a swatch to preview it.</p>
  <form className="composer-primary" noValidate onSubmit={e=>{e.preventDefault();applyHex();}}>
   <label htmlFor={`composer-${stage}-hex`}>{title} HEX</label>
   <input id={`composer-${stage}-hex`} value={draft} spellCheck={false} autoComplete="off" aria-invalid={!!hexError} aria-describedby={`composer-${stage}-${hexError?'error':'hint'}`} onChange={e=>{setDraft(e.target.value);setHexError('');}}/>
   <button type="submit">Apply {stage} HEX</button>
   {hexError&&<p id={`composer-${stage}-error`} role="alert">{hexError}</p>}
   <p id={`composer-${stage}-hint`} className="colour-note">Exact HEX overrides suggestion filters. Theme and applied-role treatments still govern how it appears on the page.</p>
  </form>
  <div className="composer-controls">
   <fieldset><legend>{title} controls</legend>
    <label>Suggested hue family<select value={family??''} onChange={e=>onFamily(e.target.value?e.target.value as HueFamily:null)}><option value="">Any family</option>{hueFamilyIds.map(id=><option key={id} value={id}>{composerHueFamilies[id].label}</option>)}</select></label>
    <label>Relationship to primary<select value={options.hueOffset} onChange={e=>onChange({...options,hueOffset:Number(e.target.value)})}>{relationships.map(relationship=><option key={relationship.value} value={relationship.value}>{relationship.label}</option>)}</select></label>
    {stage==='accent'&&<label>Relationship to secondary<select value={options.secondaryHueOffset} onChange={e=>onChange({...options,secondaryHueOffset:Number(e.target.value)})}>{relationships.map(relationship=><option key={relationship.value} value={relationship.value}>{relationship.label}</option>)}</select></label>}
    <label>Relationship flexibility<select value={options.hueTolerance} onChange={e=>onChange({...options,hueTolerance:Number(e.target.value)})}><option value={15}>Focused</option><option value={30}>Balanced</option><option value={60}>Broad</option><option value={180}>Any hue — contrast and separation only</option></select></label>
    <details><summary>Advanced settings</summary><div className="composer-advanced">
     {fields.map(field=><label key={field.key}>{field.label}<input type="number" value={Number.isFinite(options[field.key])?options[field.key]:''} min={field.min} max={field.max} step={field.step} required onChange={e=>onChange({...options,[field.key]:e.target.valueAsNumber})}/></label>)}
    </div></details>
   </fieldset>
  </div>
  {error&&<p role="alert">{error}</p>}
  <p role="status">{result?result.candidates.length?`${result.candidates.length} candidates from ${result.eligibleCount} distinct matches.`:'No colours satisfy these settings. Choose another hue family, increase relationship flexibility, or adjust Advanced settings.':'Enter valid settings to see candidates.'}</p>
  {family&&<p className="colour-note">Suggestions must belong to {composerHueFamilies[family].label} and satisfy the relationships below. Use Any hue flexibility to explore the family without hue-offset restrictions. Your selected colour stays unchanged until you apply a HEX or choose a swatch.</p>}
  {result&&(result.primaryNeutral||result.secondaryNeutral)&&<p className="colour-note">Neutral anchor: using a fixed reference hue and, for neutral primary, reference chroma 0.12. This does not imply the grey has that hue.</p>}
  <div className="composer-candidates" aria-label={`${title} candidates`}>
   {result?.candidates.map(candidate=>{
    const contrastLabel=`${selected===candidate.hex?'Selected · ':''}${candidate.primaryContrast.toFixed(2)}:1 primary${candidate.secondaryContrast!==null?` · ${candidate.secondaryContrast.toFixed(2)}:1 secondary`:''}`;
    const adjustment=candidate.gamutReduced||candidate.bounded?'Adjusted to sRGB':'';
    return <button type="button" key={candidate.hex} aria-label={`Use ${stage} ${candidate.hex} ${contrastLabel}${adjustment?' '+adjustment:''}`} aria-pressed={selected===candidate.hex} onClick={()=>onSelect(candidate.hex)}>
    <span className="composer-candidate-colour" style={{backgroundColor:candidate.hex}} aria-hidden="true"/>
    <strong>{candidate.hex}</strong>{' '}<small>{contrastLabel}</small>
    {adjustment&&<>{' '}<small>{adjustment}</small></>}
   </button>;})}
  </div>
  <details><summary>How relationships work</summary><p>Named relationships use the OKLCH hue wheel, not a paint-mixing wheel. Clockwise and anticlockwise offer the two alternatives for nearby, split-complementary and triadic relationships. Flexibility determines how closely candidates follow those relationships; Any hue removes the hue restriction. Lightness is 0–1. Chroma samples 65%, 100% and 135% of the requested multiplier; colours outside sRGB lose chroma. Filters use the final HEX values.</p><p>Accent candidates must satisfy both relationships, both contrast filters and separation from both anchors. These rules may produce no results. Near-neutral candidates are excluded because their hue is not meaningful.</p><p>Contrast here compares swatches, not proposed text roles. The specimen validates text roles separately. Geometric compatibility is not a guarantee of visual harmony.</p></details>
 </section>;
}
