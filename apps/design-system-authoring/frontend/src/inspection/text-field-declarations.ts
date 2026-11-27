import {fieldLabelColumnWidths,fieldBorderStyles,fieldBorderPlacements,fieldDensities,fieldLabelPlacements,fieldLengthRanges,fieldNumericRanges,fieldSizeRanges,fieldTextSizeSteps,fieldMotionRanges,fieldMotionEffects,fieldMotionEasings,fieldMotionEffectsOf,colourToneStepRange,textFieldConstructions,textFieldLabels,textFieldWidths,textFieldAlignments,validateFields,type FieldPolicy,type FieldMotion,type FieldState,type FieldColourPart} from '@kanbien/design-system';
import {colourRoles} from '@kanbien/design-system/colour';
import {resolveFieldAppearance,type FieldAppearance} from '@kanbien/design-system';

export const textFieldGroups=['Size and spacing','Background and borders','Text','Labels','Interaction states','Motion'] as const;
type Group=typeof textFieldGroups[number];
export interface TextFieldScope {readonly group:Group;readonly state?:FieldState}
export interface TextFieldDeclaration {
 readonly property:string;readonly path:readonly string[];readonly label:string;readonly group:Group;
 readonly choices?:readonly string[];readonly range?:readonly [number,number,number];readonly unit?:string;
 readonly kind?:'number'|'boolean'|'motion';readonly state?:FieldState;readonly part?:FieldColourPart;readonly tone?:boolean;
 readonly description:string;
}
type DeclarationDefinition=Omit<TextFieldDeclaration,'description'>;
export const textFieldColourStates=['rest','hover','focus','active','invalid','disabled','readOnly'] as const;
export const textFieldColourParts=[['surface','Background'],['text','Entered text'],['border','Border'],['placeholder','Placeholder'],['label','Label'],['helper','Helper text'],['error','Error text'],['focusRing','Focus ring']] as const;
export const textFieldMotionParts=['control','label','helper','error'] as const;
const length=(property:string,key:keyof typeof fieldLengthRanges,label:string):DeclarationDefinition=>({property,path:[key],label,group:key==='paddingInline'?'Size and spacing':'Background and borders',range:fieldLengthRanges[key],unit:'rem'});
const numeric=(property:string,key:keyof typeof fieldNumericRanges,label:string,group:Group,unit=''):DeclarationDefinition=>({property,path:[key],label,group,range:fieldNumericRanges[key],unit,kind:'number'});
const toggle=(property:string,key:string,label:string,group:Group):DeclarationDefinition=>({property,path:[key],label,group,choices:['true','false'],kind:'boolean'});
const sizeNames={controlText:'Entered text size',label:'Label text size',placeholder:'Placeholder text size',helper:'Helper text size',error:'Error text size',minHeight:'Minimum height',paddingBlock:'Vertical padding',insetGap:'Inset border gap',insetWidth:'Inset border width',gap:'Label and message gap'};
const sizeProperties={controlText:'font-size',label:'--field-label-font-size',placeholder:'--field-placeholder-font-size',helper:'--field-helper-font-size',error:'--field-error-font-size',minHeight:'min-height',paddingBlock:'padding-block',insetGap:'--field-inset-gap',insetWidth:'--field-inset-width',gap:'--field-gap'};
const explanations:Readonly<Record<string,string>>={
 'border-radius':'Rounds the corners of the text field. Zero makes the corners square.',
 'border-style':'Chooses how the field border is drawn, such as a solid or dashed line.',
 'padding-inline':'Space inside the field on the left and right of its content. This follows the reading direction.',
 'border-width':'Thickness of the outer field border; this does not change the focus ring.',
 '--field-border-placement':'Draws the border around the whole field or along its bottom edge only.',
 '--field-inset-edge':'Adds a second edge inside the field. Inset border gap and width control that inner edge.',
 '--field-density':'Chooses comfortable or compact default height and vertical padding. Explicit size overrides still take precedence.',
 '--field-focus-width':'Thickness of the visible keyboard-focus outline, measured in pixels.',
 '--field-construction':'Chooses the field structure: how its border, background and label are arranged together.',
 '--field-width':'Chooses the preferred field width. The field still fits within the space its layout provides.',
 'text-align':'Aligns the entered text within the field, independently of the label position.',
 '--field-label-column-width':'Allocates a shared width to labels so controls in neighbouring rows line up. Narrow layouts can place labels above controls.',
 '--field-label-placement':'Places the label relative to its control, including above, beside or inside it.',
 '--field-construction-label-placement':'Chooses the construction-specific label position when no shared label-placement override is set.',
 '--field-floating-label':'Allows an inside label to move out of the typing area when the field is focused or contains a value.',
 '--field-floating-label-duration':'Time taken for the floating label to move, in milliseconds. Reduced-motion preferences are still respected.',
 '--field-floating-label-scale':'Size of the raised floating label relative to its normal size. A value of 1 keeps the same size.',
 '--field-disappearing-label':'Hides a replacement-style label while the field is focused or contains text; it does not remove the accessible field name.',
 'font-size':'Size of the text entered into the field, relative to the surrounding field text size.',
 '--field-label-font-size':'Size of the field label relative to the surrounding field text size.',
 '--field-placeholder-font-size':'Size of the hint shown inside an empty field, relative to the field text size.',
 '--field-helper-font-size':'Size of the supporting instructions beneath the field, relative to the field text size.',
 '--field-error-font-size':'Size of the validation message beneath the field, relative to the field text size.',
 'min-height':'The minimum height of the control. Content and accessibility requirements can make it taller.',
 'padding-block':'Space inside the control above and below its content, measured in rem.',
 '--field-inset-gap':'Space between the outer border and the optional inner edge.',
 '--field-inset-width':'Thickness of the optional inner edge. This is separate from the outer border width.',
 '--field-gap':'Space between the control, its label and its supporting messages.',
};
const stateDescriptions:Readonly<Record<FieldState,string>>={rest:'in its normal resting state',hover:'while the pointer is over it',focus:'while it has focus',active:'while it is being activated or edited',checked:'when it is selected',invalid:'when it has a validation error',disabled:'when interaction is disabled',readOnly:'when its value can be read but not changed'};
function describeDeclaration(d:DeclarationDefinition):string{
 let explanation:string;
 if(d.state&&d.part){
  const part=textFieldColourParts.find(([key])=>key===d.part)![1].toLowerCase();
  explanation=d.tone?`Adjusts the ${part} colour along the shared tone scale ${stateDescriptions[d.state]}. Zero keeps the selected role's tone.`:`Chooses the shared colour role for the ${part} ${stateDescriptions[d.state]}. The current theme resolves the colour; shared contrast protection still applies.`;
 }else if(d.kind==='motion'){
  const part={control:'control',label:'label',helper:'supporting instructions',error:'error message'}[d.path[1] as 'control'|'label'|'helper'|'error'];
  explanation=`Chooses the ${part}'s animation effects, duration and easing (how movement speeds up or slows down). Reduced-motion preferences still apply.`;
 }else explanation=explanations[d.property]!;
 if(!explanation)throw new Error('A text-field declaration is missing its editor description.');
 return explanation+' Choose inherit to use the shared or inherited setting instead of a Text Field override.';
}

