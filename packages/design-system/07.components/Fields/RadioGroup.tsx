import {useId,type ComponentPropsWithRef} from 'react';
import {FieldMessages} from '../../06.patterns/fields/FieldFrame.js';
import {NativeChoice} from '../../05.primitives/SelectionControl/SelectionControl.js';
import {checkFieldProps} from '../../05.primitives/fieldProps.js';
import {LayoutInputError} from '../../validation.js';
import {useFieldVariables,useFieldAppearance,fieldAnatomyAttributes} from '../../04.providers/fieldContext.js';
import {ControlSizingOverride as FieldControlSizing} from '../../04.providers/ControlSizingScope.js';
import {useControlSizing} from '../../04.providers/ControlSizingScope.js';
import {attributes,options,selection,type FieldText,type Managed,type FieldOption} from './fieldHelpers.js';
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
