import type {ComponentPropsWithRef} from 'react';
import {checkFieldProps} from '../fieldProps.js';

/** The native range input owns keyboard, pointer, form value and slider semantics. */
export type NativeRangeProps=Omit<ComponentPropsWithRef<'input'>,'style'|'dangerouslySetInnerHTML'|'children'|'type'|'list'|'readOnly'|'placeholder'|'multiple'|'checked'|'defaultChecked'>;
export function NativeRange(props:NativeRangeProps){
 checkFieldProps(props,['type','list']);
 return <input {...props} type="range"/>;
}
