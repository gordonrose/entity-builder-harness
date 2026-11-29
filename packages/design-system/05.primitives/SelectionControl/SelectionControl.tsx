import {useRef,useLayoutEffect,useImperativeHandle,type ComponentPropsWithRef} from 'react';
import {checkFieldProps} from '../fieldProps.js';
import {LayoutInputError} from '../../validation.js';
import {useFieldAppearance} from '../../04.providers/fieldContext.js';
import {fieldSymbolShapes,fieldSymbolGeometry} from '../../field-symbols.js';
import {fieldIndicatorShapes,fieldSizeRanges} from '../../fields.js';

export type NativeChoiceProps=Omit<ComponentPropsWithRef<'input'>,'style'|'dangerouslySetInnerHTML'|'children'|'type'|'readOnly'|'aria-checked'>&{type:'checkbox'|'radio';indeterminate?:boolean;'aria-checked'?:never};
export function NativeChoice({type,indeterminate,ref,...props}:NativeChoiceProps){
 const node=useRef<HTMLInputElement>(null);
 useImperativeHandle(ref,()=>node.current!,[]);
 // Native mixed state is a DOM property, not an HTML attribute. Reapply on commits
 // without replacing the input; browser activation still clears it before onChange.
 useLayoutEffect(()=>{if(node.current)node.current.indeterminate=indeterminate??false;});
 const policy=useFieldAppearance(type);
 checkFieldProps(props,['readOnly','aria-checked']);
 if(!['checkbox','radio'].includes(type)||indeterminate!==undefined&&(type!=='checkbox'||typeof indeterminate!=='boolean'))throw new LayoutInputError('fields.props');
 const input=<input {...props} ref={node} type={type}/>;
 const drawn=(fieldSymbolGeometry.drawnChoices as readonly string[]).includes(policy.anatomy?.choice??'');
 const stroke=(policy.sizes?.indicatorStroke??fieldSizeRanges.indicatorStroke[2])/((policy.sizes?.choice??fieldSizeRanges.choice[2])*(policy.sizes?.indicator??fieldSizeRanges.indicator[2]))*fieldSymbolGeometry.extent;
 const mark=(kind:typeof type|'checkboxMixed')=>{
  const shape=fieldSymbolShapes[policy.indicators?.[kind]??fieldIndicatorShapes[kind][0]],solid='solid' in shape;
  const glyph=shape.tag==='path'?<path d={shape.d} pathLength={fieldSymbolGeometry.pathLength}/>:shape.tag==='circle'?<circle cx={shape.cx} cy={shape.cy} r={shape.r} pathLength={fieldSymbolGeometry.pathLength}/>:<rect x={shape.x} y={shape.y} width={shape.width} height={shape.height} pathLength={fieldSymbolGeometry.pathLength}/>;
  return <svg className="ds-choice-glyph" data-choice-mark={kind==='checkboxMixed'?'mixed':'checked'} viewBox={fieldSymbolGeometry.viewBox} aria-hidden="true" focusable="false" fill={solid?fieldSymbolGeometry.ink:fieldSymbolGeometry.empty} stroke={solid?fieldSymbolGeometry.empty:fieldSymbolGeometry.ink} strokeWidth={stroke} strokeLinecap={fieldSymbolGeometry.linecap} strokeLinejoin={fieldSymbolGeometry.linejoin}>{glyph}</svg>;
 };
 return <span className="ds-choice" data-drawn={drawn||undefined}>{input}{drawn&&<>{mark(type)}{type==='checkbox'&&mark('checkboxMixed')}</>}</span>;
}
export type NativeSelectProps=Omit<ComponentPropsWithRef<'select'>,'style'|'dangerouslySetInnerHTML'|'multiple'|'size'>;
export function NativeSelect({children,...props}:NativeSelectProps){
 checkFieldProps(props,['readOnly','multiple','size']);
 return <select {...props}>{children}</select>;
}
