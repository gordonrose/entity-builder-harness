import {useEffect,useMemo,useState} from 'react';
import {Tooltip,Button,Code,FieldRow,Flex,SimpleSelect,MultiSelectSimple,Text,resolveFieldAppearance,fieldMotionDefaults,fieldMotionEffects,fieldMotionEffectsOf,fieldMotionRanges,fieldMotionEasings,type FieldPolicy,type FieldMotion,type FieldMotionPart} from '@kanbien/design-system';
import type {ColourRole,HexColour} from '@kanbien/design-system/colour';
import {updateTextFieldDeclaration,formatFieldMotion,fieldPresetNumbers,textFieldDeclarationValue,textFieldDeclarationOptions,textFieldDeclarations,textFieldScopeDeclarations,textFieldGroups,type TextFieldDeclaration,type TextFieldScope} from './text-field-declarations';
import {describeTextFieldValues,describeTextFieldConstruction} from './text-field-values';
import {useCatalogueCommit,useCataloguePerformance,useSelectionInput} from './FrontendPerformance';
import type {CataloguePerformance} from './catalogue-performance';

/** The same validated action runs once whether optional measurement succeeds or fails. */
export function applyTextFieldSelection(policy:FieldPolicy,scope:TextFieldScope,property:string,value:string,startedAt:number|null,performance:CataloguePerformance|null,change:(policy:FieldPolicy)=>void){
 const result=updateTextFieldDeclaration(policy,property,value,scope);
 if(!result.ok){performance?.start('field.selection.change',startedAt);performance?.fail('field.selection.change');return result;}
 const expected=JSON.stringify(result.policy);
 if(expected!==JSON.stringify(policy))performance?.start('field.selection.change',startedAt,expected);
 change(result.policy);
 return result;
}
function MotionSetting({policy,declaration,change}:{policy:FieldPolicy;declaration:TextFieldDeclaration;change:(value:string)=>void}){
 const part=declaration.path[1] as FieldMotionPart,own=policy.elements?.text?.motion?.[part];
 const motion=own??resolveFieldAppearance(policy,'text').motion?.[part]??{...fieldMotionDefaults,effects:[]};
 const effects=fieldMotionEffectsOf(motion);
 const update=(patch:Partial<FieldMotion>)=>change(formatFieldMotion({...motion,...patch} as FieldMotion));
 return <Flex direction="column" wrap="nowrap" gap="controlGap">
  <SimpleSelect label={declaration.label+' source'} value={own?'override':'inherit'} options={[{value:'inherit',label:'Inherit Global form settings'},{value:'override',label:'Override for Text Field'}]} onValueChange={value=>change(value==='inherit'?'inherit':formatFieldMotion(motion))}/>
  {own&&<>
   <MultiSelectSimple label={declaration.label+' effects'} value={effects} options={fieldMotionEffects.filter(effect=>effect!=='none').map(value=>({value,label:value}))} onValueChange={effects=>{const {effect,...rest}=motion;void effect;change(formatFieldMotion({...rest,effects:effects as NonNullable<FieldMotion['effects']>}));}}/>
   <SimpleSelect label={declaration.label+' easing'} value={motion.easing} options={fieldMotionEasings.map(value=>({value,label:value}))} onValueChange={easing=>update({easing:easing as FieldMotion['easing']})}/>
   {(['duration','lift','scale','rotate'] as const).map(key=><SimpleSelect key={key} label={declaration.label+' '+key} value={String(motion[key]??fieldMotionDefaults[key])}
    options={fieldPresetNumbers(fieldMotionRanges[key],motion[key]).map(n=>({value:String(n),label:n+(key==='duration'?' ms':key==='lift'?' rem':key==='rotate'?'°':' ×')}))}
    onValueChange={value=>update({[key]:Number(value)})}/>)}
  </>}
 </Flex>;
}
function CssValueEditor({policy,scope,declarations,roles,receiver,onValue}:{policy:FieldPolicy;scope:TextFieldScope;declarations:readonly TextFieldDeclaration[];roles:Readonly<Record<ColourRole,HexColour>>;receiver:string;onValue:(property:string,value:string,startedAt:number|null)=>void}){
 const input=useSelectionInput(scope.group+':'+(scope.state??''));
 const [motionEditor,setMotionEditor]=useState<string|null>(null);
 const effectiveValues=useMemo(()=>new Map(describeTextFieldValues(policy,roles,receiver,declarations).map(row=>[row.property,row])),[policy,roles,receiver,declarations]);
 const inheritedValues=useMemo(()=>{
  const values=new Map(effectiveValues);
  for(const declaration of declarations){
   if(declaration.kind==='motion'||textFieldDeclarationValue(policy,declaration)==='inherit')continue;
   const inherited=updateTextFieldDeclaration(policy,declaration.property,'inherit',scope);
   if(inherited.ok)values.set(declaration.property,describeTextFieldValues(inherited.policy,roles,receiver,[declaration])[0]!);
  }
  return values;
 },[policy,declarations,roles,receiver,scope.group,scope.state,effectiveValues]);
 return <Flex direction="column" wrap="nowrap" gap="controlGap" role="group" aria-label="Text field CSS">
  {declarations.map(declaration=>{
   const value=textFieldDeclarationValue(policy,declaration),inherited=inheritedValues.get(declaration.property)!,effective=effectiveValues.get(declaration.property)!;
   return <Flex key={declaration.property} direction="column" wrap="nowrap" gap="controlGap" data-css-declaration={declaration.property}
    onClickCapture={event=>input.capture(declaration.property,event)} onKeyDownCapture={event=>input.capture(declaration.property,event)} onChangeCapture={event=>input.capture(declaration.property,event)}>
    <FieldRow label={<Tooltip description={declaration.description}><Code>{declaration.property+':'}</Code></Tooltip>}>
     {declaration.kind==='motion'?<Button variant="quiet" size="small" aria-label={'Edit CSS value for '+declaration.property} aria-expanded={motionEditor===declaration.property} onClick={()=>setMotionEditor(previous=>previous===declaration.property?null:declaration.property)}><Code>{value}</Code></Button>:<SimpleSelect
      label={'CSS value for '+declaration.property} presentation="inline" value={value}
      options={textFieldDeclarationOptions(policy,declaration).map(value=>value==='inherit'?{value,label:value,description:'Shared value: '+inherited.value+'. '+inherited.source}:{value,label:value})}
      onValueChange={value=>onValue(declaration.property,value,input.take(declaration.property))}/>}
     <Code>{';'}</Code>
    </FieldRow>
    <Text variant="helper">{effective.target+' · In use: '+effective.value+' · '+effective.source}</Text>
    {declaration.kind==='motion'&&motionEditor===declaration.property&&<MotionSetting policy={policy} declaration={declaration} change={value=>onValue(declaration.property,value,input.take(declaration.property))}/>}
   </Flex>;
  })}
  {scope.group==='Size and spacing'&&describeTextFieldConstruction().map(rule=><Flex key={rule.property} direction="column" wrap="nowrap" gap="controlGap" data-css-declaration={rule.property} data-css-locked="true">
   <FieldRow label={<Tooltip description={rule.description+' '+rule.reason}><Code>{rule.property+':'}</Code></Tooltip>}>
    <Code>{rule.value+';'}</Code>
   </FieldRow>
   <Text variant="helper">{'Locked · '+rule.target+' · '+rule.source}</Text>
  </Flex>)}
 </Flex>;
}
/** Group/state views stay app-owned; each selection uses the shared field validator. */
export function TextFieldSettings({policy,change,roles,receiver,inspection}:{policy:FieldPolicy;change:(policy:FieldPolicy)=>void;roles:Readonly<Record<ColourRole,HexColour>>;receiver:string;inspection?:TextFieldScope}){
 const performance=useCataloguePerformance();
 const policyVersion=useMemo(()=>JSON.stringify(policy),[policy]);
 useCatalogueCommit('field.selection.change',policyVersion);
 const [group,setGroup]=useState<typeof textFieldGroups[number]>('Size and spacing'),[selectedState,setState]=useState('hover');
 useEffect(()=>{if(inspection){setGroup(inspection.group);setState(inspection.state??'rest');}},[inspection]);
 const states=[...new Set(textFieldDeclarations.filter(d=>d.group===group&&d.state).map(d=>d.state!))];
 const state=states.find(state=>state===selectedState)??states[0];
 const scope:TextFieldScope={group,...(state?{state}:{})},key=group+':'+(state??'');
 const declarations=useMemo(()=>textFieldScopeDeclarations(scope),[group,state]);
 const [error,setError]=useState('');
 const editCssValue=(property:string,value:string,startedAt:number|null)=>{
  const result=applyTextFieldSelection(policy,scope,property,value,startedAt,performance,change);
  setError(result.ok?'':result.message);
 };
 return <Flex direction="column" wrap="nowrap" gap="contentGap">
  <SimpleSelect label="Settings group" value={group} options={textFieldGroups.map(value=>({value,label:value}))} onValueChange={value=>{setGroup(value as typeof group);setError('');}}/>
  {states.length>1&&<SimpleSelect label="Appearance state" value={state!} options={states.map(value=>({value,label:value==='rest'?'Resting':value==='invalid'?'Error':value==='readOnly'?'Read only':value}))} onValueChange={value=>{setState(value);setError('');}}/>}
  <CssValueEditor key={key} policy={policy} scope={scope} declarations={declarations} roles={roles} receiver={receiver} onValue={editCssValue}/>
  {error&&<Text role="alert">{error}</Text>}
 </Flex>;
}
