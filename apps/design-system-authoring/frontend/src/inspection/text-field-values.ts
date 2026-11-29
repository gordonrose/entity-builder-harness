import {defaultFieldLabelColumnWidth,resolveFieldAppearance,fieldVariables,fieldColourRequest,resolveFieldColours,defaultTextFieldAppearance,fieldMotionEffectsOf,type FieldPolicy,type FieldState} from '@kanbien/design-system';
import type {ColourRole,HexColour} from '@kanbien/design-system/colour';
import {formatFieldMotion,readTextFieldPath,textFieldDeclarationValue,textFieldColourParts,type TextFieldDeclaration} from './text-field-declarations';
import {textFieldSurfaceConstruction} from '@kanbien/design-system-contracts/design/text-field';

export interface TextFieldValue {readonly property:string;readonly label:string;readonly configured:string;readonly value:string;readonly source:string;readonly target:string}
/** These are the same immutable declarations used to generate the surface CSS. */
export function describeTextFieldConstruction(){
 const {part,selector,source,declarations}=textFieldSurfaceConstruction;
 return declarations.map(declaration=>({...declaration,target:part,selector,source,locked:true as const}));
}
function declarationTarget({path,part}:TextFieldDeclaration):string{
 const key=path[1];
 if(part)return {surface:'Control surface',text:'Entered text',border:'Control border',placeholder:'Placeholder',label:'Label',helper:'Helper text',error:'Error text',focusRing:'Focus indicator',indicator:'Selection indicator',innerRing:'Inner ring',chevron:'Dropdown indicator'}[part];
 if(path[0]==='motion')return {control:'Control',label:'Label',helper:'Helper text',error:'Error text'}[key as 'control'|'label'|'helper'|'error'];
 if(path[0]==='sizes'){
  const targets:Readonly<Record<string,string>>={controlText:'Entered text',label:'Label',placeholder:'Placeholder',helper:'Helper text',error:'Error text',gap:'Field layout'};
  return targets[key!]??'Control';
 }
 if(['labelPlacement','floatingLabel','floatingLabelDuration','floatingLabelScale','disappearingLabel'].includes(path[0]!))return 'Label';
 if(path[0]==='labelColumnWidth'||path[0]==='text'&&key==='width')return 'Field layout';
 if(path[0]==='text'&&key==='labelPlacement')return 'Label';
 if(path[0]==='text'&&key==='construction')return 'Field construction';
 return 'Control';
}
/** Read-only projection of the same shared resolver used by the field, never saved values. */
export function describeTextFieldValues(policy:FieldPolicy,roles:Readonly<Record<ColourRole,HexColour>>,receiver:string,declarations:readonly TextFieldDeclaration[]):readonly TextFieldValue[]{
 const effective=resolveFieldAppearance(policy,'text'),variables=fieldVariables(policy,'text');
 const paints=new Map<FieldState,ReturnType<typeof resolveFieldColours>>();
 const origin=(path:readonly string[])=>readTextFieldPath(policy.elements?.text,path)!==undefined?'Text Field override':readTextFieldPath(policy,path)!==undefined?'Inherited from Global form settings':'Inherited from shared component defaults';
 return declarations.map(declaration=>{
  const {path}=declaration,raw=readTextFieldPath(effective,path);
  let source=origin(path),value=raw===undefined?'':String(raw)+(typeof raw==='number'?declaration.unit??'':'');
  if(declaration.state&&declaration.part){
   const state=declaration.state,part=declaration.part as typeof textFieldColourParts[number][0],request=fieldColourRequest(policy,state,part,'text');
   let report=paints.get(state);if(!report){report=resolveFieldColours(policy,roles,state,receiver,'text');paints.set(state,report);}
   value=declaration.tone?String(request.steps):request.role+' · tone '+request.steps+' → '+(part==='surface'?report.surface.hex:report[part].effective.hex);
   const root=declaration.tone?'colourSteps':'colours';
   const from=[...new Set([state,...(state==='active'?['focus']:[]),'rest'])].find(candidate=>readTextFieldPath(effective,[root,candidate,part])!==undefined);
   source=from===undefined?'Inherited from shared component defaults':origin([root,from,part]);
   if(from&&from!==state)source=(source==='Text Field override'?'Inherited from Text Field':source)+' ('+from+' state)';
  }else if(path[0]==='motion'){
   const motion=effective.motion?.[path[1] as keyof NonNullable<typeof effective.motion>];
   value=motion&&fieldMotionEffectsOf(motion).length?formatFieldMotion(motion):'No effects (disabled)';
  }else if(path[0]==='sizes'){
   value=variables['--ds-field-size-'+path[1]]!;
   if(raw===undefined&&['minHeight','paddingBlock'].includes(path[1]!))source=policy.elements?.text?.density!==undefined?'Inherited from Text Field density':origin(['density'])+' (density)';
  }else if(path[0]==='text'){
   value=String(effective.text?.[path[1] as keyof typeof defaultTextFieldAppearance]??defaultTextFieldAppearance[path[1] as keyof typeof defaultTextFieldAppearance]);
   if(path[1]==='labelPlacement'&&effective.labelPlacement)value+=' (inactive: Label placement takes precedence)';
  }else{
   const token:Readonly<Record<string,string>>={radius:'--ds-field-radius',borderWidth:'--ds-field-border-width',borderStyle:'--ds-field-border-style',paddingInline:'--ds-field-padding-inline',focusWidth:'--ds-field-focus-width',floatingLabelDuration:'--ds-field-label-duration',floatingLabelScale:'--ds-field-label-scale'};
   if(token[path[0]!])value=variables[token[path[0]!]!]!;
   else if(declaration.kind==='boolean')value=raw?'On (true)':'Off (false)';
   else if(path[0]==='borderPlacement')value=effective.borderPlacement==='bottom'?'bottom':'box';
   else if(path[0]==='labelColumnWidth')value=effective.labelColumnWidth??defaultFieldLabelColumnWidth;
   else if(path[0]==='labelPlacement'){
    value=effective.labelPlacement??effective.text?.labelPlacement??defaultTextFieldAppearance.labelPlacement;
    if(raw===undefined&&effective.text?.labelPlacement!==undefined)source=origin(['text','labelPlacement'])+' (construction label fallback)';
   }
  }
  return {property:declaration.property,label:declaration.label,configured:textFieldDeclarationValue(policy,declaration),value,source,target:declarationTarget(declaration)};
 });
}
