import {measuredPixels} from '@kanbien/design-system-contracts/foundations';
import {useId,useRef,useLayoutEffect,useImperativeHandle,type ComponentPropsWithRef,type ReactNode} from 'react';
import {NativeTextInput,NativeTextArea,type NativeTextInputProps,type NativeTextAreaProps} from '../../05.primitives/TextControl/TextControl.js';
import {FieldFrame,FieldMessages} from '../../06.patterns/fields/FieldFrame.js';
import {NativeChoice,NativeSelect,type NativeChoiceProps,type NativeSelectProps} from '../../05.primitives/SelectionControl/SelectionControl.js';
import {checkFieldProps} from '../../05.primitives/fieldProps.js';
import {LayoutInputError} from '../../validation.js';
import {fieldOptionLimit} from '../../fields.js';
import {useFieldVariables,useFieldAppearance,fieldAnatomyAttributes} from '../../04.providers/fieldContext.js';
import {ControlSizingOverride as FieldControlSizing} from '../../04.providers/ControlSizingScope.js';
import {useControlSizing} from '../../04.providers/ControlSizingScope.js';
import type {ControlSizeSelection} from '@kanbien/design-system-contracts/foundations';
interface FieldText {label:string;helperText?:string|undefined;error?:string|undefined;controlSize?:ControlSizeSelection|undefined}
type Managed='aria-invalid'|'aria-label'|'aria-labelledby';
export type TextInputProps=Omit<NativeTextInputProps,Managed>&FieldText&{icon?:ReactNode;iconPosition?:'start'|'end'};
export type TextAreaProps=Omit<NativeTextAreaProps,Managed>&FieldText;
export function attributes(raw:object,id:string,label:string,helperText:string|undefined,error:string|undefined,described:string|undefined,className:string|undefined){
 if(typeof label!=='string'||!label.trim()||typeof id!=='string'||!id||/\s/.test(id)||
  [helperText,error].some(v=>v!==undefined&&(typeof v!=='string'||!v.trim()))||
  ['aria-invalid','aria-label','aria-labelledby'].some(k=>Object.hasOwn(raw,k)))throw new LayoutInputError('fields.props');
 return {id,className:['ds-field__control',className].filter(Boolean).join(' '),'aria-invalid':error?true:undefined,
  'aria-describedby':[described,helperText?id+'-help':null,error?id+'-error':null].filter(Boolean).join(' ')||undefined};
}
export function TextInput({controlSize,...props}:TextInputProps){return <FieldControlSizing size={controlSize}><TextInputControl {...props}/></FieldControlSizing>;}
function TextInputControl({label,helperText,error,id,className,'aria-describedby':described,required,icon,iconPosition='start',...props}:Omit<TextInputProps,'controlSize'>){
 const generated=useId(),fieldId=id??'field-'+generated;
 const attrs=attributes(props,fieldId,label,helperText,error,described,className);
 const policy=useFieldAppearance('text');
 if(!['start','end'].includes(iconPosition))throw new LayoutInputError('fields.props');
 return <FieldFrame kind="text" id={fieldId} label={label} required={required} helperText={helperText} error={error}><span className="ds-text-field-surface" data-field-icon={icon?iconPosition:undefined}><NativeTextInput {...props} {...attrs} placeholder={policy.labelPlacement==='replacement'||policy.floatingLabel||policy.disappearingLabel?(props.placeholder||' '):props.placeholder} required={required}/>{icon&&<span className="ds-field__icon" aria-hidden="true">{icon}</span>}</span></FieldFrame>;
}
export function TextArea({controlSize,...props}:TextAreaProps){return <FieldControlSizing size={controlSize}><TextAreaControl {...props}/></FieldControlSizing>;}
function TextAreaControl({label,helperText,error,id,className,'aria-describedby':described,required,rows=4,ref,onInput,...props}:Omit<TextAreaProps,'controlSize'>){
 const generated=useId(),fieldId=id??'field-'+generated;
 const attrs=attributes(props,fieldId,label,helperText,error,described,className);
 const policy=useFieldAppearance('textarea');
 const sizing=useControlSizing();
 const node=useRef<HTMLTextAreaElement>(null);
 useImperativeHandle(ref,()=>node.current!,[]);
 const grow=()=>{
  const element=node.current;if(!element)return;
  if(!policy.textarea?.grow)return;
  element.style.removeProperty('height');
  element.style.removeProperty('block-size');
  element.style.blockSize='var(--ds-textarea-height-initial)';
  if(element.scrollHeight>element.clientHeight){
   const style=element.ownerDocument.defaultView!.getComputedStyle(element);
   element.style.blockSize=measuredPixels(element.scrollHeight+parseFloat(style.borderTopWidth)+parseFloat(style.borderBottomWidth));
  }
 };
 useLayoutEffect(grow,[props.value,props.defaultValue,policy.textarea?.grow,policy.textarea?.height.unit,policy.textarea?.height.min,policy.textarea?.height.initial,policy.textarea?.height.max,policy.sizes?.paddingBlock,sizing?.metrics.fontSize,sizing?.metrics.lineHeight,sizing?.metrics.paddingBlock]);
 if(!Number.isInteger(rows)||rows<1||rows>40)throw new LayoutInputError('fields.props');
 return <FieldFrame kind="textarea" id={fieldId} label={label} required={required} helperText={helperText} error={error} textarea={{control:node,onAllocationChange:grow}}><NativeTextArea {...props} {...attrs} className={attrs.className+' ds-scrollbar--minor'} ref={node} onInput={event=>{grow();onInput?.(event);}} placeholder={policy.labelPlacement==='replacement'||policy.floatingLabel||policy.disappearingLabel?(props.placeholder||' '):props.placeholder} rows={rows} required={required}/></FieldFrame>;
}

