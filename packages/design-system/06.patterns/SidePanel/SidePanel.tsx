import {createContext,useContext,useEffect,useId,useRef,useState,type CSSProperties,type ReactNode,type RefObject} from 'react';
import {useSurfacesPolicy,useSurfaceVariables,useSurfacePaint,useResolvedSurface,SurfacePaintContext} from '../../04.providers/SurfacesScope.js';
import {defaultSidePanelPolicy,surfaceToneRoles,type SidePanelPolicy} from '../../surfaces.js';
import {layoutBreakpoints} from '../../layout-primitives.js';
import {spacingValueCSS} from '../../spacing.js';
import {resolveShellLayout,type ShellLayoutPolicy} from '../../shell-layout.js';
import {panelShellWidthLimits,panelWidthVariables,resolvePanelHeightLimits} from '@kanbien/design-system-contracts/panel';
import {useHeightLimits} from '../layout/useHeightLimits.js';
import {LayoutInputError} from '../../validation.js';
import {regionSizingVariables,heightAllocationLimits} from '../../region-sizing.js';
import {PanelHeaderFrame,PanelDismissAction} from '../PanelHeader/PanelHeader.js';
import {defaultPanelHeaderVisible,panelDismissalVariables} from '@kanbien/design-system-contracts';
import {ShellLayoutView} from '../ApplicationShell/ApplicationShell.js';
import {useSurfaceOverlay} from '../overlays/useSurfaceOverlay.js';

