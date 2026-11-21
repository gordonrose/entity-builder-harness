import {useEffect,useState} from "react";
import {artDirection} from "@kanbien/design-catalogue";
import {colourCatalogue,type ColourDirection} from "@kanbien/design-catalogue/colour";
import {hexColour,type HexColour,type ColourTheme} from "@kanbien/design-system/colour";

function SeedInput({label,value,onChange}:{label:string;value:HexColour;onChange:(v:HexColour)=>void}) {
 const [draft,setDraft]=useState<string>(value),[invalid,setInvalid]=useState(false);
 useEffect(()=>{setDraft(value);setInvalid(false);},[value]);
 const id=label.toLowerCase().replaceAll(" ","-");
 return <div className="colour-seed-entry"><label htmlFor={id}>{label}</label><div>
  <input type="color" aria-label={label+" picker"} value={value} onChange={e=>onChange(hexColour(e.target.value))}/>
  <input id={id} value={draft} spellCheck={false} maxLength={7} aria-invalid={invalid} aria-describedby={invalid?id+"-error":undefined}
   onChange={e=>{setDraft(e.target.value);setInvalid(false);}}
   onBlur={()=>{try{onChange(hexColour(draft));setInvalid(false);}catch{setInvalid(true);}}}
   onKeyDown={e=>{if(e.key==="Enter"){e.preventDefault();try{onChange(hexColour(draft));setInvalid(false);}catch{setInvalid(true);}}}}/>
 </div>{invalid&&<p id={id+"-error"} role="alert">Use six HEX digits, for example #2563EB. The last valid colour is still applied.</p>}</div>;
}
export function ColourControls({direction,recipe,primary,secondary,onDirection,onRecipe,onPrimary,onSecondary,theme,themes,onTheme,includeLegacy=true,completeChoices=[],fixed=false}:{
 direction:ColourDirection;recipe:string;primary:HexColour;secondary:HexColour|null;
 onDirection:(id:string)=>void;onRecipe:(id:string)=>void;onPrimary:(v:HexColour)=>void;onSecondary:(v:HexColour|null)=>void;
 theme:ColourTheme;themes:readonly ColourTheme[];onTheme:(theme:ColourTheme)=>void;includeLegacy?:boolean;completeChoices?:readonly {id:string;label:string}[];fixed?:boolean;
}) {
 return <>
  <label htmlFor="colour-direction">Reference direction</label>
  <select id="colour-direction" value={direction.direction} onChange={e=>onDirection(e.target.value)}>
   {colourCatalogue.directions.map(d=><option key={d.direction} value={d.direction}>{artDirection.references.find(r=>r.id===d.direction)?.label??d.direction}</option>)}
  </select>
  <label htmlFor="colour-pairing">Colour pairing</label><select id="colour-pairing" value={recipe} onChange={e=>onRecipe(e.target.value)}>
   {completeChoices.length>0&&<optgroup label="Complete colourways">{completeChoices.map(c=><option key={c.id} value={c.id}>{c.label}</option>)}</optgroup>}
   <optgroup label="Direction-led pairings">{direction.recipes.filter(r=>r.version===4).map(r=><option key={r.id} value={r.id}>{r.label}</option>)}</optgroup>
   {includeLegacy&&<optgroup label="Legacy treatments — retained">{direction.recipes.filter(r=>r.version===1).map(r=><option key={r.id} value={r.id}>{r.label}</option>)}</optgroup>}
  </select>
  {fixed?<p className="colour-note">This complete colourway keeps its primary, secondary, accent and ink together. Choose a generated pairing to experiment with primary colours.</p>:<>
  <fieldset className="colour-presets"><legend>Primary presets</legend>{colourCatalogue.presets.map(p=><label key={p.id} title={p.label+" "+p.hex}>
   <input type="radio" name="primary-preset" value={p.hex} checked={primary===p.hex} onChange={()=>onPrimary(p.hex)} aria-label={p.label+" "+p.hex}/>
   <span style={{backgroundColor:p.hex}} aria-hidden="true"/><small>{p.label}</small>
  </label>)}</fieldset>
  <SeedInput label="Primary HEX" value={primary} onChange={onPrimary}/>
  <label className="colour-checkbox"><input type="checkbox" checked={secondary!==null} onChange={e=>onSecondary(e.target.checked?"#D97706":null)}/> Set secondary colour</label>
  {secondary!==null?<><SeedInput label="Secondary HEX" value={secondary} onChange={onSecondary}/><p className="colour-note">Your secondary is a preference mapped within the selected accepted palette.</p></>:<p className="colour-note">Primary, secondary and accent resolve within the direction’s accepted palette.</p>}
  </>}
  <label htmlFor="colour-theme">Theme</label><select id="colour-theme" disabled={themes.length<2} value={theme} onChange={e=>{const selected=themes.find(t=>t===e.target.value);if(selected)onTheme(selected);}}>{themes.map(t=><option key={t} value={t}>{t==="light"?"Default":t==="dark"?"Dark":"Desert"}</option>)}</select>
  <p className="colour-note">{fixed?"Default, Dark and Desert each use a complete authored set. No colours are independently substituted.":recipe.endsWith("--near-white")?"Near-white uses white reading surfaces in Default, near-black in Dark and warm parchment in Desert.":themes.length>1?"Default, near-black Dark and warm parchment Desert. Hero and accents retain the selected direction.":"Retained legacy treatment: Default only. Current direction-led pairings support Dark and Desert."}</p>
  <details className="colour-disclosure"><summary>Spectra</summary><p className="colour-note">Single extremes and neutral only. Mixed/leaning treatments have not been authored.</p>
   {artDirection.axes.map(axis=>{
    const first=axis.positions[0]!.id,last=axis.positions[4]!.id;
    const position=direction.direction===first?0:direction.direction===last?2:1;
    return <div className="colour-axis" key={axis.id}><label htmlFor={"colour-axis-"+axis.id}>{axis.label}</label>
     <input id={"colour-axis-"+axis.id} type="range" min={0} max={2} step={1} value={position} aria-valuetext={position===0?first:position===2?last:"neutral"}
      onChange={e=>onDirection(e.target.value==="0"?first:e.target.value==="2"?last:"neutral")}/>
     <div><span>{first}</span><span>{last}</span></div>
    </div>;
   })}
  </details>
 </>;
}
