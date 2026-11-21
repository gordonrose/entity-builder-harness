import {useContext,useId,useRef,type CSSProperties,type ReactNode,type RefObject} from 'react';
import {useSurfacesPolicy,useSurfaceVariables,useResolvedSurface,SurfacePaintContext} from '../../04.providers/SurfacesScope.js';
import {ColourContext} from '../../04.providers/colourContext.js';
import {defaultModalPolicy,surfaceToneRoles} from '../../surfaces.js';
import {layoutBreakpoints} from '../../layout-primitives.js';
import {LayoutInputError} from '../../validation.js';
import {shadowClass} from '../../shadows.js';
import {IconButton} from '../Actions/Actions.js';
import {Divider} from '../../05.primitives/Surface/Surface.js';
import {ScrollArea} from '../../05.primitives/ScrollArea/ScrollArea.js';
import {useSurfaceOverlay} from '../../06.patterns/overlays/useSurfaceOverlay.js';
import {adjustColourTone} from '../../colour/tones.js';

export interface DialogProps{
 readonly open:boolean;readonly onOpenChange:(open:boolean)=>void;readonly title:string;
 readonly children:ReactNode;readonly description?:string;readonly footer?:ReactNode;
 readonly id?:string;readonly className?:string;readonly nonce?:string;
 readonly triggerRef?:RefObject<HTMLElement|null>;readonly initialFocusRef?:RefObject<HTMLElement|null>;
}
/** Controlled native modal; the app owns content/values, the design owns appearance. */
export function Dialog({open,onOpenChange,title,description,children,footer,id,className,nonce,triggerRef,initialFocusRef,...rest}:DialogProps){
 const surfaces=useSurfacesPolicy(),policy=surfaces.modal??defaultModalPolicy,colours=useContext(ColourContext),uid=useId();
 const resolved=useResolvedSurface(policy,surfaceToneRoles[policy.tone]);
 const dialog=useRef<HTMLDialogElement>(null),root=useRef<HTMLElement>(null),heading=useRef<HTMLHeadingElement>(null);
 if(Object.keys(rest).length||typeof open!=='boolean'||typeof onOpenChange!=='function'||typeof title!=='string'||!title.trim()||title.length>120||description!==undefined&&(typeof description!=='string'||!description.trim()||description.length>500)||nonce!==undefined&&(typeof nonce!=='string'||!nonce.trim()||nonce.length>256)||id!==undefined&&(typeof id!=='string'||!id.trim()||id.length>120)||className!==undefined&&typeof className!=='string')throw new LayoutInputError('surfaces.policy');
 const native=useSurfaceOverlay({open,modal:true,root,dialog,heading,triggerRef,initialFocusRef,onOpenChange});
 const instance=Array.from(uid).map(c=>/[a-z0-9_-]/i.test(c)?c:'_'+c.codePointAt(0)!.toString(16)+'_').join('');
 const candidate=policy.backdropColour?colours?.[policy.backdropColour]:undefined,paint=candidate&&/^#[\da-f]{6}$/i.test(candidate)?candidate:'#000000';
 const backdrop=adjustColourTone(paint,policy.backdropToneSteps??0).hex+Math.round(policy.backdropOpacity*255/100).toString(16).padStart(2,'0');
 // Literal validated paint avoids ::backdrop inheritance differences across browsers.
 const rules=`.ds-dialog[data-modal-instance="${instance}"]::backdrop{background:${backdrop};}@media(max-width:${layoutBreakpoints.xs}rem){.ds-dialog[data-modal-instance="${instance}"][data-modal-mobile=fullscreen]{inline-size:100dvw;max-inline-size:100dvw;block-size:100dvh;max-block-size:100dvh;border-radius:0;margin:0;}}`;
 const variables={...useSurfaceVariables(surfaces),'--ds-surface-paint':'var(--ds-modal-paint)','--ds-surface-ink':'var(--ds-modal-ink)','--ds-surface-link':'var(--ds-modal-link)','--ds-surface-focus':'var(--ds-modal-focus)','--ds-surface-effective-radius':'var(--ds-surface-radius)'};
 const hasFooter=footer!==undefined&&footer!==null&&footer!==false;
 return <dialog ref={node=>{dialog.current=node;root.current=node;}} id={id} className={['ds-surface','ds-dialog','ds-scrollbar--major',shadowClass(policy.shadow),className].filter(Boolean).join(' ')} style={variables as CSSProperties} data-modal-instance={instance} data-modal-height={policy.height} data-modal-mobile={policy.mobile} data-surface-tone={policy.tone} aria-labelledby={uid+'-title'} aria-describedby={description?uid+'-description':undefined} aria-modal="true" {...native}>
  <SurfacePaintContext.Provider value={resolved?.paint.hex}><style nonce={nonce}>{rules}</style>
  <header className="ds-dialog-header"><h2 ref={heading} id={uid+'-title'} tabIndex={-1} className="ds-type ds-heading ds-type--heading-3 ds-dialog-title" data-typography-role="heading-3">{title}</h2><IconButton variant="secondary" size="small" aria-label={'Close '+title.toLowerCase()} onClick={()=>onOpenChange(false)}><svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m6 6 12 12M18 6 6 18"/></svg></IconButton></header>
  {policy.dividers&&<Divider variant="container"/>}
  <ScrollArea label={title} variant="major" className="ds-dialog-body">{description&&<p id={uid+'-description'} className="ds-type ds-type--paragraph" data-typography-role="paragraph">{description}</p>}{children}</ScrollArea>
  {hasFooter&&<>{policy.dividers&&<Divider variant="container"/>}<footer className="ds-dialog-footer">{footer}</footer></>}
 </SurfacePaintContext.Provider></dialog>;
}
