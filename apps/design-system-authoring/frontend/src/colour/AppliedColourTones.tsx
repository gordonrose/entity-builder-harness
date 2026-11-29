import {contrastRatio,type ColourRole,type ComposerRoleTones} from '@kanbien/design-system/colour';

function ToneIcon({kind}:{kind:'selected'|'original'|'unavailable'|'lighter'|'darker'}){
 return <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
  {kind==='selected'?<path d="m3 8 3 3 7-7"/>:kind==='original'?<circle cx="8" cy="8" r="3" fill="currentColor" stroke="none"/>:kind==='unavailable'?<path d="m4 4 8 8m0-8-8 8"/>:<><path d="M3 8h10"/>{kind==='lighter'&&<path d="M8 3v10"/>}</>}
 </svg>;
}

export function AppliedColourTones({role,current,scale,onTone}:{role:ColourRole;current:string;scale:ComposerRoleTones;onTone:(steps:number)=>void}){
 const label=(steps:number)=>steps===0?'Original':`${Math.abs(steps)} step${Math.abs(steps)===1?'':'s'} ${steps>0?'lighter':'darker'}`;
 return <div className="composer-tone-controls" data-tone-role={role}>
  <div className="composer-tone-caption"><span>Light</span><span>Dark</span></div>
  <div className="composer-tone-strip" role="group" aria-label={`${role} tone scale`}>
   {scale.tones.map(tone=><button type="button" key={tone.steps} className="composer-tone-swatch"
    style={{backgroundColor:tone.hex,color:contrastRatio(tone.hex,'#FFFFFF')>contrastRatio(tone.hex,'#000000')?'#FFFFFF':'#000000'}}
    aria-label={`${role}: ${label(tone.steps)}, ${tone.hex}${tone.available?'':', unavailable: contrast or theme limit'}`}
    aria-pressed={tone.hex===current} aria-disabled={!tone.available}
    title={`${label(tone.steps)} · ${tone.hex}${tone.available?'':' · Unavailable: contrast or theme limit'}${tone.gamutReduced?' · Chroma reduced to fit sRGB':''}${tone.clamped?' · Lightness limit':''}`}
    onClick={()=>{if(tone.available)onTone(tone.steps);}}>
     {(tone.hex===current||tone.steps===0||!tone.available)&&<ToneIcon kind={tone.hex===current?'selected':tone.steps===0?'original':'unavailable'}/>}
    </button>)}
  </div>
  <div className="composer-tone-footer"><span>{label(scale.steps)}</span><div>
   <button type="button" aria-label={`Darken ${role} by one step`} disabled={!scale.darkerAvailable} onClick={()=>onTone(scale.steps-1)}><ToneIcon kind="darker"/></button>
   <button type="button" aria-label={`Restore ${role} original tone`} disabled={scale.steps===0} onClick={()=>onTone(0)}>Original</button>
   <button type="button" aria-label={`Lighten ${role} by one step`} disabled={!scale.lighterAvailable} onClick={()=>onTone(scale.steps+1)}><ToneIcon kind="lighter"/></button>
  </div></div>
  <small className="composer-tone-base">● Original <code>{scale.original}</code>{scale.steps!==0&&<> → applied <code>{current}</code></>}</small>
 </div>;
}