export interface FieldOption {readonly value:string;readonly label:string;readonly disabled?:boolean;readonly description?:string;readonly group?:string;readonly icon?:'lock'|'team'|'globe'|'spark'|'folder'}
export function options(raw:readonly FieldOption[],allowEmpty:boolean){
 if(!Array.isArray(raw)||raw.length<1||raw.length>fieldOptionLimit)throw new LayoutInputError('fields.props');
 const values=new Set<string>();
 for(const option of raw){
  if(!option||typeof option!=='object'||![Object.prototype,null].includes(Object.getPrototypeOf(option))||
   Object.keys(option).some(k=>!['label','value','disabled','description','group','icon'].includes(k))||typeof option.value!=='string'||option.value.length>200||(!allowEmpty&&!option.value.trim())||
   typeof option.label!=='string'||!option.label.trim()||option.label.length>300||values.has(option.value)||
   (Object.hasOwn(option,'disabled')&&typeof option.disabled!=='boolean')||
   ['description','group'].some(key=>Object.hasOwn(option,key)&&(typeof option[key as 'description'|'group']!=='string'||!option[key as 'description'|'group']!.trim()||option[key as 'description'|'group']!.length>300))||
   (Object.hasOwn(option,'icon')&&!['lock','team','globe','spark','folder'].includes(option.icon!)))throw new LayoutInputError('fields.props');
  values.add(option.value);
 }
 return raw;
}
export function selection(value:unknown,defaultValue:unknown,choices:readonly FieldOption[],allowUnselected=true){
 if(value!==undefined&&defaultValue!==undefined||[value,defaultValue].some(v=>v!==undefined&&(typeof v!=='string'||(!allowUnselected||v!=='')&&!choices.some(o=>o.value===v))))throw new LayoutInputError('fields.props');
}
export type CheckboxProps=Omit<NativeChoiceProps,Managed|'type'>&FieldText;
export function Checkbox({controlSize,...props}:CheckboxProps){return <FieldControlSizing size={controlSize}><CheckboxControl {...props}/></FieldControlSizing>;}
function CheckboxControl({label,helperText,error,id,className,'aria-describedby':described,required,...props}:Omit<CheckboxProps,'controlSize'>){
 const generated=useId(),fieldId=id??'field-'+generated;
 const attrs=attributes(props,fieldId,label,helperText,error,described,className);
 if(props.checked!==undefined&&props.defaultChecked!==undefined||[props.checked,props.defaultChecked].some(value=>value!==undefined&&typeof value!=='boolean'))throw new LayoutInputError('fields.props');
 return <FieldFrame kind="checkbox" id={fieldId} label={label} required={required} helperText={helperText} error={error} choice><NativeChoice {...props} {...attrs} className={attrs.className+' ds-field__choice'} type="checkbox" required={required}/></FieldFrame>;
}
export type SelectProps=Omit<NativeSelectProps,Managed|'children'|'value'|'defaultValue'>&FieldText&{options:readonly FieldOption[];value?:string;defaultValue?:string};
export function Select({controlSize,...props}:SelectProps){return <FieldControlSizing size={controlSize}><SelectControl {...props}/></FieldControlSizing>;}
function SelectControl({label,helperText,error,id,className,'aria-describedby':described,required,options:rawOptions,value,defaultValue,...props}:Omit<SelectProps,'controlSize'>){
 const generated=useId(),fieldId=id??'field-'+generated;
 const attrs=attributes(props,fieldId,label,helperText,error,described,className),choices=options(rawOptions,true);
 checkFieldProps(props);selection(value,defaultValue,choices,false);
 const groups=[...new Set(choices.map(o=>o.group))];
 const option=(o:FieldOption)=><option key={o.value} value={o.value} label={o.label} aria-label={o.label} disabled={o.disabled} data-description={o.description} data-icon={o.icon} aria-description={o.description}>{o.label}</option>;
 return <FieldFrame kind="select" id={fieldId} label={label} required={required} helperText={helperText} error={error}><span className="ds-field__select"><NativeSelect {...props} {...attrs} required={required} value={value} defaultValue={defaultValue}>{groups.map(group=>group?<optgroup key={group} label={group}>{choices.filter(o=>o.group===group).map(option)}</optgroup>:choices.filter(o=>!o.group).map(option))}</NativeSelect></span></FieldFrame>;
}
export type RadioGroupProps=Omit<ComponentPropsWithRef<'fieldset'>,Managed|'style'|'dangerouslySetInnerHTML'|'children'|'name'|'onChange'|'defaultValue'>&FieldText&{name:string;options:readonly FieldOption[];value?:string;defaultValue?:string;required?:boolean;onValueChange?:(value:string)=>void};
export function RadioGroup({controlSize,...props}:RadioGroupProps){return <FieldControlSizing size={controlSize}><RadioGroupControl {...props}/></FieldControlSizing>;}
function RadioGroupControl({label,helperText,error,id,className,'aria-describedby':described,name,options:rawOptions,value,defaultValue,required,onValueChange,...props}:Omit<RadioGroupProps,'controlSize'>){
 const generated=useId(),fieldId=id??'field-'+generated;
 const variables=useFieldVariables('radio');
 const policy=useFieldAppearance('radio');
 const sizing=useControlSizing();
 const attrs=attributes(props,fieldId,label,helperText,error,described,className),choices=options(rawOptions,false);
 checkFieldProps(props,['readOnly']);selection(value,defaultValue,choices);
 if(typeof name!=='string'||!name.trim()||name.length>200||onValueChange!==undefined&&typeof onValueChange!=='function')throw new LayoutInputError('fields.props');
 return <fieldset {...props} id={fieldId} data-ds-field-kind="radio" data-ds-control-size={sizing?.size} data-ds-field-resolved={variables&&Object.hasOwn(variables,'--ds-field-checked-hover-surface')||undefined} {...fieldAnatomyAttributes(policy)} style={variables} className={['ds-field','ds-field--group',className].filter(Boolean).join(' ')} aria-describedby={attrs['aria-describedby']} aria-invalid={attrs['aria-invalid']}>
  <legend className="ds-field__label">{label}{required&&<span> (required)</span>}</legend>
  <div className="ds-field__options">{choices.map((o,i)=>{
   const optionId=fieldId+'-option-'+i;
   return <div className="ds-field__choice-row" key={o.value}><NativeChoice type="radio" className="ds-field__control ds-field__choice" id={optionId} name={name} value={o.value} required={required} disabled={o.disabled} aria-invalid={attrs['aria-invalid']} aria-describedby={[attrs['aria-describedby'],o.description?optionId+'-description':null].filter(Boolean).join(' ')||undefined} {...(value===undefined?{defaultChecked:o.value===defaultValue}:{checked:o.value===value})} onChange={event=>{if(event.currentTarget.checked)onValueChange?.(o.value);}}/><label className="ds-field__option-label" htmlFor={optionId}><span className="ds-field__option-title">{o.label}</span>{o.description&&<span className="ds-field__option-description" aria-hidden="true" id={optionId+'-description'}>{o.description}</span>}</label></div>;
  })}</div>
  <FieldMessages id={fieldId} helperText={helperText} error={error}/>
 </fieldset>;
}