/** One editor mapping. Choices, ranges, defaults and admission stay with shared contracts. */
const declarationDefinitions:readonly DeclarationDefinition[]=[
 length('border-radius','radius','Corner radius'),
 {property:'border-style',path:['borderStyle'],label:'Border style',group:'Background and borders',choices:fieldBorderStyles},
 length('padding-inline','paddingInline','Horizontal padding'),length('border-width','borderWidth','Border width'),
 {property:'--field-border-placement',path:['borderPlacement'],label:'Border placement',group:'Background and borders',choices:fieldBorderPlacements},
 toggle('--field-inset-edge','insetEdge','Inset double edge','Background and borders'),
 {property:'--field-density',path:['density'],label:'Density',group:'Size and spacing',choices:fieldDensities},
 numeric('--field-focus-width','focusWidth','Focus ring width','Interaction states','px'),
 {property:'--field-construction',path:['text','construction'],label:'Construction',group:'Background and borders',choices:textFieldConstructions},
 {property:'--field-width',path:['text','width'],label:'Text field width',group:'Size and spacing',choices:textFieldWidths},
 {property:'text-align',path:['text','alignment'],label:'Text alignment',group:'Text',choices:textFieldAlignments},
 {property:'--field-label-column-width',path:['labelColumnWidth'],label:'Label column width',group:'Labels',choices:fieldLabelColumnWidths},
 {property:'--field-label-placement',path:['labelPlacement'],label:'Label placement',group:'Labels',choices:fieldLabelPlacements},
 {property:'--field-construction-label-placement',path:['text','labelPlacement'],label:'Construction label fallback',group:'Labels',choices:textFieldLabels},
 toggle('--field-floating-label','floatingLabel','Floating label','Labels'),
 numeric('--field-floating-label-duration','floatingLabelDuration','Floating label duration','Labels','ms'),
 numeric('--field-floating-label-scale','floatingLabelScale','Floating label scale','Labels'),
 toggle('--field-disappearing-label','disappearingLabel','Disappearing label','Labels'),
 ...Object.entries(fieldTextSizeSteps).map(([name,step])=>{
  const key=name as keyof typeof fieldTextSizeSteps,[min,max]=fieldSizeRanges[key],font=['controlText','label','placeholder','helper','error'].includes(key);
  return {property:sizeProperties[key],path:['sizes',key],label:sizeNames[key],group:key==='label'?'Labels':font?'Text':key==='insetGap'||key==='insetWidth'?'Background and borders':'Size and spacing',range:[min,max,step],kind:'number',unit:font?'em':'rem'} as DeclarationDefinition;
 }),
 ...textFieldColourStates.flatMap(state=>textFieldColourParts.flatMap(([part,label])=>{
  const property='--field-'+state.replace(/[A-Z]/g,c=>'-'+c.toLowerCase())+'-'+part.replace(/[A-Z]/g,c=>'-'+c.toLowerCase());
  const group:Group=state!=='rest'||part==='focusRing'?'Interaction states':part==='surface'||part==='border'?'Background and borders':part==='label'?'Labels':'Text';
  return [
   {property,path:['colours',state,part],label:label+' colour',group,choices:colourRoles,state,part},
   {property:property+'-tone',path:['colourSteps',state,part],label:label+' colour tone',group,range:[colourToneStepRange.minimum,colourToneStepRange.maximum,1],kind:'number',state,part,tone:true},
  ] as DeclarationDefinition[];
 })),
 ...textFieldMotionParts.map(part=>({property:'--field-'+part+'-motion',path:['motion',part],label:part+' motion',group:'Motion',kind:'motion'} as DeclarationDefinition)),
];
export const textFieldDeclarations:readonly TextFieldDeclaration[]=declarationDefinitions.map(d=>({...d,description:describeDeclaration(d)}));

