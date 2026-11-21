import {hexColour,toOklch,toSrgbHex,contrastRatio,hueDistance,meaningfulColourChroma,type HexColour} from '@kanbien/design-system/colour';
import {classifyColour} from './classify-colour.js';
import {hueFamilyIds,type HueFamily} from './classification-config.js';

/** Reference swatches seed exploration; final membership uses the catalogue classifier. */
export const composerHueFamilies:Readonly<Record<HueFamily,{readonly label:string;readonly reference:HexColour}>>={
 red:{label:'Red',reference:'#FF0000'},redOrange:{label:'Red-orange',reference:'#FF4000'},
 orange:{label:'Orange',reference:'#FF8000'},yellowOrange:{label:'Yellow-orange',reference:'#FFBF00'},
 yellow:{label:'Yellow',reference:'#FFFF00'},yellowGreen:{label:'Yellow-green',reference:'#80FF00'},
 green:{label:'Green',reference:'#00FF00'},blueGreen:{label:'Blue-green / cyan',reference:'#00FFFF'},
 blue:{label:'Blue',reference:'#0000FF'},blueViolet:{label:'Blue-violet',reference:'#5500FF'},
 violet:{label:'Violet',reference:'#AA00FF'},redViolet:{label:'Red-violet / magenta',reference:'#FF00AA'},
};
export function composerHueFamily(hex:string):HueFamily|null{
 const colour=classifyColour(hex);
 if(colour.oklch.c<meaningfulColourChroma)return null;
 return hueFamilyIds.reduce((best,id)=>colour.hueFamily[id]>colour.hueFamily[best]?id:best,hueFamilyIds[0]);
}

