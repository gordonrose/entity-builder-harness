import {presentationRecord,presentationChoice,presentationReject} from './presentation-input';
import {presentationLayers} from './layers';
import {defaultSurfaceWidthReference,surfaceMaximumWidthCSS,type SurfaceAppearance} from './surface-appearance';
export const barEdges=Object.freeze(['top','bottom'] as const);
export const barMovements=Object.freeze(['flow','sticky','pinned'] as const);
export const barReservations=Object.freeze(['none','initial','current'] as const);
export function barReservationsForMovement(movement:typeof barMovements[number]){return barReservations.filter(value=>movement==='flow'?value==='current':movement==='sticky'?value!=='none':true);}
export interface BarLayoutPolicy{readonly edge:typeof barEdges[number];readonly movement:typeof barMovements[number];readonly reservation:typeof barReservations[number]}
export function validateBarLayout(raw:unknown,path:readonly string[]=[]):BarLayoutPolicy{
 const p=presentationRecord(raw,['edge','movement','reservation'],[],path),edge=presentationChoice(p.edge,barEdges,[...path,'edge']),movement=presentationChoice(p.movement,barMovements,[...path,'movement']),reservation=presentationChoice(p.reservation,barReservations,[...path,'reservation']);
 if(!barReservationsForMovement(movement).includes(reservation))return presentationReject([...path,'reservation'],'reservation','Flow bars reserve their current size; sticky bars must reserve initial or current space.');
 return Object.freeze({edge,movement,reservation});
}
export interface BarMeasurements{readonly left:number;readonly width:number;readonly maximumWidth:number;readonly direction:'ltr'|'rtl';readonly viewportLeft:number;readonly viewportWidth:number;readonly viewportTop:number;readonly viewportBottom:number;readonly viewportHeight:number;readonly height:number;readonly initialHeight:number;readonly outerInline:number;readonly outerBlock:number;readonly initialOuterBlock:number}
export const emptyBarMeasurements:BarMeasurements=Object.freeze({left:0,width:0,maximumWidth:0,direction:'ltr',viewportLeft:0,viewportWidth:0,viewportTop:0,viewportBottom:0,viewportHeight:0,height:0,initialHeight:0,outerInline:0,outerBlock:0,initialOuterBlock:0});
/** Layout construction is shared and settings-owned, not CSS defaults in a surface. */
export function barLayoutVariables(p:BarLayoutPolicy,m:BarMeasurements,pinned:boolean,appearance:SurfaceAppearance,spacing:{inline:string;block:string}){
 const reserved=p.reservation==='none'?0:p.reservation==='initial'?m.initialHeight+m.initialOuterBlock*2:m.height+m.outerBlock*2;
 const viewport=(appearance.widthReference??defaultSurfaceWidthReference)==='viewport',referenceWidth=viewport?m.viewportWidth:m.width;
 const width=Math.max(0,Math.min(Math.max(0,referenceWidth-m.outerInline*2),appearance.maxWidth==='full'?referenceWidth:m.maximumWidth));
 const left=(viewport?m.viewportLeft-m.left:0)+(referenceWidth-width)/2;
 return {
  '--ds-bar-box-sizing':'border-box','--ds-bar-anchor-display':'flow-root','--ds-bar-anchor-position':'relative','--ds-bar-reserved-height':pinned?reserved+'px':'auto',
  '--ds-bar-position':pinned?'fixed':'relative','--ds-bar-left':pinned?m.left+'px':'auto','--ds-bar-right':'auto','--ds-bar-width':pinned?m.width+'px':'100%',
  '--ds-bar-frame-direction':'ltr','--ds-bar-content-direction':m.direction,
  '--ds-bar-top':pinned&&p.edge==='top'?m.viewportTop+'px':'auto','--ds-bar-bottom':pinned&&p.edge==='bottom'?Math.max(0,m.viewportHeight-m.viewportBottom)+'px':'auto',
  '--ds-bar-margin-block':pinned?'0px':spacing.block,'--ds-bar-margin-inline':'0px','--ds-bar-layer':String(presentationLayers.navigation),
  '--ds-bar-content-position':'relative','--ds-bar-content-left':m.width?left+'px':'0px','--ds-bar-content-top':pinned?(p.edge==='top'?m.outerBlock:-m.outerBlock)+'px':'0px','--ds-bar-content-width':m.width?width+'px':`calc(${viewport?'100dvw':'100%'} - ${spacing.inline} * 2)`,
  '--ds-bar-content-maximum':m.width||appearance.maxWidth==='full'?'none':surfaceMaximumWidthCSS(appearance.maxWidth),'--ds-bar-content-margin':m.width?'0px':'auto','--ds-bar-content-minimum':'0px',
  '--ds-bar-measure-position':'absolute','--ds-bar-measure-size':'0px','--ds-bar-measure-visibility':'hidden',
 };
}
