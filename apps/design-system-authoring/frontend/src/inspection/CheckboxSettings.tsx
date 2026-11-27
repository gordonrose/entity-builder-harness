import {useState} from 'react';
import {Button,Flex,Heading,SimpleSelect,Text,fieldVariables,fieldSizeRanges,fieldChoiceSizeSteps,fieldLengthRanges,fieldIndicatorShapes,resolveFieldAppearance,resolveFieldColours,fieldColourRequest,validateFields,type FieldAppearance,type FieldPolicy,type FieldState} from '@kanbien/design-system';
import type {ColourRole,HexColour} from '@kanbien/design-system/colour';
import {RoleTonePicker} from './SurfaceColourSettings';

const states=[['rest','Unchecked'],['checked','Checked / mixed'],['hover','Hover'],['focus','Focus'],['active','Active'],['invalid','Error'],['disabled','Disabled']] as const;
const parts=[['surface','Box background'],['indicator','Tick / dash'],['border','Box border'],['label','Label'],['helper','Helper text'],['error','Error text'],['focusRing','Focus ring']] as const;
const sizes={choice:'Checkbox size',indicator:'Tick / dash size',indicatorStroke:'Tick / dash thickness',gap:'Label and message gap',minHeight:'Minimum label height',label:'Label text size',helper:'Helper text size',error:'Error text size'} as const;
const geometry={radius:'Corner radius',borderWidth:'Border width'} as const;

/** This editor writes only fields.elements.checkbox in the selected working document. */
export function CheckboxSettings({policy,change,roles,receiver}:{policy:FieldPolicy;change:(value:FieldPolicy)=>void;roles:Readonly<Record<ColourRole,HexColour>>;receiver:string}){
 const [state,setState]=useState<FieldState>('checked'),[part,setPart]=useState<typeof parts[number][0]>('surface');
 const own=policy.elements?.checkbox??{},effective=resolveFieldAppearance(policy,'checkbox');
 const update=(value:FieldAppearance)=>change(validateFields({...policy,elements:{...policy.elements,checkbox:value}}));
 const report=resolveFieldColours(policy,roles,state,receiver,'checkbox');
 const {role:colour,steps}=fieldColourRequest(policy,state,part,'checkbox');
 const clearColour=()=>{
  const colours={...own.colours},colourSteps={...own.colourSteps};
  const c={...colours[state]},s={...colourSteps[state]};delete c[part];delete s[part];
  colours[state]=c;colourSteps[state]=s;update({...own,colours,colourSteps});
 };
 const numbers=(min:number,max:number,step:number,current?:number)=>[...new Set([...(current===undefined?[]:[current]),...Array.from({length:Math.floor((max-min)/step)+1},(_,i)=>Number((min+i*step).toFixed(6))),max])].sort((a,b)=>a-b).map(value=>({value:String(value),label:String(value)}));
 return <Flex direction="column" wrap="nowrap" gap="contentGap">
  <Text>Checkboxes inherit Global form settings. Only overrides below are saved for Checkbox; sample selection and wording are not design settings.</Text>
  <Heading level={3}>Size and shape</Heading>
  {Object.entries(sizes).map(([name,label])=>{
   const key=name as keyof typeof sizes,[min,max]=fieldSizeRanges[key],value=own.sizes?.[key];
   const actual=fieldVariables(policy,'checkbox')['--ds-field-size-'+key];
   return <SimpleSelect key={key} label={label} value={value===undefined?'inherit':String(value)} helperText={'In use: '+actual+(key==='indicator'?' × checkbox size':'')} options={[{value:'inherit',label:'Inherit shared form setting'},...numbers(min,max,fieldChoiceSizeSteps[key],value)]} onValueChange={value=>{const sizes={...own.sizes};if(value==='inherit')delete sizes[key];else sizes[key]=Number(value);update({...own,sizes});}}/>;
  })}
  {Object.entries(geometry).map(([name,label])=>{
   const key=name as keyof typeof geometry,[min,max,step]=fieldLengthRanges[key],value=own[key];
   return <SimpleSelect key={key} label={label} value={value===undefined?'inherit':String(parseFloat(value))} helperText={'In use: '+effective[key]} options={[{value:'inherit',label:'Inherit shared form setting'},...numbers(min,max,step,value===undefined?undefined:parseFloat(value)).map(option=>({...option,label:option.label+' rem'}))]} onValueChange={value=>{const next={...own};if(value==='inherit')delete next[key];else next[key]=value+'rem';update(next);}}/>;
  })}
  {(['checkbox','checkboxMixed'] as const).map(key=><SimpleSelect key={key} label={key==='checkbox'?'Checked mark':'Mixed mark'} value={own.indicators?.[key]??'inherit'} options={[{value:'inherit',label:'Inherit shared form setting'},...fieldIndicatorShapes[key].map(value=>({value,label:value}))]} onValueChange={value=>{const indicators={...own.indicators};if(value==='inherit')delete indicators[key];else Object.assign(indicators,{[key]:value});update({...own,indicators});}}/>)}
  <Heading level={3}>State colours</Heading>
  <SimpleSelect label="Checkbox appearance state" value={state} options={states.map(([value,label])=>({value,label}))} onValueChange={value=>setState(value as FieldState)}/>
  <SimpleSelect label="Checkbox colour part" value={part} options={parts.map(([value,label])=>({value,label}))} onValueChange={value=>setPart(value as typeof part)}/>
  <RoleTonePicker part="Checkbox colour" roles={roles} selected={colour as ColourRole} steps={steps} {...(part==='surface'?{}:{contrast:report[part],contrastAgainst:part==='indicator'?'checkbox background':'receiving surface'})} onChange={(colour,steps)=>update({...own,colours:{...own.colours,[state]:{...own.colours?.[state],[part]:colour}},colourSteps:{...own.colourSteps,[state]:{...own.colourSteps?.[state],[part]:steps}}})}/>
  <Button variant="quiet" onClick={clearColour}>Use inherited colour</Button>
  <Text variant="helper">Checked and mixed use the same selected colours. Focus, disabled and error remain native states. Theme colours and readability resolve through the shared form rules.</Text>
  <Button variant="secondary" onClick={()=>{const elements={...policy.elements};delete elements.checkbox;change(validateFields({...policy,elements}));}}>Restore shared checkbox settings</Button>
 </Flex>;
}
