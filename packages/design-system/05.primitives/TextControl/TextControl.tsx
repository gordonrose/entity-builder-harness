import type {ComponentPropsWithRef} from 'react';
import {LayoutInputError} from '../../validation.js';
import {checkFieldProps} from '../fieldProps.js';
export type NativeTextInputProps=Omit<ComponentPropsWithRef<'input'>,'style'|'dangerouslySetInnerHTML'|'children'|'type'>&{type?:'text'|'email'|'url'|'tel'|'search'|'password'};
export type NativeTextAreaProps=Omit<ComponentPropsWithRef<'textarea'>,'style'|'dangerouslySetInnerHTML'|'children'>;
export function NativeTextInput({type='text',...props}:NativeTextInputProps){
 checkFieldProps(props);
 if(!['text','email','url','tel','search','password'].includes(type))throw new LayoutInputError('fields.props');
 return <input {...props} type={type}/>;
}
export function NativeTextArea(props:NativeTextAreaProps){checkFieldProps(props);return <textarea {...props}/>;}
