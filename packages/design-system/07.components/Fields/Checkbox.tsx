import {useId} from 'react';
import {FieldFrame} from '../../06.patterns/fields/FieldFrame.js';
import {NativeChoice,type NativeChoiceProps} from '../../05.primitives/SelectionControl/SelectionControl.js';
import {LayoutInputError} from '../../validation.js';
import {ControlSizingOverride as FieldControlSizing} from '../../04.providers/ControlSizingScope.js';
import {attributes,type FieldText,type Managed} from './fieldHelpers.js';
export type CheckboxProps=Omit<NativeChoiceProps,Managed|'type'>&FieldText;
export function Checkbox({controlSize,...props}:CheckboxProps){return <FieldControlSizing size={controlSize}><CheckboxControl {...props}/></FieldControlSizing>;}
function CheckboxControl({label,helperText,error,id,className,'aria-describedby':described,required,...props}:Omit<CheckboxProps,'controlSize'>){
 const generated=useId(),fieldId=id??'field-'+generated;
 const attrs=attributes(props,fieldId,label,helperText,error,described,className);
 if(props.checked!==undefined&&props.defaultChecked!==undefined||[props.checked,props.defaultChecked].some(value=>value!==undefined&&typeof value!=='boolean'))throw new LayoutInputError('fields.props');
 return <FieldFrame kind="checkbox" id={fieldId} label={label} required={required} helperText={helperText} error={error} choice><NativeChoice {...props} {...attrs} className={attrs.className+' ds-field__choice'} type="checkbox" required={required}/></FieldFrame>;
}
