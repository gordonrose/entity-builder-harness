import {useId} from 'react';
import {FieldFrame} from '../../06.patterns/fields/FieldFrame.js';
import {NativeSelect,type NativeSelectProps} from '../../05.primitives/SelectionControl/SelectionControl.js';
import {checkFieldProps} from '../../05.primitives/fieldProps.js';
import {ControlSizingOverride as FieldControlSizing} from '../../04.providers/ControlSizingScope.js';
import {attributes,options,selection,type FieldText,type Managed,type FieldOption} from './fieldHelpers.js';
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
