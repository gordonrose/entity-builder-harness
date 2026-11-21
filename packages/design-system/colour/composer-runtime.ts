import {hexColour,colourRecord,ColourInputError} from '../01.tokens/schema/colour.schema.js';
import {adjustColourTone,colourToneScale,type ColourTone} from './tones.js';
import {colourRoles,colourVariable,type HexColour,type ColourRole} from '../01.tokens/colour-roles.js';
import {validateDarkSurfaces,validateDesertSurfaces,type ColourTheme} from '../01.tokens/schema/colour-themes.schema.js';
import {toOklch,toSrgbHex} from './conversions.js';
import {contrastRatio} from './values.js';
import {validateColourPairs} from '../02.resolvers/colour/validateColourPairs.js';
const clamp=(n:number,min:number,max:number)=>Math.max(min,Math.min(max,n));
export interface ComposerPreview {
 readonly selection:{readonly primary:HexColour;readonly secondary:HexColour;readonly theme:ColourTheme};
 readonly roles:Record<ColourRole,HexColour>;
 readonly pairs:ReturnType<typeof validateColourPairs>;
 readonly variables:Record<string,HexColour>;
}
export const composerRoleSources={
 'banner.background':'primary','action.secondary.background':'secondary','accent.background':'accent',
 'surface.page':'primary','surface.section':'secondary','surface.raised':'primary','accent.subtle':'accent',
 'text.link':'primary',
} as const;
export type ComposerRole=keyof typeof composerRoleSources;
const roleRecipes={
 'pale':{label:'Pale tint',tone:.88,chroma:.18},
 'soft':{label:'Soft tint',tone:.65,chroma:.4},
 'light':{label:'Light tint',tone:.35,chroma:.75},
 'source':{label:'Source tone',tone:0,chroma:1},
 'muted':{label:'Muted tone',tone:0,chroma:.3},
 'shade':{label:'Soft shade',tone:-.25,chroma:.8},
 'deep':{label:'Deep shade',tone:-.55,chroma:.65},
 'ink':{label:'Ink shade',tone:-.8,chroma:.4},
} as const;
export type ComposerVariant=keyof typeof roleRecipes;
export interface ComposerToneTreatment {readonly kind:'tone';readonly base:ComposerVariant|'default';readonly steps:number}
export type ComposerTreatment=ComposerVariant|ComposerToneTreatment;
export type ComposerTreatments=Partial<Record<ColourRole,ComposerTreatment>>;
export function composerToneBase(value:ComposerTreatment|undefined):ComposerVariant|'default'{return typeof value==='string'?value:value?.base??'default';}
function toneTreatment(raw:unknown):ComposerToneTreatment{
 const p=colourRecord(raw,['kind','base','steps']);
 if(p.kind!=='tone'||typeof p.base!=='string'||(p.base!=='default'&&!Object.hasOwn(roleRecipes,p.base))||!Number.isInteger(p.steps)||Number(p.steps)<-25||Number(p.steps)>25)throw new ColourInputError();
 return Object.freeze({kind:'tone',base:p.base as ComposerToneTreatment['base'],steps:p.steps as number});
}
function roleVariant(source:HexColour,role:ComposerRole,theme:ColourTheme,variant:ComposerVariant):HexColour{
 const recipe=roleRecipes[variant],base=toOklch(source);
 let l=recipe.tone>=0?base.l+(1-base.l)*recipe.tone:base.l*(1+recipe.tone),c=base.c*recipe.chroma,h=base.h;
 const reading=role.startsWith('surface.'),subtle=role==='accent.subtle';
 if(role==='text.link'){
  // Keep source hue, with a readable tone on every supported reading surface.
  l=theme==='dark'?.78+l*.18:.26+l*.18;c=Math.min(c,.16);
 }else if(theme==='dark'&&(reading||subtle||role==='banner.background'||role==='action.secondary.background')){
  const ceiling=role==='surface.page'?.17:role==='surface.section'?.21:role==='banner.background'?.22:.25;
  // Compress the relative tone into a near-black band; preserve source hue.
  l=.08+l*(ceiling-.08);c=Math.min(c,role==='surface.page'?.01:.015);
 }else if((theme==='desert'&&(reading||subtle))){
  // Leave headroom for sRGB gamut reduction to retain a measurable warm tint.
  l=.915+l*.055;c=clamp(c,.02,.045);h=clamp(h,65,95);
 }else if(reading||subtle){
  // Shared reading ink stays safe across all three independently edited surfaces.
  l=.92+l*.075;c=Math.min(c,.035);
 }
 return toSrgbHex({l,c,h}).hex;
}
function composerPreview(primaryHex:string,secondaryHex:string,accentHex:string,theme:ColourTheme,treatments:ComposerTreatments,neutralHex:string|undefined,checkPairs:boolean):ComposerPreview{
 if(!['light','dark','desert'].includes(theme))throw new RangeError('Invalid composer theme');
 const primary=hexColour(primaryHex),secondary=hexColour(secondaryHex),accent=hexColour(accentHex);
 const neutral=neutralHex===undefined?undefined:hexColour(neutralHex);
 const ink=(background:HexColour):HexColour=>contrastRatio('#FFFFFF',background)>contrastRatio('#000000',background)?'#FFFFFF':'#000000';
 const pale=(hex:HexColour)=>{const c=toOklch(hex);return toSrgbHex({l:.96,c:Math.min(c.c,.025),h:c.h}).hex;};
 const section=pale(secondary),subtle=pale(accent);
 const roles:Record<ColourRole,HexColour>={
  'surface.page':'#FAFAFA','surface.section':section,'surface.raised':'#FFFFFF',
  'text.primary':'#111111','text.secondary':'#444444','text.link':'#1F2937','border.control':'#475569','focus.ring':'#1F2937',
  'banner.background':primary,'banner.foreground':ink(primary),
  'action.primary.background':primary,'action.primary.foreground':ink(primary),'action.primary.hover':primary,'action.primary.active':primary,
  'action.secondary.background':secondary,'action.secondary.foreground':ink(secondary),
  'accent.background':accent,'accent.foreground':ink(accent),'accent.subtle':subtle,'accent.on-subtle':ink(subtle),
  'status.success.background':'#DCFCE7','status.success.foreground':'#14532D',
  'status.warning.background':'#FEF3C7','status.warning.foreground':'#78350F',
  'status.error.background':'#FEE2E2','status.error.foreground':'#7F1D1D',
  'status.info.background':'#DBEAFE','status.info.foreground':'#1E3A8A',
 };
 if(theme==='dark'){
  const shade=(hex:HexColour,l:number,c:number)=>{const source=toOklch(hex);return toSrgbHex({l,c:Math.min(source.c,c),h:source.h}).hex;};
  const surfaces=validateDarkSurfaces({page:shade(primary,.16,.008),section:shade(secondary,.20,.012),raised:shade(primary,.24,.015),banner:shade(primary,.21,.012)});
  Object.assign(roles,{
   'surface.page':surfaces.page,'surface.section':surfaces.section,'surface.raised':surfaces.raised,
   'text.primary':'#F5F5F5','text.secondary':'#CCCCCC','text.link':'#E2E8F0','border.control':'#94A3B8','focus.ring':'#E2E8F0',
   'banner.background':surfaces.banner,'banner.foreground':ink(surfaces.banner),
   'action.secondary.background':surfaces.raised,'action.secondary.foreground':ink(surfaces.raised),
   'accent.subtle':shade(accent,.24,.015),'accent.on-subtle':'#FFFFFF',
   'status.success.background':'#10291B','status.success.foreground':'#DCFCE7',
   'status.warning.background':'#30230D','status.warning.foreground':'#FEF3C7',
   'status.error.background':'#301519','status.error.foreground':'#FEE2E2',
   'status.info.background':'#122438','status.info.foreground':'#DBEAFE',
  });
 }else if(theme==='desert'){
  const sand=(l:number,c:number)=>toSrgbHex({l,c,h:80}).hex;
  const surfaces=validateDesertSurfaces({page:sand(.96,.025),section:sand(.92,.035),raised:sand(.98,.015)});
  Object.assign(roles,{'surface.page':surfaces.page,'surface.section':surfaces.section,'surface.raised':surfaces.raised,'accent.subtle':surfaces.section,'accent.on-subtle':ink(surfaces.section)});
 }
 roles['text.link']=roleVariant(primary,'text.link',theme,'source');
 if(neutral){
  const n=toOklch(neutral),paint=(l:number,c:number,h=n.h)=>toSrgbHex({l,c:Math.min(n.c,c),h}).hex;
  Object.assign(roles,theme==='dark'?{
   'surface.page':paint(.16,.008),'surface.raised':paint(.24,.015),
   'text.primary':paint(.96,.008),'text.secondary':paint(.82,.008),'border.control':paint(.75,.01),'focus.ring':paint(.9,.008),
  }:{
   ...(theme==='light'?{'surface.page':paint(.985,.006),'surface.raised':paint(.997,.004)}:{}),
   'text.primary':paint(.19,.012),'text.secondary':paint(.4,.012),'border.control':paint(.43,.01),'focus.ring':paint(.28,.01),
  });
 }
 if(!treatments||typeof treatments!=='object'||Array.isArray(treatments)||![Object.prototype,null].includes(Object.getPrototypeOf(treatments)))throw new RangeError('Invalid composer treatments');
 const sources={primary,secondary,accent};
 const pairedInk:Partial<Record<ColourRole,ColourRole>>={'banner.background':'banner.foreground','action.primary.background':'action.primary.foreground','action.secondary.background':'action.secondary.foreground','accent.background':'accent.foreground','accent.subtle':'accent.on-subtle',
  'status.success.background':'status.success.foreground','status.warning.background':'status.warning.foreground','status.error.background':'status.error.foreground','status.info.background':'status.info.foreground'};
 // Explicit foreground edits win, even if serialised before their background.
 const entries=Object.entries(treatments).sort(([a],[b])=>Number(Object.hasOwn(pairedInk,b))-Number(Object.hasOwn(pairedInk,a)));
 for(const [key,value] of entries){
  if(!(colourRoles as readonly string[]).includes(key))throw new RangeError('Invalid composer treatment');
  const role=key as ColourRole,recipeRole=Object.hasOwn(composerRoleSources,key)?key as ComposerRole:null;
  const previous=roles[role];
  const source=recipeRole?(neutral&&(role==='surface.page'||role==='surface.raised')?neutral:sources[composerRoleSources[recipeRole]]):undefined;
  if(typeof value==='string'){
   if(!Object.hasOwn(roleRecipes,value))throw new RangeError('Invalid composer treatment');
   if(!recipeRole||!source)throw new ColourInputError();
   roles[role]=roleVariant(source,recipeRole,theme,value as ComposerVariant);
  }else{
   const tone=toneTreatment(value);
   if(tone.base!=='default'&&(!recipeRole||!source))throw new ColourInputError();
   const base=tone.base==='default'?roles[role]:roleVariant(source!,recipeRole!,theme,tone.base);
   roles[role]=adjustColourTone(base,tone.steps).hex;
  }
  const foreground=pairedInk[role];if(foreground&&roles[role]!==previous)roles[foreground]=ink(roles[role]);
 }
 const surfaces={page:roles['surface.page'],section:roles['surface.section'],raised:roles['surface.raised']};
 if(checkPairs&&theme==='dark')validateDarkSurfaces({...surfaces,banner:roles['banner.background']});
 if(checkPairs&&theme==='desert')validateDesertSurfaces(surfaces);
 return {selection:{primary,secondary,theme},roles,pairs:checkPairs?validateColourPairs(roles):[],
  variables:Object.fromEntries(colourRoles.map(role=>[colourVariable(role),roles[role]])) as Record<string,HexColour>};
}
/** Optional Neutral is opt-in; omitting it preserves the original palette. */
export function resolveComposerPreview(primary:string,secondary:string,accent:string,theme:ColourTheme='light',treatments:ComposerTreatments={},neutral?:string):ComposerPreview{
 return composerPreview(primary,secondary,accent,theme,treatments,neutral,true);
}
export function composerRoleVariants(primary:string,secondary:string,accent:string,theme:ColourTheme,role:ComposerRole,treatments:ComposerTreatments={},neutral?:string){
 if(!Object.hasOwn(composerRoleSources,role))throw new RangeError('Invalid composer role');
 // Validate caller state before enumerating; a bad input is not an empty palette.
 resolveComposerPreview(primary,secondary,accent,theme,treatments,neutral);
 const variants:{id:ComposerVariant;label:string;hex:HexColour}[]=[];
 for(const id of Object.keys(roleRecipes) as ComposerVariant[]){
  let hex:HexColour;
  try{hex=resolveComposerPreview(primary,secondary,accent,theme,{...treatments,[role]:id},neutral).roles[role];}
  catch(error){if(error instanceof ColourInputError)continue;throw error;}
  const duplicate=variants.findIndex(candidate=>candidate.hex===hex);
  const candidate={id,label:roleRecipes[id].label,hex};
  if(duplicate<0)variants.push(candidate);else if(composerToneBase(treatments[role])===id)variants[duplicate]=candidate;
 }
 return variants;
}

