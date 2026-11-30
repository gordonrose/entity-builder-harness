import {measuredPixels} from '@kanbien/design-system-contracts/foundations';
import {useId,useRef,useLayoutEffect,useImperativeHandle} from 'react';
import {NativeTextArea,type NativeTextAreaProps} from '../../05.primitives/TextControl/TextControl.js';
import {FieldFrame} from '../../06.patterns/fields/FieldFrame.js';
import {LayoutInputError} from '../../validation.js';
import {useFieldAppearance} from '../../04.providers/fieldContext.js';
import {ControlSizingOverride as FieldControlSizing} from '../../04.providers/ControlSizingScope.js';
import {useControlSizing} from '../../04.providers/ControlSizingScope.js';
import {attributes,type FieldText,type Managed} from './fieldHelpers.js';
export type TextAreaProps=Omit<NativeTextAreaProps,Managed>&FieldText;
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