export function readTextFieldPath(value:unknown,path:readonly string[]):unknown{
 return path.reduce<unknown>((value,key)=>value&&typeof value==='object'?(value as Record<string,unknown>)[key]:undefined,value);
}
export function formatFieldMotion(motion:FieldMotion){
 const effects=fieldMotionEffectsOf(motion);
 return [...(effects.length?effects:['none']),motion.duration+'ms',motion.easing,...(['lift','scale','rotate'] as const).filter(key=>motion[key]!==undefined).map(key=>key+'('+motion[key]+(key==='lift'?'rem':key==='rotate'?'deg':'')+')')].join(' ');
}
function formatValue(value:unknown,declaration:TextFieldDeclaration):string{
 if(value===undefined)return 'inherit';
 return declaration.kind==='motion'?formatFieldMotion(value as FieldMotion):String(value)+(typeof value==='number'?declaration.unit??'':'');
}
export function textFieldDeclarationValue(policy:FieldPolicy,declaration:TextFieldDeclaration){return formatValue(readTextFieldPath(policy.elements?.text,declaration.path),declaration);}
export function fieldPresetNumbers(range:readonly [number,number,number],current?:number){
 const [min,max,step]=range;
 return [...new Set([...Array.from({length:Math.round((max-min)/step)+1},(_,i)=>Number((min+i*step).toFixed(6))),...(current===undefined?[]:[current])])].sort((a,b)=>a-b);
}
export function textFieldDeclarationOptions(policy:FieldPolicy,declaration:TextFieldDeclaration){
 const current=textFieldDeclarationValue(policy,declaration);
 const values=declaration.range?fieldPresetNumbers(declaration.range).map(n=>n+(declaration.unit??'')):declaration.choices??[];
 return [...new Set(['inherit',...values,...(current==='inherit'?[]:[current])])];
}
export function textFieldScopeDeclarations(scope?:TextFieldScope){
 return textFieldDeclarations.filter(d=>!scope||d.group===scope.group&&(!scope.state||!d.state||d.state===scope.state));
}
export function formatTextFieldDeclarations(policy:FieldPolicy,patch:Readonly<Record<string,string>>={},scope?:TextFieldScope){
 return textFieldScopeDeclarations(scope).map(declaration=>declaration.property+': '+(patch[declaration.property]??textFieldDeclarationValue(policy,declaration))+';').join('\n');
}

