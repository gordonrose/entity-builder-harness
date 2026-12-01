import type {CSSProperties,HTMLAttributes,ReactNode} from 'react';
import {useFieldAppearance,useFieldVariables} from '../../04.providers/fieldContext.js';
import {fieldVariables,fieldKinds,type FieldKind} from '../../contracts.js';
import {LayoutInputError} from '../../contracts.js';

export interface FieldRowProps extends Omit<HTMLAttributes<HTMLDivElement>,'style'> {label:ReactNode;kind?:FieldKind}
/** Property/value rows share native fields' label allocation, wrapping and containing-width fallback. */
export function FieldRow({label,kind=fieldKinds[0],children,className,...props}:FieldRowProps){
 const policy=useFieldAppearance(kind);
 const variables=useFieldVariables(kind)??fieldVariables(policy,kind);
 if(Object.hasOwn(props,'style')||label==null||typeof label==='string'&&!label.trim())throw new LayoutInputError('fields.props');
 return <div className="ds-field-label-host"><div {...props} className={['ds-field-row',className].filter(Boolean).join(' ')} style={variables as CSSProperties}>
  <div className="ds-field-row__label">{label}</div><div className="ds-field-row__control">{children}</div>
 </div></div>;
}
