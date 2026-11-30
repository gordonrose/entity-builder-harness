import {useRef,type ReactNode,type RefObject} from 'react';
import {useTextAreaSizing} from './FieldSizing.js';
import {useFieldVariables,useFieldAppearance,fieldAnatomyAttributes} from '../../04.providers/fieldContext.js';
import type {FieldKind} from '../../fields.js';
import {fieldLabelColumnVariables} from '../../field-layout.js';
import type {SelectPresentation} from '../../field-elements.js';
import {useControlSizing} from '../../04.providers/ControlSizingScope.js';
export interface FieldFrameProps {id:string;label:string;kind:FieldKind;required?:boolean|undefined;helperText?:string|undefined;error?:string|undefined;children:ReactNode;choice?:boolean;selectPresentation?:SelectPresentation;labelState?:{active:boolean;filled:boolean};aside?:ReactNode;textarea?:{control:RefObject<HTMLTextAreaElement|null>;onAllocationChange:()=>void}}
export function FieldMessages({id,helperText,error}:Pick<FieldFrameProps,'id'|'helperText'|'error'>){
 return <>{helperText&&<p className="ds-field__helper" id={id+'-help'}>{helperText}</p>}{error&&<p className="ds-field__error" id={id+'-error'}>Error: {error}</p>}</>;
}
export function FieldFrame({id,label,kind,required,helperText,error,children,choice,selectPresentation,labelState,aside,textarea}:FieldFrameProps){
 const frame=useRef<HTMLDivElement>(null),body=useRef<HTMLDivElement>(null);
 const inline=kind==='select'&&selectPresentation==='inline';
 const variables=useFieldVariables(kind,inline),sizing=useControlSizing();
 const policy=useFieldAppearance(kind),rich=choice&&['card','tile'].includes(policy.anatomy?.presentation??'');
 useTextAreaSizing(policy,textarea?.control,frame,body,textarea?.onAllocationChange);
 const anatomy=fieldAnatomyAttributes(policy);
 // Inline selects and sliders keep a plain label row; inset/floating label treatments do not apply.
 const plainLabel=inline||kind==='slider';
 if(plainLabel){anatomy['data-ds-label-placement']=undefined;anatomy['data-ds-text-label-placement']=undefined;anatomy['data-ds-floating-label']=undefined;anatomy['data-ds-disappearing-label']=undefined;anatomy['data-ds-label-overlay']=undefined;}
 const caption=inline?null:<label className="ds-field__label" htmlFor={id}><span>{label}{required&&<span> (required)</span>}</span>{rich&&helperText&&<span className="ds-field__helper" id={id+'-help'} aria-hidden="true">{helperText}</span>}</label>;
 const inset=!choice&&!plainLabel&&['inside','notched','replacement'].includes(policy.labelPlacement??'');
 const animated=inset&&(['text','textarea'].includes(kind)||!!labelState)&&(policy.labelPlacement==='replacement'||policy.floatingLabel||policy.disappearingLabel);
 const labelSpace=animated?<span className="ds-field__label-space" aria-hidden="true">{label}{required&&' (required)'}</span>:null;
 const edge=!choice&&kind!=='slider'&&policy.insetEdge;
 const beside=!choice&&!plainLabel&&(policy.labelPlacement??policy.text?.labelPlacement)==='beside';
 const content=<div ref={frame} className="ds-field" data-ds-control-size={sizing?.size} data-ds-field-kind={kind} data-ds-select-presentation={selectPresentation} data-ds-label-active={labelState?.active||undefined} data-ds-label-filled={labelState?.filled||undefined} data-ds-animated-label={animated||undefined} data-ds-field-resolved={variables&&Object.hasOwn(variables,'--ds-field-checked-hover-surface')||undefined} {...anatomy} style={variables??fieldLabelColumnVariables(policy.labelColumnWidth)}>
  {choice?<div className="ds-field__choice-row">{children}{caption}</div>:inset?<div ref={body} className="ds-field__body">{caption}{labelSpace}{children}</div>:<>{aside?<div className="ds-field__label-row">{caption}{aside}</div>:caption}{edge?<div ref={body} className="ds-field__body">{children}</div>:children}</>}
  <FieldMessages id={id} helperText={rich?undefined:helperText} error={error}/>
 </div>;
 return beside?<div className="ds-field-label-host">{content}</div>:content;
}
