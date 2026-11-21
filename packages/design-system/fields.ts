import {LayoutInputError} from './validation.js';
import {colourRoles,type ColourRole,type HexColour} from './01.tokens/colour-roles.js';
import {adjustColourTone} from './colour/tones.js';
import {resolveContrastTone} from './colour/contrast.js';
import {fieldSymbolMask} from './field-symbols.js';
import {defaultTextFieldAppearance,validateTextFieldAppearance,type TextFieldAppearance} from './text-field.js';
import {validateFieldLayout,type FieldLayoutPolicy} from './field-layout.js';
import {validateTextAreaSettings,validateDropdownSettings,defaultSelectThumbnailSettings,type TextAreaSettings,type DropdownSettings} from './field-elements.js';

export const fieldStates=['rest','hover','focus','active','invalid','disabled','readOnly','checked'] as const;
export const fieldBorderStyles=['solid','dashed','dotted','double'] as const;
export const fieldLabelPlacements=['above','beside','notched','inside','replacement'] as const;
export const fieldColourParts=['surface','text','border','placeholder','label','helper','error','indicator','innerRing','chevron','focusRing'] as const;
export const fieldKinds=['text','textarea','checkbox','radio','select'] as const;
export const fieldMotionParts=['control','label','helper','error','indicator','innerRing','chevron'] as const;
export const fieldMotionEffects=['none','smooth','lift','grow','rotate'] as const;
export const fieldIndicatorShapes=Object.freeze({checkbox:Object.freeze(['tick','cross','dash','square'] as const),radio:Object.freeze(['dot','ring','diamond'] as const),select:Object.freeze(['chevron','triangle','plus'] as const)});
export type FieldIndicators={readonly [K in keyof typeof fieldIndicatorShapes]?:typeof fieldIndicatorShapes[K][number]};
export const fieldAnatomies=Object.freeze({
 choice:Object.freeze(['flat','cutout','inset','raised','stroke','stamp','paper','bracket','glow','bare'] as const),
 presentation:Object.freeze(['inline','row','card','tile','segmented'] as const),
 indicatorPosition:Object.freeze(['start','end','corner'] as const),
 selectTrigger:Object.freeze(['outline','underline','filled','split','inset','raised','minimal'] as const),
 selectMenu:Object.freeze(['native','plain','divided','soft','rich','grid'] as const),
});
export type FieldAnatomy={readonly [K in keyof typeof fieldAnatomies]?:typeof fieldAnatomies[K][number]};
/** min, max and default; text sizes are em, indicator/innerRing are ratios, other sizes rem. */
export const fieldSizeRanges=Object.freeze({controlText:[.75,2,1],label:[.75,2,1],placeholder:[.75,2,1],helper:[.75,2,1],error:[.75,2,1],insetGap:[0,.5,.1875],insetWidth:[.0625,.1875,.0625],gap:[0,2,.375],optionGap:[0,2,.25],choice:[1,3,1.25],indicator:[.25,.75,.4],indicatorStroke:[.0625,.25,.125],innerRing:[.35,.9,.8],innerRingStroke:[.0625,.1875,.0625],chevron:[.5,2,1],chevronStroke:[.0625,.25,.125],minHeight:[2,6,2.75],paddingBlock:[0,2,.75]} as const);
for(const range of Object.values(fieldSizeRanges))Object.freeze(range);
export type FieldState=typeof fieldStates[number];
export type FieldColourPart=typeof fieldColourParts[number];
export type FieldKind=typeof fieldKinds[number];
export type FieldSize=keyof typeof fieldSizeRanges;
export type FieldMotionPart=typeof fieldMotionParts[number];
export type FieldMotionEffect=Exclude<typeof fieldMotionEffects[number],'none'>;
export type FieldMotion={readonly duration:number;readonly easing:'ease'|'ease-out'|'linear';readonly lift?:number;readonly scale?:number;readonly rotate?:number}&(
 {readonly effects:readonly FieldMotionEffect[];readonly effect?:never}|
 {readonly effect:typeof fieldMotionEffects[number];readonly effects?:never});