export interface ColourRelationship {
 readonly hueOffset:number;
 readonly secondaryHueOffset:number;
 readonly hueTolerance:number;
 readonly lightnessOffset:number;
 readonly lightnessSpread:number;
 readonly chromaFactor:number;
 readonly minimumPrimaryContrast:number;
 readonly minimumSecondaryContrast:number;
 readonly minimumSeparation:number;
 readonly neutralHue:number;
}
export const secondaryRelationship:ColourRelationship={hueOffset:180,secondaryHueOffset:0,hueTolerance:30,lightnessOffset:.2,lightnessSpread:.08,chromaFactor:.35,minimumPrimaryContrast:1,minimumSecondaryContrast:1,minimumSeparation:.04,neutralHue:30};
export const accentRelationship:ColourRelationship={...secondaryRelationship,lightnessOffset:-.3,lightnessSpread:.1,chromaFactor:.8,minimumSecondaryContrast:3};
const limits:Record<keyof ColourRelationship,readonly[number,number]>={hueOffset:[-180,180],secondaryHueOffset:[-180,180],hueTolerance:[5,180],lightnessOffset:[-.8,.8],lightnessSpread:[0,.3],chromaFactor:[.1,2],minimumPrimaryContrast:[1,21],minimumSecondaryContrast:[1,21],minimumSeparation:[0,.5],neutralHue:[0,360]};
export function validateColourRelationship(value:ColourRelationship){
 if(!value||typeof value!=='object'||Object.keys(value).length!==Object.keys(limits).length)throw new RangeError('Invalid colour relationship');
 for(const key of Object.keys(limits) as (keyof ColourRelationship)[]){const [min,max]=limits[key],v=value[key];if(typeof v!=='number'||!Number.isFinite(v)||v<min||v>max)throw new RangeError('Invalid colour relationship: '+key);}
 return {...value};
}
const wrap=(h:number)=>(h%360+360)%360;
const clamp=(n:number,min:number,max:number)=>Math.max(min,Math.min(max,n));
function distance(a:ReturnType<typeof toOklch>,b:ReturnType<typeof toOklch>){
 const radians=Math.PI/180;
 return Math.hypot(a.l-b.l,a.c*Math.cos(a.h*radians)-b.c*Math.cos(b.h*radians),a.c*Math.sin(a.h*radians)-b.c*Math.sin(b.h*radians));
}
export interface ColourCandidate {
 readonly hex:HexColour;
 readonly primaryContrast:number;
 readonly secondaryContrast:number|null;
 readonly primarySeparation:number;
 readonly secondarySeparation:number|null;
 readonly primaryHueError:number;
 readonly secondaryHueError:number|null;
 readonly gamutReduced:boolean;
 readonly bounded:boolean;
 readonly actual:ReturnType<typeof toOklch>;
}
/** Bounded geometric exploration, not aesthetic ranking or catalogue/mood matching. */
export function generateColourCandidates(primaryHex:string,secondaryHex:string|null,raw:ColourRelationship,family:HueFamily|null=null){
 if(family!==null&&!hueFamilyIds.includes(family))throw new RangeError('Invalid composer hue family');
 const options=validateColourRelationship(raw),primary=hexColour(primaryHex),secondary=secondaryHex===null?null:hexColour(secondaryHex);
 const p=toOklch(primary),s=secondary?toOklch(secondary):null;
 const primaryNeutral=p.c<meaningfulColourChroma,secondaryNeutral=s!==null&&s.c<meaningfulColourChroma;
 const primaryTarget=wrap((primaryNeutral?options.neutralHue:p.h)+options.hueOffset);
 const secondaryTarget=s?wrap((secondaryNeutral?options.neutralHue:s.h)+options.secondaryHueOffset):null;
 const hues=[primaryTarget,...(secondaryTarget===null?[]:[secondaryTarget])].flatMap(h=>[-1,-.5,0,.5,1].map(t=>wrap(h+t*options.hueTolerance)));
 if(family!==null){const anchor=toOklch(composerHueFamilies[family].reference).h;for(let offset=-30;offset<=30;offset+=5)hues.push(wrap(anchor+offset));}
 const seen=new Set<string>(),all:ColourCandidate[]=[];
 for(const h of hues)for(const spread of[-1,-.5,0,.5,1])for(const factor of[.65,1,1.35]){
  const l=p.l+options.lightnessOffset+spread*options.lightnessSpread;
  const c=(primaryNeutral?.12:p.c)*options.chromaFactor*factor;
  const mapped=toSrgbHex({l:clamp(l,0,1),c:clamp(c,0,.4),h}),actual=toOklch(mapped.hex);
  if(seen.has(mapped.hex)||actual.c<meaningfulColourChroma)continue;
  const primaryHueError=hueDistance(actual.h,primaryTarget),secondaryHueError=secondaryTarget===null?null:hueDistance(actual.h,secondaryTarget);
  const primaryContrast=contrastRatio(primary,mapped.hex),secondaryContrast=secondary?contrastRatio(secondary,mapped.hex):null;
  const primarySeparation=distance(p,actual),secondarySeparation=s?distance(s,actual):null;
  if(primaryHueError>options.hueTolerance||(secondaryHueError!==null&&secondaryHueError>options.hueTolerance)||
   primaryContrast<options.minimumPrimaryContrast||(secondaryContrast!==null&&secondaryContrast<options.minimumSecondaryContrast)||
   primarySeparation<options.minimumSeparation||(secondarySeparation!==null&&secondarySeparation<options.minimumSeparation)||mapped.hex===primary||mapped.hex===secondary)continue;
  if(family!==null&&composerHueFamily(mapped.hex)!==family)continue;
  seen.add(mapped.hex);all.push({hex:mapped.hex,actual,primaryContrast,secondaryContrast,primarySeparation,secondarySeparation,primaryHueError,secondaryHueError,gamutReduced:mapped.gamutReduced,bounded:l<0||l>1||c>.4});
 }
 // Spread the bounded preview across the eligible set, rather than showing just
 // its first hue/lightness cluster. This order is not a quality score.
 const count=Math.min(24,all.length),candidates=count<2?all:Array.from({length:count},(_,i)=>all[Math.round(i*(all.length-1)/(count-1))]!);
 return {version:'colour-composer-v1' as const,candidates,eligibleCount:all.length,primaryNeutral,secondaryNeutral};
}

export {resolveComposerPreview,composerRoleSources,composerRoleVariants,type ComposerPreview,type ComposerRole,type ComposerVariant,type ComposerTreatments} from '@kanbien/design-system/colour';
