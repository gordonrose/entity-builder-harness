import {Children,createContext,useContext,useId,useState,type ReactNode} from 'react';
import {ActionTarget,ActionsScope,Button as SharedButton,IconButton as SharedIconButton,Link as SharedLink,type ButtonProps,type IconButtonProps,type LinkProps,type ActionPolicy,type ActionVariant,type ActionSize} from '@kanbien/design-system';

export interface ActionElement {
  readonly id:string;
  readonly label:string;
  readonly kind:'button'|'icon'|'link';
  readonly variant:ActionVariant;
  readonly size:ActionSize;
  readonly baseVariant:ActionVariant;
  readonly baseSize:ActionSize;
  readonly disabled:boolean;
  readonly loading:boolean;
}
export interface ActionOverride {readonly variant?:ActionVariant;readonly size?:ActionSize}
interface Inspection {
  readonly policy:ActionPolicy;
  readonly overrides:Readonly<Record<string,ActionOverride>>;
  readonly onSelect:(element:ActionElement,trigger:HTMLElement)=>void;
}
const Context=createContext<Inspection|null>(null);
export function ActionInspectionProvider({value,children}:{value:Inspection|null;children:ReactNode}) {return <Context value={value}>{children}</Context>;}

function useInspected(props:{children?:ReactNode;'aria-label'?:string|undefined;variant?:ActionVariant|undefined;size?:ActionSize|undefined;disabled?:boolean|undefined;loading?:boolean|undefined},kind:ActionElement['kind']){
  const id=useId(),ctx=useContext(Context);
  const override=ctx?.overrides[id];
  const text=Children.toArray(props.children).map(child=>typeof child==='string'||typeof child==='number'?String(child):'').join('').trim();
  const label=props['aria-label']??(text||'Action');
  const element:ActionElement={id,label,kind,baseVariant:props.variant??'primary',baseSize:props.size??'medium',variant:override?.variant??props.variant??'primary',size:override?.size??props.size??'medium',disabled:props.disabled??false,loading:props.loading??false};
  return {ctx,element};
}
function Target({ctx,element,children}:{ctx:Inspection|null;element:ActionElement;children:ReactNode}){
  const [pointerState,setPointerState]=useState<'hover'|'pressed'|undefined>();
  if(!ctx)return children;
  return <ActionTarget label={`Edit ${element.label}`} onActivate={trigger=>ctx.onSelect(element,trigger)}
    onPointerEnter={()=>setPointerState('hover')} onPointerLeave={()=>setPointerState(undefined)}
    onPointerDown={()=>setPointerState('pressed')} onPointerUp={e=>setPointerState(e.pointerType==='touch'?undefined:'hover')}
    onPointerCancel={()=>setPointerState(undefined)}>
    <ActionsScope policy={ctx.policy} className="controls-action-scope" inert data-ds-preview-state={pointerState}>{children}</ActionsScope>
  </ActionTarget>;
}
export function Button(props:ButtonProps){
  const {ctx,element}=useInspected(props,'button');
  return <Target ctx={ctx} element={element}><SharedButton {...props} variant={element.variant} size={element.size}/></Target>;
}
export function IconButton(props:IconButtonProps){
  const {ctx,element}=useInspected(props,'icon');
  return <Target ctx={ctx} element={element}><SharedIconButton {...props} variant={element.variant} size={element.size}/></Target>;
}
export function Link(props:LinkProps){
  const {ctx,element}=useInspected({...props,variant:props.variant==='inline'?undefined:props.variant},'link');
  if(props.variant===undefined||props.variant==='inline')return <SharedLink {...props}/>;
  return <Target ctx={ctx} element={element}><SharedLink {...props} variant={element.variant} size={element.size}/></Target>;
}
