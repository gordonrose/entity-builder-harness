import type {TooltipArrowSide} from './policy';
export interface TooltipRect {readonly left:number;readonly right:number;readonly top:number;readonly bottom:number}
export interface TooltipPlacement {readonly side:TooltipArrowSide;readonly width:number;readonly height:number}
const extent=(n:number)=>Math.max(0,n);
export const tooltipPixels=(measurement:number)=>measurement+'px';
export function tooltipViewportBounds(viewport:{offsetLeft?:number;offsetTop?:number;width:number;height:number},inset:number):TooltipRect {
 const left=viewport.offsetLeft??0,top=viewport.offsetTop??0;
 return {left:left+inset,top:top+inset,right:left+viewport.width-inset,bottom:top+viewport.height-inset};
}
export function tooltipAvailableSize(viewport:TooltipRect){return {width:extent(viewport.right-viewport.left),height:extent(viewport.bottom-viewport.top)};}
/** Choose a fitting side with the greatest usable area; otherwise bound overflow
 * inside the largest available area. Sides name the bubble's arrow edge. */
export function chooseTooltipPlacement(anchor:TooltipRect,viewport:TooltipRect,bubble:{width:number;height:number},gap:number):TooltipPlacement {
 const width=extent(viewport.right-viewport.left),height=extent(viewport.bottom-viewport.top);
 const options:TooltipPlacement[]=[
  {side:'top',width,height:extent(viewport.bottom-anchor.bottom-gap)},
  {side:'bottom',width,height:extent(anchor.top-viewport.top-gap)},
  {side:'left',width:extent(viewport.right-anchor.right-gap),height},
  {side:'right',width:extent(anchor.left-viewport.left-gap),height},
 ];
 const fitting=options.filter(p=>p.width>=bubble.width&&p.height>=bubble.height);
 return (fitting.length?fitting:options).sort((a,b)=>b.width*b.height-a.width*a.height)[0]!;
}
export function positionTooltip(anchor:TooltipRect,viewport:TooltipRect,bubble:{width:number;height:number},side:TooltipArrowSide,gap:number){
 const cx=(anchor.left+anchor.right)/2,cy=(anchor.top+anchor.bottom)/2;
 const clamp=(n:number,min:number,max:number)=>Math.max(min,Math.min(n,Math.max(min,max)));
 const x=clamp(side==='left'?anchor.right+gap:side==='right'?anchor.left-gap-bubble.width:cx-bubble.width/2,viewport.left,viewport.right-bubble.width);
 const y=clamp(side==='top'?anchor.bottom+gap:side==='bottom'?anchor.top-gap-bubble.height:cy-bubble.height/2,viewport.top,viewport.bottom-bubble.height);
 return {x,y,arrowX:clamp(cx-x,gap,bubble.width-gap),arrowY:clamp(cy-y,gap,bubble.height-gap)};
}