export interface ComposerRoleTones {readonly original:HexColour;readonly steps:number;readonly tones:readonly (ColourTone&{readonly available:boolean})[];readonly darkerAvailable:boolean;readonly lighterAvailable:boolean}
/** Availability is checked against the whole selected theme, not a swatch alone. */
export function composerRoleTones(primary:string,secondary:string,accent:string,theme:ColourTheme,role:ColourRole,treatments:ComposerTreatments={},neutral?:string):ComposerRoleTones{
 if(!(colourRoles as readonly string[]).includes(role))throw new ColourInputError();
 resolveComposerPreview(primary,secondary,accent,theme,treatments,neutral);
 const selected=treatments[role],base=composerToneBase(selected),steps=typeof selected==='object'?selected.steps:0;
 const withoutTone={...treatments};if(base==='default')delete withoutTone[role];else withoutTone[role]=base;
 // Inspection may show a base that is unsafe until its selected offset applies.
 // Only this private calculation bypasses pair checks; public application never does.
 const original=composerPreview(primary,secondary,accent,theme,withoutTone,neutral,false).roles[role];
 const available=(steps:number)=>{if(steps < -25||steps > 25)return false;try{
  resolveComposerPreview(primary,secondary,accent,theme,{...treatments,[role]:{kind:'tone',base,steps}},neutral);return true;
 }catch(error){if(error instanceof ColourInputError)return false;throw error;}};
 const current=adjustColourTone(original,steps).hex;
 const changesOrHasHeadroom=(next:number)=>{if(next < -25||next > 25)return false;const tone=adjustColourTone(original,next);return !tone.clamped||tone.hex!==current;};
 return Object.freeze({original,steps,tones:Object.freeze(colourToneScale(original,steps).map(tone=>Object.freeze({...tone,available:available(tone.steps)}))),
  darkerAvailable:changesOrHasHeadroom(steps-1)&&available(steps-1),
  lighterAvailable:changesOrHasHeadroom(steps+1)&&available(steps+1)});
}
