import type {ComponentPropsWithRef} from 'react';
import {checkFieldProps} from '../fieldProps.js';
import {LayoutInputError} from '../../validation.js';
import {useFieldAppearance} from '../../04.providers/fieldContext.js';
import {fieldSymbolShapes} from '../../field-symbols.js';

export type NativeChoiceProps=Omit<ComponentPropsWithRef<'input'>,'style'|'dangerouslySetInnerHTML'|'children'|'type'|'readOnly'|'aria-checked'>&{type:'checkbox'|'radio'};
export function NativeChoice({type,...props}:NativeChoiceProps){
 const policy=useFieldAppearance(type);
 checkFieldProps(props,['readOnly','aria-checked']);
 if(!['checkbox','radio'].includes(type))throw new LayoutInputError('fields.props');
 const input=<input {...props} type={type}/>;
 const drawn=['stroke','stamp'].includes(policy.anatomy?.choice??'');
 const shape=fieldSymbolShapes[policy.indicators?.[type]??(type==='checkbox'?'tick':'ring')],solid='solid' in shape;
 const stroke=(policy.sizes?.indicatorStroke??.125)/((policy.sizes?.choice??1.25)*(policy.sizes?.indicator??.4))*24;
 const glyph=shape.tag==='path'?<path d={shape.d} pathLength="1"/>:shape.tag==='circle'?<circle cx={shape.cx} cy={shape.cy} r={shape.r} pathLength="1"/>:<rect x={shape.x} y={shape.y} width={shape.width} height={shape.height} pathLength="1"/>;
 return <span className="ds-choice" data-drawn={drawn||undefined}>{input}{drawn&&<svg className="ds-choice-glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill={solid?'currentColor':'none'} stroke={solid?'none':'currentColor'} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">{glyph}</svg>}</span>;
}
export type NativeSelectProps=Omit<ComponentPropsWithRef<'select'>,'style'|'dangerouslySetInnerHTML'|'multiple'|'size'>;
export function NativeSelect({children,...props}:NativeSelectProps){
 checkFieldProps(props,['readOnly','multiple','size']);
 return <select {...props}>{children}</select>;
}
