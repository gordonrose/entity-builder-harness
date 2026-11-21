import {createContext,useContext,useEffect,useId,useRef,useState,type CSSProperties,type ReactNode,type RefObject} from 'react';
import {useSurfacesPolicy,useSurfaceVariables,useSurfacePaint,useResolvedSurface,SurfacePaintContext} from '../../04.providers/SurfacesScope.js';
import {defaultSidePanelPolicy,surfaceToneRoles,type SidePanelPolicy} from '../../surfaces.js';
import {layoutBreakpoints} from '../../layout-primitives.js';
import {spacingValueCSS} from '../../spacing.js';
import {resolveShellLayout,shellTracks,type ShellLayoutPolicy} from '../../shell-layout.js';
import {LayoutInputError} from '../../validation.js';
import {regionSizingVariables} from '../../region-sizing.js';
import {IconButton} from '../../07.components/Actions/Actions.js';
import {ShellLayoutView} from '../ApplicationShell/ApplicationShell.js';
import {useSurfaceOverlay} from '../overlays/useSurfaceOverlay.js';

export interface SidePanelProps{readonly open:boolean;readonly onOpenChange:(open:boolean)=>void;readonly title:string;readonly children:ReactNode;readonly id?:string;readonly className?:string;readonly triggerRef?:RefObject<HTMLElement|null>;readonly initialFocusRef?:RefObject<HTMLElement|null>}
const NarrowContext=createContext<boolean|undefined>(undefined);
function useNarrow(root:RefObject<HTMLElement|null>){
 const inherited=useContext(NarrowContext),[narrow,setNarrow]=useState(false);
 useEffect(()=>{if(inherited!==undefined)return;const view=root.current?.ownerDocument.defaultView;if(!view)return;const media=view.matchMedia(`(max-width:${layoutBreakpoints.xs}rem)`),update=()=>setNarrow(media.matches);update();media.addEventListener('change',update);return ()=>media.removeEventListener('change',update);},[inherited,root]);
 return inherited??narrow;
}
export function panelPresentation(policy:SidePanelPolicy,narrow:boolean){
 const mobile=narrow?policy.mobile:undefined,mode=mobile?(mobile.mode==='top-push'?'docked':'overlay'):policy.mode;
 return {mode,height:mobile?.height??policy.height??(mode==='overlay'?'viewport':'parent'),mobile:mobile?.mode};
}
export function sidePanelShell(policy:SidePanelPolicy,open:boolean):ShellLayoutPolicy{
 const raw:ShellLayoutPolicy={schema:'kanbien.shell-layout/v4',bars:{'title-bar':null,'sub-navigation':null,'bottom-navigation':null,footer:null},sides:{'toolbar-start':null,'toolbar-end':null,'navigation-start':null,'navigation-end':null,'primary-panel':open&&policy.mode!=='overlay'?{side:policy.side,mode:policy.mode==='docked'?'reflow':'overlay',width:policy.width}:null,'secondary-panel':null,'tertiary-panel':null},panelOrder:['primary-panel','secondary-panel','tertiary-panel'],mainMinimum:'24rem',sideMinimum:'16rem'};
 return resolveShellLayout(raw).policy;
}
export function SidePanel({open,onOpenChange,title,children,id,className,triggerRef,initialFocusRef,...rest}:SidePanelProps){
 const surfaces=useSurfacesPolicy(),policy=surfaces.panel??defaultSidePanelPolicy,pair=surfaceToneRoles[policy.tone],uid=useId(),heading=useRef<HTMLHeadingElement>(null),dialog=useRef<HTMLDialogElement>(null),root=useRef<HTMLElement>(null);
 const narrow=useNarrow(root),presentation=panelPresentation(policy,narrow),mode=presentation.mode;
 if(Object.keys(rest).length||typeof open!=='boolean'||typeof onOpenChange!=='function'||typeof title!=='string'||!title.trim()||title.length>120)throw new LayoutInputError('surfaces.policy');
 const native=useSurfaceOverlay({open,modal:mode==='overlay',root,dialog,heading,triggerRef,initialFocusRef,onOpenChange});
 const space=spacingValueCSS;
 const width=presentation.mobile==='side-overlay'&&policy.mobile?.widthPercent!==undefined?`${policy.mobile.widthPercent}dvw`:presentation.mobile==='fullscreen-overlay'||narrow&&!presentation.mobile?'100dvw':`min(100dvw,max(18rem,${shellTracks[policy.width]/24*100}dvw))`;
 const colours=useSurfacePaint(policy,pair);
 const resolved=useResolvedSurface(policy,pair);
 const variables={...useSurfaceVariables(surfaces),...regionSizingVariables({mode:presentation.height==='parent'?'fill-parent':'content',padding:'0px'}),'--ds-side-panel-padding':space(policy.padding),'--ds-side-panel-gap':space(policy.gap),'--ds-side-panel-width':width,'--ds-surface-padding':space(policy.padding),'--ds-surface-paint':colours.paint,'--ds-surface-ink':colours.ink,'--ds-surface-link':colours.link,'--ds-surface-focus':colours.focus};
 const content=<SurfacePaintContext.Provider value={resolved?.paint.hex}><header className="ds-side-panel-header"><h2 ref={heading} id={uid} tabIndex={-1} className="ds-type ds-heading ds-type--heading-3 ds-side-panel-title" data-typography-role="heading-3">{title}</h2><IconButton variant="secondary" size="small" aria-label={'Close '+title.toLowerCase()} onClick={()=>onOpenChange(false)}><svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m6 6 12 12M18 6 6 18"/></svg></IconButton></header><div className="ds-side-panel-body ds-scrollbar--major">{children}</div></SurfacePaintContext.Provider>;
 const classes=['ds-side-panel',className].filter(Boolean).join(' ');
 if(mode==='overlay')return <dialog ref={node=>{dialog.current=node;root.current=node;}} id={id} className={classes} style={variables as CSSProperties} data-panel-mode="overlay" data-panel-height={presentation.height} data-panel-mobile={presentation.mobile} data-panel-side={policy.side} aria-labelledby={uid} aria-modal="true" {...native}>{content}</dialog>;
 return <aside ref={node=>{root.current=node;}} id={id} hidden={!open} className={classes} style={variables as CSSProperties} data-panel-mode={mode} data-panel-height={presentation.height} data-panel-mobile={presentation.mobile} data-panel-side={policy.side} aria-labelledby={uid} onKeyDown={event=>{const nested=(event.target as Element).closest('dialog[open]');if(event.key==='Escape'&&!event.defaultPrevented&&(!nested||!event.currentTarget.contains(nested))){event.preventDefault();event.stopPropagation();onOpenChange(false);}}}>{content}</aside>;
}
export interface SidePanelLayoutProps extends Omit<SidePanelProps,'children'>{readonly children:ReactNode;readonly panel:ReactNode;readonly mainLabel?:string}
export function SidePanelLayout({children,panel,mainLabel='Panel workspace',...props}:SidePanelLayoutProps){
 const surfaces=useSurfacesPolicy(),policy=surfaces.panel??defaultSidePanelPolicy;
 const root=useRef<HTMLDivElement>(null),narrow=useNarrow(root),presentation=panelPresentation(policy,narrow);
 const previous=useRef(props.open);useEffect(()=>{if(previous.current&&!props.open&&props.triggerRef?.current?.isConnected)props.triggerRef.current.focus();previous.current=props.open;},[props.open,props.triggerRef]);
 const element=<SidePanel {...props}>{panel}</SidePanel>;
 return <NarrowContext.Provider value={narrow}><div ref={root} className="ds-side-panel-frame" data-panel-height={presentation.height} data-panel-mobile={presentation.mobile} style={useSurfaceVariables(surfaces) as CSSProperties}>
  {presentation.mobile==='top-push'?<div className="ds-side-panel-top-push">{element}<section aria-label={mainLabel}>{children}</section></div>:<ShellLayoutView shell="side-panel" policy={sidePanelShell({...policy,mode:presentation.mode},props.open)} className="ds-side-panel-layout" contentOwnsSemantics slots={{main:{label:mainLabel,content:children},'primary-panel':{label:props.title,content:element}}}/>}
 </div>{presentation.mode==='overlay'&&element}</NarrowContext.Provider>;
}