/** Older saved singular effects keep their exact meaning; new editors write lists. */
export function fieldMotionEffectsOf(motion?:FieldMotion):readonly FieldMotionEffect[]{
 return motion?.effects??(motion?.effect&&motion.effect!=='none'?Object.freeze([motion.effect]):Object.freeze([]));
}
export interface FieldAppearance {
 readonly textarea?:TextAreaSettings;
 readonly dropdown?:DropdownSettings;
 readonly borderStyle?:typeof fieldBorderStyles[number];
 readonly borderPlacement?:'box'|'bottom';
 readonly insetEdge?:boolean;
 readonly labelPlacement?:typeof fieldLabelPlacements[number];
 readonly floatingLabel?:boolean;
 readonly floatingLabelDuration?:number;
 readonly floatingLabelScale?:number;
 readonly disappearingLabel?:boolean;
 readonly colourSteps?:Readonly<Partial<Record<FieldState,Readonly<Partial<Record<FieldColourPart,number>>>>>>;
 readonly text?:TextFieldAppearance;
 readonly radius?:string;
 readonly borderWidth?:string;
 readonly paddingInline?:string;
 readonly density?:'comfortable'|'compact';
 readonly focusWidth?:number;
 readonly colours?:Readonly<Partial<Record<FieldState,Readonly<Partial<Record<FieldColourPart,ColourRole>>>>>>;
 readonly sizes?:Readonly<Partial<Record<FieldSize,number>>>;
 readonly motion?:Readonly<Partial<Record<FieldMotionPart,FieldMotion>>>;
 readonly indicators?:FieldIndicators;
 readonly radioRing?:boolean;
 readonly anatomy?:FieldAnatomy;
}
export interface FieldPolicy extends FieldAppearance {
 readonly layout?:FieldLayoutPolicy;
 readonly schema:'kanbien.fields/v1';
 readonly radius:string;
 readonly borderWidth:string;
 readonly paddingInline:string;
 readonly density:'comfortable'|'compact';
 readonly focusWidth:number;
 readonly elements?:Readonly<Partial<Record<FieldKind,FieldAppearance>>>;
}
export const defaultFieldPolicy:FieldPolicy=Object.freeze({schema:'kanbien.fields/v1',radius:'0.375rem',borderWidth:'0.0625rem',paddingInline:'0.875rem',density:'comfortable',focusWidth:2});
const fail=():never=>{throw new LayoutInputError('fields.policy');};
const record=(v:unknown,keys:readonly string[])=>{
 if(!v||typeof v!=='object'||Array.isArray(v)||![Object.prototype,null].includes(Object.getPrototypeOf(v)))return fail();
 const p=v as Record<string,unknown>;
 if(Object.keys(p).some(k=>!keys.includes(k)))return fail();
 return p;
};
function appearance(raw:unknown):FieldAppearance{
 const p=record(raw,['radius','borderWidth','paddingInline','density','focusWidth','colours','sizes','motion','indicators','radioRing','anatomy','text','borderStyle','borderPlacement','insetEdge','labelPlacement','floatingLabel','floatingLabelDuration','floatingLabelScale','disappearingLabel','colourSteps','textarea','dropdown']),out:Record<string,unknown>={};
 if(Object.hasOwn(p,'textarea'))out.textarea=validateTextAreaSettings(p.textarea);
 if(Object.hasOwn(p,'dropdown'))out.dropdown=validateDropdownSettings(p.dropdown);
 for(const [key,values]of [['borderStyle',fieldBorderStyles],['borderPlacement',['box','bottom']],['labelPlacement',fieldLabelPlacements]] as const)if(Object.hasOwn(p,key)){if(!(values as readonly unknown[]).includes(p[key]))return fail();out[key]=p[key];}
 if(Object.hasOwn(p,'floatingLabel')){if(typeof p.floatingLabel!=='boolean')return fail();out.floatingLabel=p.floatingLabel;}
 if(Object.hasOwn(p,'disappearingLabel')){if(typeof p.disappearingLabel!=='boolean')return fail();out.disappearingLabel=p.disappearingLabel;}
 for(const [key,min,max]of [['floatingLabelDuration',0,500],['floatingLabelScale',.75,1]] as const)if(Object.hasOwn(p,key)){const value=p[key];if(typeof value!=='number'||!Number.isFinite(value)||value<min||value>max)return fail();out[key]=value;}
 if(Object.hasOwn(p,'insetEdge')){if(typeof p.insetEdge!=='boolean')return fail();out.insetEdge=p.insetEdge;}
 if(Object.hasOwn(p,'colourSteps')){
  const states=record(p.colourSteps,fieldStates),steps:Record<string,unknown>={};
  for(const [state,values]of Object.entries(states)){const parts=record(values,fieldColourParts);if(Object.values(parts).some(v=>typeof v!=='number'||!Number.isInteger(v)||v < -25||v > 25))return fail();steps[state]=Object.freeze({...parts});}
  out.colourSteps=Object.freeze(steps);
 }
 if(Object.hasOwn(p,'text'))out.text=validateTextFieldAppearance(p.text);
 if(Object.hasOwn(p,'radioRing')){if(typeof p.radioRing!=='boolean')return fail();out.radioRing=p.radioRing;}
 if(Object.hasOwn(p,'anatomy')){
  const a=record(p.anatomy,Object.keys(fieldAnatomies));
  for(const [key,value]of Object.entries(a))if(!(fieldAnatomies[key as keyof FieldAnatomy] as readonly unknown[]).includes(value))return fail();
  out.anatomy=Object.freeze({...a});
 }
 const rem=(v:unknown,min:number,max:number)=>{
  if(typeof v!=='string'||v.length>20||!/^(0|[1-9]\d*)(\.\d+)?rem$/.test(v)||parseFloat(v)<min||parseFloat(v)>max)return fail();
  return v;
 };
 for(const [key,min,max]of [['radius',0,2],['borderWidth',.0625,.1875],['paddingInline',.5,2]] as const)if(Object.hasOwn(p,key))out[key]=rem(p[key],min,max);
 if(Object.hasOwn(p,'density')){if(!['comfortable','compact'].includes(p.density as string))return fail();out.density=p.density;}
 if(Object.hasOwn(p,'focusWidth')){if(typeof p.focusWidth!=='number'||!Number.isFinite(p.focusWidth)||p.focusWidth<2||p.focusWidth>4)return fail();out.focusWidth=p.focusWidth;}
 const colours:Partial<Record<FieldState,Partial<Record<FieldColourPart,ColourRole>>>>={};
 if(Object.hasOwn(p,'colours'))for(const [state,values]of Object.entries(record(p.colours,fieldStates))){
  const parts=record(values,fieldColourParts);
  if(Object.values(parts).some(v=>!colourRoles.includes(v as ColourRole)))return fail();
  colours[state as FieldState]=Object.freeze({...parts}) as Partial<Record<FieldColourPart,ColourRole>>;
 }
 if(Object.hasOwn(p,'colours'))out.colours=Object.freeze(colours);
 if(Object.hasOwn(p,'sizes')){
  const sizes=record(p.sizes,Object.keys(fieldSizeRanges));
  for(const [key,value]of Object.entries(sizes)){
   const [min,max]=fieldSizeRanges[key as FieldSize];
   if(typeof value!=='number'||!Number.isFinite(value)||value<min||value>max)return fail();
  }
  out.sizes=Object.freeze({...sizes});
 }
 if(Object.hasOwn(p,'motion')){
  const motions:Partial<Record<FieldMotionPart,FieldMotion>>={};
  for(const [part,rawMotion]of Object.entries(record(p.motion,fieldMotionParts))){
   const m=record(rawMotion,['effect','effects','duration','easing','lift','scale','rotate']);
   if(Object.hasOwn(m,'effect')===Object.hasOwn(m,'effects')||typeof m.duration!=='number'||!Number.isFinite(m.duration)||m.duration<0||m.duration>500||!['ease','ease-out','linear'].includes(m.easing as string))return fail();
   if(Object.hasOwn(m,'effect')&&!fieldMotionEffects.includes(m.effect as typeof fieldMotionEffects[number]))return fail();
   if(Object.hasOwn(m,'effects')&&(!Array.isArray(m.effects)||m.effects.length>4||new Set(m.effects).size!==m.effects.length||Array.from(m.effects).some(e=>e==='none'||!fieldMotionEffects.includes(e))))return fail();
   for(const [key,min,max]of [['lift',0,.5],['scale',1,1.25],['rotate',-180,180]] as const)if(Object.hasOwn(m,key)&&(typeof m[key]!=='number'||!Number.isFinite(m[key])||m[key]<min||m[key]>max))return fail();
   motions[part as FieldMotionPart]=Object.freeze({...m,...(Object.hasOwn(m,'effects')?{effects:Object.freeze(fieldMotionEffects.filter(e=>e!=='none'&&(m.effects as string[]).includes(e)))}:{})}) as FieldMotion;
  }
  out.motion=Object.freeze(motions);
 }
 if(Object.hasOwn(p,'indicators')){
  const shapes=record(p.indicators,Object.keys(fieldIndicatorShapes));
  for(const [kind,shape]of Object.entries(shapes))if(!(fieldIndicatorShapes[kind as keyof FieldIndicators] as readonly unknown[]).includes(shape))return fail();
  out.indicators=Object.freeze({...shapes});
 }
 return Object.freeze(out) as FieldAppearance;
}
export function validateFields(raw:unknown):FieldPolicy{
 const keys=['schema','radius','borderWidth','paddingInline','density','focusWidth'];
 const p=record(raw,[...keys,'colours','sizes','motion','indicators','radioRing','anatomy','text','elements','layout','borderStyle','borderPlacement','insetEdge','labelPlacement','floatingLabel','floatingLabelDuration','floatingLabelScale','disappearingLabel','colourSteps','textarea','dropdown']);
 if(keys.some(k=>!Object.hasOwn(p,k))||p.schema!=='kanbien.fields/v1')return fail();
 const {schema,elements,layout,...base}=p;
 const result={schema,...appearance(base),...(Object.hasOwn(p,'layout')?{layout:validateFieldLayout(layout)}:{})} as FieldPolicy;
 if(Object.hasOwn(p,'elements')){
  const entries=Object.entries(record(elements,fieldKinds)).map(([kind,value])=>[kind,appearance(value)]);
  return Object.freeze({...result,elements:Object.freeze(Object.fromEntries(entries))});
 }
 return Object.freeze(result);
}
/** Kind overrides inherit shared values, including individual state/part entries. */
export function resolveFieldAppearance(raw:unknown,kind?:FieldKind):FieldPolicy{
 const p=validateFields(raw);
 if(kind!==undefined&&!fieldKinds.includes(kind))return fail();
 const override=kind?p.elements?.[kind]:undefined;
 if(!override)return p;
 const colours:NonNullable<FieldAppearance['colours']>={...p.colours};
 const colourSteps:NonNullable<FieldAppearance['colourSteps']>={...p.colourSteps};
 for(const state of fieldStates)if(override.colours?.[state])Object.assign(colours,{[state]:Object.freeze({...p.colours?.[state],...override.colours[state]})});
 for(const state of fieldStates)if(override.colourSteps?.[state])Object.assign(colourSteps,{[state]:Object.freeze({...p.colourSteps?.[state],...override.colourSteps[state]})});
 return Object.freeze({...p,...override,colours:Object.freeze(colours),colourSteps:Object.freeze(colourSteps),sizes:Object.freeze({...p.sizes,...override.sizes}),motion:Object.freeze({...p.motion,...override.motion}),indicators:Object.freeze({...p.indicators,...override.indicators}),...(p.anatomy||override.anatomy?{anatomy:Object.freeze({...p.anatomy,...override.anatomy})}:{}),...(p.text||override.text?{text:Object.freeze({...p.text,...override.text})}:{})});
}
/** Saved requests are retained; foregrounds resolve against actual themed paint. */
export function resolveFieldColours(raw:unknown,roles:Readonly<Record<ColourRole,HexColour>>,state:FieldState='rest',receiver:string=roles['surface.page'],kind?:FieldKind){
 const p=resolveFieldAppearance(raw,kind);if(!fieldStates.includes(state))return fail();
 const fallback:Partial<Record<FieldColourPart,ColourRole>>={surface:state==='checked'?'action.primary.background':state==='disabled'||state==='readOnly'?'surface.section':'surface.raised',text:state==='checked'?'action.primary.foreground':state==='disabled'?'text.secondary':'text.primary',placeholder:'text.secondary',border:state==='invalid'?'status.error.foreground':state==='focus'||state==='active'?'focus.ring':'border.control',label:'text.primary',helper:'text.secondary',error:'status.error.foreground',focusRing:'focus.ring'};
 const request=(part:FieldColourPart)=>({role:p.colours?.[state]?.[part]??(state==='active'?p.colours?.focus?.[part]:undefined)??p.colours?.rest?.[part]??fallback[part]??'text.primary',steps:p.colourSteps?.[state]?.[part]??(state==='active'?p.colourSteps?.focus?.[part]:undefined)??p.colourSteps?.rest?.[part]??0});
 const source=request('surface'),surface=adjustColourTone(roles[source.role],source.steps);
 const report=(part:FieldColourPart,backgrounds:readonly string[],minimum:3|4.5)=>{const r=request(part);return resolveContrastTone(roles[r.role],r.steps,backgrounds,minimum);};
 const internal=['inside','notched','replacement'].includes(p.labelPlacement??p.text?.labelPlacement??'above');
 return Object.freeze({surface,text:report('text',[surface.hex],4.5),placeholder:report('placeholder',[surface.hex],4.5),border:report('border',[receiver],3),label:report('label',[internal?surface.hex:receiver],4.5),helper:report('helper',[receiver],4.5),error:report('error',[receiver],4.5),focusRing:report('focusRing',[receiver,surface.hex],3)});
}
/** Complete builder outputs isolate nested scopes; semantic defaults stay theme-relative. */
export function fieldVariables(raw:unknown,kind?:FieldKind,roles?:Readonly<Record<ColourRole,HexColour>>,receiver?:string):Readonly<Record<string,string>>{
 const p=resolveFieldAppearance(raw,kind),vars:Record<string,string>={
  '--ds-field-radius':p.radius,'--ds-field-border-width':p.borderWidth,'--ds-field-padding-inline':p.paddingInline,
  '--ds-field-padding-block':p.density==='compact'?'.5rem':'.75rem',
  '--ds-field-min-height':p.density==='compact'?'2.5rem':'2.75rem','--ds-field-focus-width':p.focusWidth+'px',
  '--ds-field-radio-ring-display':p.radioRing?'block':'none',
  '--ds-field-border-style':p.borderStyle??'solid',
  '--ds-field-label-duration':(p.floatingLabelDuration??150)+'ms',
  '--ds-field-label-scale':String(p.floatingLabelScale??.85),
  '--ds-dropdown-thumbnail-lines':String((p.dropdown?.thumbnail??defaultSelectThumbnailSettings).lines),
  '--ds-dropdown-thumbnail-radius':(p.dropdown?.thumbnail??defaultSelectThumbnailSettings).shape==='circle'?'50%':'0px',
 };
 for(const [key,values]of Object.entries(fieldAnatomies))vars['--ds-field-anatomy-'+key]=p.anatomy?.[key as keyof FieldAnatomy]??values[0];
 if(p.text)for(const [key,value]of Object.entries({...defaultTextFieldAppearance,...p.text}))vars['--ds-field-text-'+key.replace(/[A-Z]/g,c=>'-'+c.toLowerCase())]=value;
 if(kind==='textarea'&&p.textarea){
  const {width,height}=p.textarea;
  for(const key of ['min','initial','max'] as const){
   vars['--ds-textarea-width-'+key]=width.unit==='grid'?'100%':width[key]+(width.unit==='characters'?'ch':'dvw');
   vars['--ds-textarea-height-'+key]=height.unit==='viewport'?height[key]+'dvh':'calc('+height[key]+'lh + 2 * var(--ds-field-size-paddingBlock,.75rem) + 2 * var(--ds-field-border-width,.0625rem))';
  }
  vars['--ds-textarea-resize']=p.textarea.resize??(p.textarea.grow?'none':'vertical');
  vars['--ds-textarea-resize-min-width']=width.unit==='grid'?(100*width.min/width.initial)+'%':vars['--ds-textarea-width-min']!;
 }
 for(const [size,[,,fallback]]of Object.entries(fieldSizeRanges)){
  const value=p.sizes?.[size as FieldSize]??(size==='minHeight'?(p.density==='compact'?2.5:2.75):size==='paddingBlock'?(p.density==='compact'?.5:.75):fallback);
  const suffix=size==='indicator'||size==='innerRing'?'':['controlText','label','placeholder','helper','error'].includes(size)?'em':'rem';
  vars['--ds-field-size-'+size]=(size==='placeholder'?value/(p.sizes?.controlText??1):value)+suffix;
 }
 for(const part of fieldMotionParts){
  const m=p.motion?.[part],effects=fieldMotionEffectsOf(m);
  vars['--ds-field-motion-'+part+'-duration']=effects.length?m!.duration+'ms':'0ms';
  vars['--ds-field-motion-'+part+'-easing']=m?.easing??'ease-out';
  vars['--ds-field-motion-'+part+'-translate']=effects.includes('lift')?-(m?.lift??.125)+'rem':'0rem';
  vars['--ds-field-motion-'+part+'-scale']=effects.includes('grow')?String(m?.scale??1.04):'1';
  vars['--ds-field-motion-'+part+'-rotate']=effects.includes('rotate')?(m?.rotate??15)+'deg':'0deg';
  const properties:Readonly<Record<FieldMotionEffect,readonly string[]>>={smooth:['color','background-color','border-color','opacity','stroke-dashoffset'],lift:['translate'],grow:['scale'],rotate:['rotate']};
  vars['--ds-field-motion-'+part+'-transition']=effects.flatMap(effect=>properties[effect].map(property=>property+' '+m!.duration+'ms '+m!.easing)).join(',')||'none';
 }
 const choice=p.sizes?.choice??1.25,indicator=choice*(p.sizes?.indicator??.4);
 for(const kind of ['checkbox','radio','select'] as const){
  const size=kind==='select'?(p.sizes?.chevron??1):indicator,stroke=kind==='select'?(p.sizes?.chevronStroke??.125):(p.sizes?.indicatorStroke??.125);
  vars['--ds-field-symbol-'+kind]=fieldSymbolMask(p.indicators?.[kind]??fieldIndicatorShapes[kind][0],stroke/size*24);
 }
 for(const state of fieldStates)for(const part of fieldColourParts){
  const role=p.colours?.[state]?.[part];
  vars['--ds-field-'+state+'-'+part]=role?'var(--ds-colour-'+role.replaceAll('.','-')+')':'initial';
 }
 if(roles)for(const state of fieldStates){const resolved=resolveFieldColours(p,roles,state,receiver,kind);vars['--ds-field-'+state+'-surface']=resolved.surface.hex;for(const part of ['text','placeholder','border','label','helper','error','focusRing'] as const)vars['--ds-field-'+state+'-'+part]=resolved[part].effective.hex;}
 if(roles&&(kind==='checkbox'||kind==='radio'))for(const state of ['hover','focus','active','invalid'] as const){
  const checked={surface:'action.primary.background' as const,text:'action.primary.foreground' as const,...p.colours?.rest,...p.colours?.checked,...p.colours?.[state]};
  const selected={...p,colours:{...p.colours,[state]:checked},colourSteps:{...p.colourSteps,[state]:{...p.colourSteps?.rest,...p.colourSteps?.checked,...p.colourSteps?.[state]}}};
  const resolved=resolveFieldColours(selected,roles,state,receiver);
  vars['--ds-field-checked-'+state+'-surface']=resolved.surface.hex;
  for(const part of ['text','placeholder','border'] as const)vars['--ds-field-checked-'+state+'-'+part]=resolved[part].effective.hex;
 }
 return Object.freeze(vars);
}
export const compileFields=(raw:unknown,kind?:FieldKind)=>Object.entries(fieldVariables(raw,kind)).map(([k,v])=>k+':'+v+';').join('');
