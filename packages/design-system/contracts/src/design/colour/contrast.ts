import {ColourInputError,contrastRatio,hexColour} from './values.js';
import {adjustColourTone,type ColourTone} from './tones.js';

/** Requirements are supplied by the consuming component, not editable presets. */
export type ContrastMinimum=3|4.5|7;
export interface ContrastTone {
 readonly requested:ColourTone;
 readonly effective:ColourTone;
 /** Adjacent distinct, passing tones from effective paint; null at safe limits. */
 readonly darker:ColourTone|null;
 readonly lighter:ColourTone|null;
 /** Lowest unrounded contrast against the supplied opaque adjacent colours. */
 readonly ratio:number;
 readonly minimum:ContrastMinimum;
 readonly adjusted:boolean;
 readonly meetsContrast:boolean;
 readonly reason:'unchanged'|'lightened'|'darkened'|'no-passing-tone';
}

/** Find the nearest passing governed step without changing the saved request. */
export function resolveContrastTone(source:string,steps:number,backgrounds:readonly string[],minimum:ContrastMinimum):ContrastTone {
 const requested=adjustColourTone(source,steps);
 if(!Array.isArray(backgrounds)||backgrounds.length===0||backgrounds.length>16||![3,4.5,7].includes(minimum))throw new ColourInputError();
 const adjacent=Array.from(backgrounds,hexColour);
 const ratio=(tone:ColourTone)=>Math.min(...adjacent.map(background=>contrastRatio(tone.hex,background)));
 const neighbour=(effective:ColourTone,direction:-1|1):ColourTone|null=>{
  for(let step=effective.steps+direction;step>=-25&&step<=25;step+=direction){
   const tone=adjustColourTone(source,step);
   if(tone.hex===effective.hex)continue;
   // Do not jump across a failing interval into the opposite contrast branch.
   return ratio(tone)>=minimum?tone:null;
  }
  return null;
 };
 const report=(effective:ColourTone,value:number):ContrastTone=>Object.freeze({requested,effective,darker:value>=minimum?neighbour(effective,-1):null,lighter:value>=minimum?neighbour(effective,1):null,ratio:value,minimum,adjusted:effective.hex!==requested.hex,meetsContrast:value>=minimum,reason:value<minimum?'no-passing-tone':effective.hex===requested.hex?'unchanged':effective.steps>steps?'lightened':'darkened'});
 const initial=ratio(requested);
 if(initial>=minimum)return report(requested,initial);
 let best=requested,bestRatio=initial;
 for(let distance=1;distance<=50;distance++){
  const passing:{tone:ColourTone;ratio:number}[]=[];
  for(const step of [steps-distance,steps+distance]){
   if(step < -25||step > 25)continue;
   const tone=adjustColourTone(source,step),value=ratio(tone);
   // A failed search reports the strongest available result; it never claims success.
   if(value>bestRatio){best=tone;bestRatio=value;}
   if(value>=minimum)passing.push({tone,ratio:value});
  }
  // Equal step-distance: stronger contrast first, then lower step for exact ties.
  passing.sort((a,b)=>b.ratio-a.ratio||a.tone.steps-b.tone.steps);
  if(passing.length)return report(passing[0]!.tone,passing[0]!.ratio);
 }
 return report(best,bestRatio);
}