export interface SidePanelProps{readonly open:boolean;readonly onOpenChange:(open:boolean)=>void;readonly title:string;readonly children:ReactNode;readonly id?:string;readonly className?:string;readonly triggerRef?:RefObject<HTMLElement|null>;readonly initialFocusRef?:RefObject<HTMLElement|null>}
const NarrowContext=createContext<boolean|undefined>(undefined);
const HeightAllocationContext=createContext<RefObject<HTMLElement|null>|undefined>(undefined);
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
 const raw:ShellLayoutPolicy={schema:'kanbien.shell-layout/v4',bars:{'title-bar':null,'sub-navigation':null,'bottom-navigation':null,footer:null},sides:{'toolbar-start':null,'toolbar-end':null,'navigation-start':null,'navigation-end':null,'primary-panel':open&&policy.mode!=='overlay'?{side:policy.side,mode:policy.mode==='docked'?'reflow':'overlay',width:policy.width}:null,'secondary-panel':null,'tertiary-panel':null},panelOrder:['primary-panel','secondary-panel','tertiary-panel'],...panelShellWidthLimits(policy)};
 return resolveShellLayout(raw).policy;
}
export interface PanelHeaderPresentation{readonly sticky:boolean;readonly render:(props:{title:string;id:string;headingRef:RefObject<HTMLHeadingElement|null>;onClose:()=>void;visible:boolean})=>ReactNode}
interface PanelFrameOptions{readonly policy:SidePanelPolicy;readonly scrollbar?:'major'|'minor';readonly scrolling?:'auto'|'always';readonly header?:PanelHeaderPresentation;/** Menu-owned border; ordinary panels keep their existing frame. */readonly border?:boolean}
/** Internal frame options must not become public instance-level policy overrides. */
export function rejectPanelFrameOverrides(props:object){
 if(['policy','scrollbar','scrolling','header','border'].some(key=>Object.hasOwn(props,key)))throw new LayoutInputError('surfaces.policy');
}
/** Internal shared frame; public components select their own policy, never remap it. */
export function PanelFrame({policy,scrollbar='minor',scrolling='auto',header,border,open,onOpenChange,title,children,id,className,triggerRef,initialFocusRef,...rest}:SidePanelProps&PanelFrameOptions){
 const surfaces=useSurfacesPolicy(),pair=surfaceToneRoles[policy.tone],uid=useId(),heading=useRef<HTMLHeadingElement>(null),dialog=useRef<HTMLDialogElement>(null),root=useRef<HTMLElement>(null),body=useRef<HTMLDivElement>(null),ownAllocation=useRef<HTMLElement>(null),allocation=useContext(HeightAllocationContext);
 const narrow=useNarrow(root),presentation=panelPresentation(policy,narrow),mode=presentation.mode;
 const heightLimits=resolvePanelHeightLimits(policy,narrow),heightSizing=useHeightLimits(root,body,heightLimits,allocation??ownAllocation,false,mode,presentation.mobile==='fullscreen-overlay');
 if(Object.keys(rest).length||typeof open!=='boolean'||typeof onOpenChange!=='function'||typeof title!=='string'||!title.trim()||title.length>120)throw new LayoutInputError('surfaces.policy');
 const headerVisible=policy.showHeader??defaultPanelHeaderVisible,modalDismissal=!headerVisible&&mode==='overlay';
 const native=useSurfaceOverlay({open,modal:mode==='overlay',root,dialog,heading,triggerRef,initialFocusRef,onOpenChange});
 const space=spacingValueCSS;
 const colours=useSurfacePaint(policy,pair);
 const resolved=useResolvedSurface(policy,pair);
 const variables={...useSurfaceVariables(surfaces),...panelWidthVariables(policy,narrow),...heightSizing.variables,...panelDismissalVariables(policy),...(border===false?{'--ds-surface-border-width':'0px'}:{}),...regionSizingVariables({mode:presentation.height==='parent'?'fill-parent':'content',padding:'0px'}),'--ds-side-panel-padding':space(policy.padding),'--ds-side-panel-gap':space(policy.gap),'--ds-surface-padding':space(policy.padding),'--ds-surface-paint':colours.paint,'--ds-surface-ink':colours.ink,'--ds-surface-link':colours.link,'--ds-surface-focus':colours.focus};
 const headerProps={title,id:uid,headingRef:heading,onClose:()=>onOpenChange(false),visible:policy.showHeader??defaultPanelHeaderVisible};
 const headerNode=header?header.render(headerProps):<PanelHeaderFrame {...headerProps}/>;
 const fixedHeader=headerVisible&&(header?.sticky??true);
 const content=<SurfacePaintContext.Provider value={resolved?.paint.hex}>{fixedHeader&&headerNode}<div ref={body} className={'ds-side-panel-body ds-scrollbar--'+scrollbar} data-panel-scroll={scrolling==='always'?'always':undefined} role="region" aria-labelledby={uid} tabIndex={0}>{!fixedHeader&&headerNode}{children}</div>{modalDismissal&&<footer className="ds-panel-dismissal"><PanelDismissAction title={title} onClose={()=>onOpenChange(false)}/></footer>}</SurfacePaintContext.Provider>;
 const classes=['ds-side-panel',className].filter(Boolean).join(' ');
 if(mode==='overlay')return <dialog ref={node=>{dialog.current=node;root.current=node;ownAllocation.current=node?.parentElement??null;}} id={id} className={classes} style={variables as CSSProperties} data-height-limits={heightLimits?'true':undefined} data-panel-fixed-header={fixedHeader?'true':'false'} data-panel-mode="overlay" data-panel-dismissal={modalDismissal||undefined} data-panel-height={heightLimits?undefined:presentation.height} data-panel-mobile={presentation.mobile} data-panel-side={policy.side} aria-labelledby={uid} aria-modal="true" {...native}>{content}</dialog>;
 return <aside ref={node=>{root.current=node;ownAllocation.current=node?.parentElement??null;}} id={id} hidden={!open} className={classes} style={variables as CSSProperties} data-height-limits={heightLimits?'true':undefined} data-panel-fixed-header={fixedHeader?'true':'false'} data-panel-mode={mode} data-panel-height={heightLimits?undefined:presentation.height} data-panel-mobile={presentation.mobile} data-panel-side={policy.side} aria-labelledby={uid} onKeyDown={event=>{const nested=(event.target as Element).closest('dialog[open]');if(event.key==='Escape'&&!event.defaultPrevented&&(!nested||!event.currentTarget.contains(nested))){event.preventDefault();event.stopPropagation();onOpenChange(false);}}}>{content}</aside>;
}
export function SidePanel(props:SidePanelProps){
 const surfaces=useSurfacesPolicy();
 rejectPanelFrameOverrides(props);
 return <PanelFrame {...props} policy={surfaces.panel??defaultSidePanelPolicy}/>;
}
export interface SidePanelLayoutProps extends Omit<SidePanelProps,'children'>{readonly children:ReactNode;readonly panel:ReactNode;readonly mainLabel?:string}
/** Internal layout shared by panels and menu panels; existing shell guards apply. */
export function PanelLayoutFrame({policy,scrollbar='minor',scrolling='auto',header,border,children,panel,mainLabel='Panel workspace',...props}:SidePanelLayoutProps&PanelFrameOptions){
 const surfaces=useSurfacesPolicy();
 const root=useRef<HTMLDivElement>(null),narrow=useNarrow(root),presentation=panelPresentation(policy,narrow);
 const heightSizing=useHeightLimits(root,root,heightAllocationLimits(resolvePanelHeightLimits(policy,narrow)),root,true);
 const previous=useRef(props.open);useEffect(()=>{if(previous.current&&!props.open&&props.triggerRef?.current?.isConnected)props.triggerRef.current.focus();previous.current=props.open;},[props.open,props.triggerRef]);
 const element=<HeightAllocationContext.Provider value={root}><NarrowContext.Provider value={narrow}><PanelFrame {...props} policy={policy} scrollbar={scrollbar} scrolling={scrolling} {...(header?{header}:{})} {...(border===undefined?{}:{border})}>{panel}</PanelFrame></NarrowContext.Provider></HeightAllocationContext.Provider>;
 return <><div ref={root} className="ds-side-panel-frame" data-height-limits="true" data-panel-mobile={presentation.mobile} style={{...useSurfaceVariables(surfaces),...panelWidthVariables(policy,narrow),...heightSizing.variables,...(border===undefined?{}:{borderWidth:0})} as CSSProperties}>
  {presentation.mobile==='top-push'?<div className="ds-side-panel-top-push">{element}<section aria-label={mainLabel}>{children}</section></div>:<ShellLayoutView shell="side-panel" policy={sidePanelShell({...policy,mode:presentation.mode},props.open)} className="ds-side-panel-layout" contentOwnsSemantics slots={{main:{label:mainLabel,content:children},'primary-panel':{label:props.title,content:element}}}/>}
 </div>{presentation.mode==='overlay'&&element}</>;
}
export function SidePanelLayout(props:SidePanelLayoutProps){
 const surfaces=useSurfacesPolicy();
 rejectPanelFrameOverrides(props);
 return <PanelLayoutFrame {...props} policy={surfaces.panel??defaultSidePanelPolicy}/>;
}