function parseMotion(source:string,current?:FieldMotion):FieldMotion|undefined{
 const effects:string[]=[],params:Record<string,number>={};let duration:number|undefined,easing:FieldMotion['easing']|undefined;
 for(const token of source.split(/\s+/)){
  if((fieldMotionEffects as readonly string[]).includes(token)){if(effects.includes(token))return;effects.push(token);continue;}
  if((fieldMotionEasings as readonly string[]).includes(token)){if(easing!==undefined)return;easing=token as FieldMotion['easing'];continue;}
  const ms=/^(\d+(?:\.\d+)?)ms$/.exec(token);
  if(ms){if(duration!==undefined)return;duration=Number(ms[1]);continue;}
  const parameter=/^(lift|scale|rotate)\((-?\d+(?:\.\d+)?)(rem|deg)?\)$/.exec(token);
  if(!parameter)return;
  const key=parameter[1] as 'lift'|'scale'|'rotate';
  if(Object.hasOwn(params,key)||parameter[3]!==({lift:'rem',scale:undefined,rotate:'deg'} as const)[key])return;
  params[key]=Number(parameter[2]);
 }
 if(!effects.length||effects.includes('none')&&effects.length!==1||duration===undefined||easing===undefined)return;
 for(const [key,value]of Object.entries({duration,...params})){
  const name=key as keyof typeof fieldMotionRanges;
  if(!fieldPresetNumbers(fieldMotionRanges[name],current?.[name]).includes(value))return;
 }
 return {effects:effects.filter(effect=>effect!=='none') as NonNullable<FieldMotion['effects']>,duration,easing,...params};
}
function writePath(target:Record<string,unknown>,path:readonly string[],value:unknown){
 const [key,...rest]=path;if(!key)return;
 if(!rest.length){if(value===undefined)delete target[key];else target[key]=value;return;}
 const child={...(target[key] as Record<string,unknown>|undefined)};writePath(child,rest,value);
 if(Object.keys(child).length)target[key]=child;else delete target[key];
}
type DeclarationResult={ok:true;policy:FieldPolicy}|{ok:false;message:string};
/** Atomic subset replacement. No source text is ever evaluated or assigned as CSS. */
export function applyTextFieldDeclarations(policy:FieldPolicy,source:string,scope?:TextFieldScope):DeclarationResult{
 const declarations=textFieldScopeDeclarations(scope);
 const values=new Map<string,unknown>();
 for(const raw of source.split(';')){
  const line=raw.trim();if(!line)continue;
  const parts=line.split(':');
  if(parts.length!==2)return {ok:false,message:'Use property: preset; declarations only. Selectors, comments and CSS rules are not supported.'};
  const property=parts[0]!.trim(),value=parts[1]!.trim(),declaration=declarations.find(entry=>entry.property===property);
  if(!declaration)return {ok:false,message:'Unsupported property. Choose a property from the selected settings group.'};
  if(values.has(property))return {ok:false,message:'Each property may appear only once.'};
  const previous=readTextFieldPath(policy.elements?.text,declaration.path);
  let decoded:unknown;
  if(value!=='inherit'){
   if(value===textFieldDeclarationValue(policy,declaration))decoded=previous;
   else if(declaration.kind==='motion')decoded=parseMotion(value,(previous??readTextFieldPath(resolveFieldAppearance(policy,'text'),declaration.path)) as FieldMotion|undefined);
   else if(textFieldDeclarationOptions(policy,declaration).includes(value))decoded=declaration.kind==='number'?Number(declaration.unit?value.slice(0,-declaration.unit.length):value):declaration.kind==='boolean'?value==='true':value;
   if(decoded===undefined)return {ok:false,message:'Choose an allowed preset for '+property+' from its dropdown, or use inherit.'};
  }
  values.set(property,decoded);
 }
 const own:Record<string,unknown>={...policy.elements?.text};
 for(const declaration of declarations)writePath(own,declaration.path,values.get(declaration.property));
 const elements={...policy.elements};if(Object.keys(own).length)elements.text=own as FieldAppearance;else delete elements.text;
 try{return {ok:true,policy:validateFields({...policy,elements})};}
 catch{return {ok:false,message:'The field settings could not be applied. The working design has not changed.'};}
}

/** Validate one selection against the current policy, preserving other settings. */
export function updateTextFieldDeclaration(policy:FieldPolicy,property:string,value:string,scope:TextFieldScope):DeclarationResult{
 if(!textFieldScopeDeclarations(scope).some(d=>d.property===property))return {ok:false,message:'This property is not in the selected section.'};
 return applyTextFieldDeclarations(policy,formatTextFieldDeclarations(policy,{[property]:value},scope),scope);
}
