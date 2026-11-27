import {shellPanelWidths} from '../foundations/index';
import {scrollBoundaryVariables} from '../foundations/scroll-boundary';
export {shellPanelWidths} from '../foundations/index';
import {LayoutInputError} from "./validation.js";
import {validateRegionSizing,type RegionSizingPolicy} from "./region-sizing.js";
import {validateScrollBoundary,defaultScrollBoundary,type ScrollBoundary} from '../foundations/scroll-boundary';

export const shellBarSlots=["title-bar","sub-navigation","bottom-navigation","footer"] as const;
const legacySideSlots=["navigation-start","primary-panel","secondary-panel","navigation-end"] as const;
const v2SideSlots=["toolbar-start",...legacySideSlots,"toolbar-end"] as const;
export const shellPanelSlots=["primary-panel","secondary-panel","tertiary-panel"] as const;
export type ShellPanelSlot=typeof shellPanelSlots[number];
export const shellSideSlots=[...v2SideSlots,"tertiary-panel"] as const;
export const shellSlots=[...shellBarSlots,...shellSideSlots,"main"] as const;
export type ShellSlot=typeof shellSlots[number];
export type ShellBarSlot=typeof shellBarSlots[number];
export type ShellSideSlot=typeof shellSideSlots[number];
export type ShellWidth="quarter"|"sixth"|"eighth"|"third"|"half"|"two-thirds"|"three-quarters"|"twenty-fourth"|"sixteenth"|"thirty-second";
export type ShellBarPolicy=Extract<RegionSizingPolicy,{mode:"content"|"fill-parent"}> & {mode:"content"}
  | Extract<RegionSizingPolicy,{mode:"fixed"|"minimum"}> & {mode:"minimum"};
export interface ShellSidePolicy {readonly side:"start"|"end";readonly mode:"reflow"|"overlay";readonly width:ShellWidth;readonly overlayPlacement?:"shell-edge"|"beside-primary"|"over-primary"|"in-order"|"over-previous"}
interface ShellLayoutBase {
  readonly scrollBoundary?:ScrollBoundary;
  readonly bars:Readonly<Record<ShellBarSlot,ShellBarPolicy|null>>;
  readonly mainMinimum:string;
  readonly sideMinimum:string;
}
export type ShellLayoutPolicy=ShellLayoutBase&(
 {readonly schema:"kanbien.shell-layout/v1";readonly sides:Readonly<Record<typeof legacySideSlots[number],ShellSidePolicy|null>>&{readonly "toolbar-start"?:never;readonly "toolbar-end"?:never;readonly "tertiary-panel"?:never}}|
 {readonly schema:"kanbien.shell-layout/v2"|"kanbien.shell-layout/v3";readonly sides:Readonly<Record<typeof v2SideSlots[number],ShellSidePolicy|null>>&{readonly "tertiary-panel"?:never}}|
 {readonly schema:"kanbien.shell-layout/v4";readonly panelOrder:readonly ShellPanelSlot[];readonly sides:Readonly<Record<ShellSideSlot,ShellSidePolicy|null>>});
export type ShellLayoutMap=Readonly<Record<string,ShellLayoutPolicy>>;
export const shellTracks:Readonly<Record<ShellWidth,number>>=Object.freeze({quarter:6,sixth:4,eighth:3,third:8,half:12,"two-thirds":16,"three-quarters":18,"twenty-fourth":1,sixteenth:1.5,"thirty-second":0.75});
/** V4 compositions may explicitly disable minima; earlier schema bounds stay fixed. */
export const shellMinimumLimits=Object.freeze({main:Object.freeze({minimum:0,maximum:32}),side:Object.freeze({minimum:0,maximum:16})});
const fail=():never=>{throw new LayoutInputError("layout.shell");};
const record=(v:unknown):v is Record<string,unknown>=>typeof v==="object"&&v!==null&&!Array.isArray(v)&&[Object.prototype,null].includes(Object.getPrototypeOf(v));
function closed(raw:unknown,keys:readonly string[]){if(!record(raw)||Object.keys(raw).length!==keys.length||Object.keys(raw).some(k=>!keys.includes(k)))return fail();return raw;}
function minimum(raw:unknown,low:number,high:number){if(typeof raw!=="string"||raw.length>32||!/^(0|[1-9]\d*)(\.\d+)?rem$/.test(raw)||Number.parseFloat(raw)<low||Number.parseFloat(raw)>high)return fail();return raw;}
/** Browser-safe literal contract. Every returned nested object is detached. */
export function validateShellLayout(raw:unknown):ShellLayoutPolicy {
  const v4=record(raw)&&raw.schema==="kanbien.shell-layout/v4";
  const hasBoundary=record(raw)&&Object.hasOwn(raw,'scrollBoundary');
  const p=closed(raw,[...(v4?["schema","bars","sides","mainMinimum","sideMinimum","panelOrder"]:["schema","bars","sides","mainMinimum","sideMinimum"]),...(hasBoundary?['scrollBoundary']:[])]);
  if(v4&&(!Array.isArray(p.panelOrder)||p.panelOrder.length!==3||new Set(p.panelOrder).size!==3||p.panelOrder.some(s=>!shellPanelSlots.includes(s))))return fail();
  if(p.schema!=="kanbien.shell-layout/v1"&&p.schema!=="kanbien.shell-layout/v2"&&p.schema!=="kanbien.shell-layout/v3"&&!v4)return fail();
  const v3=p.schema==="kanbien.shell-layout/v3"||v4,v2=p.schema!=="kanbien.shell-layout/v1",sideSlots=v4?shellSideSlots:v2?v2SideSlots:legacySideSlots;
  const bars=closed(p.bars,shellBarSlots),sides=closed(p.sides,sideSlots);
  const checkedBars=Object.fromEntries(shellBarSlots.map(slot=>{
    if(bars[slot]===null)return [slot,null];
    let policy:RegionSizingPolicy;try{policy=validateRegionSizing(bars[slot]);}catch{return fail();}
    if(policy.mode!=="content"&&policy.mode!=="minimum")return fail();
    return [slot,Object.freeze(policy)];
  })) as unknown as ShellLayoutPolicy["bars"];
  const checkedSides=Object.fromEntries(sideSlots.map(slot=>{
    if(sides[slot]===null)return [slot,null];
    const rawSide=sides[slot];
    const hasPlacement=record(rawSide)&&Object.hasOwn(rawSide,"overlayPlacement");
    const side=closed(rawSide,hasPlacement?["side","mode","width","overlayPlacement"]:["side","mode","width"]);
    if(hasPlacement&&(side.mode!=="overlay"||(v4?!shellPanelSlots.includes(slot as ShellPanelSlot)||!["in-order","over-previous"].includes(side.overlayPlacement as string):!v3||slot!=="secondary-panel"||!["shell-edge","beside-primary","over-primary"].includes(side.overlayPlacement as string))))return fail();
    if((side.side!=="start"&&side.side!=="end")||(side.mode!=="reflow"&&side.mode!=="overlay")||typeof side.width!=="string"||!Object.hasOwn(shellTracks,side.width))return fail();
    const rail=slot.startsWith("toolbar-"),navigation=slot.startsWith("navigation-");
    const widths=rail?["twenty-fourth",v3?"thirty-second":"sixteenth"]:!v2||navigation?["quarter","sixth","eighth"]:shellPanelWidths;
    if(!(widths as readonly string[]).includes(side.width))return fail();
    if(rail&&(side.side!==(slot==="toolbar-start"?"start":"end")||side.mode!=="reflow"))return fail();
    if(slot==="navigation-start"&&(side.side!=="start"||side.mode!=="reflow")||slot==="navigation-end"&&(side.side!=="end"||side.mode!=="reflow"))return fail();
    return [slot,Object.freeze({side:side.side,mode:side.mode,width:side.width,...(hasPlacement?{overlayPlacement:side.overlayPlacement}:{})})];
  })) as unknown as ShellLayoutPolicy["sides"];
  const used=Object.values(checkedSides).reduce((n,s)=>n+(s?.mode==="reflow"?shellTracks[s.width]:0),0);
  const overlay=Object.values(checkedSides).reduce((n,s)=>n+(s?.mode==="overlay"?shellTracks[s.width]:0),0);
  if(used>18||!v4&&overlay>24)return fail();
  const secondary=checkedSides["secondary-panel"],primary=checkedSides["primary-panel"];
  if(!v4&&secondary?.overlayPlacement&&secondary.overlayPlacement!=="shell-edge"){
    if(primary?.mode!=="reflow"||primary.side!==secondary.side)return fail();
    const edge=shellSideSlots.filter(s=>checkedSides[s]?.side===primary.side);
    if(primary.side==="end")edge.reverse();
    let offset=0;for(const slot of edge){if(slot==="primary-panel")break;const p=checkedSides[slot];if(p?.mode==="reflow")offset+=shellTracks[p.width];}
    if(secondary.overlayPlacement==="beside-primary")offset+=shellTracks[primary.width];
    if(offset+shellTracks[secondary.width]>24)return fail();
  }
  const result=Object.freeze({schema:p.schema,bars:Object.freeze(checkedBars),sides:Object.freeze(checkedSides),mainMinimum:minimum(p.mainMinimum,v4?shellMinimumLimits.main.minimum:16,shellMinimumLimits.main.maximum),sideMinimum:minimum(p.sideMinimum,v4?shellMinimumLimits.side.minimum:6,shellMinimumLimits.side.maximum),...(v4?{panelOrder:Object.freeze([...(p.panelOrder as ShellPanelSlot[])])}:{}),...(hasBoundary?{scrollBoundary:validateScrollBoundary(p.scrollBoundary)}:{})}) as ShellLayoutPolicy;
  if(result.schema==="kanbien.shell-layout/v4")orderedBandPlacements(result,24-used);
  return result;
}
interface ShellPlacement {start:number;span:number;offset:number;narrowOffset?:number;layer?:number}
/** Reusable single-page allocation; applications select its identity, not its geometry. */
export const scrollablePageShell='scrollable-page';
export const defaultScrollShellLayout:ShellLayoutPolicy=validateShellLayout({
 schema:'kanbien.shell-layout/v4',scrollBoundary:defaultScrollBoundary,
 bars:{'title-bar':null,'sub-navigation':null,'bottom-navigation':null,footer:null},
 sides:{'toolbar-start':null,'toolbar-end':null,'navigation-start':null,'navigation-end':null,'primary-panel':null,'secondary-panel':null,'tertiary-panel':null},
 mainMinimum:'0rem',sideMinimum:'0rem',panelOrder:['primary-panel','secondary-panel','tertiary-panel'],
});
function orderedBandPlacements(policy:Extract<ShellLayoutPolicy,{schema:"kanbien.shell-layout/v4"}>,mainTracks:number){
 const placements:Partial<Record<ShellSideSlot,ShellPlacement>>&Record<"main",ShellPlacement>={main:{start:1,span:mainTracks,offset:0}};
 let totalExtent=0,startReservation=0;
 for(const side of["start","end"] as const){
  const panels=policy.panelOrder.filter(s=>policy.sides[s]?.side===side);if(side==="end")panels.reverse();
  const edge:ShellSideSlot[]=side==="start"?["toolbar-start","navigation-start",...panels]:["toolbar-end","navigation-end",...panels];
  let cursor=0,narrowCursor=0,layer=0,previous:{offset:number;narrowOffset:number;mode:string}|undefined;
  for(const slot of edge){const p=policy.sides[slot];if(!p)continue;const span=shellTracks[p.width],panel=shellPanelSlots.includes(slot as ShellPanelSlot),over=p.overlayPlacement==="over-previous";
   if(over&&!previous)return fail();
   const offset=over?previous!.offset:cursor,narrowOffset=over&&previous?.mode==="overlay"?previous.narrowOffset:narrowCursor;
   placements[slot]={start:side==="start"?offset+1:25-offset-span,span,offset,narrowOffset,layer:panel?++layer:4};
   cursor=Math.max(cursor,offset+span);if(p.mode==="overlay")narrowCursor=Math.max(narrowCursor,narrowOffset+span);
   if(p.mode==="reflow"&&side==="start")startReservation+=span;
   if(panel)previous={offset,narrowOffset,mode:p.mode};
  }
  totalExtent+=cursor;
 }
 if(totalExtent>24)return fail();placements.main.start=startReservation+1;return placements;
}
/** One common parent, no per-panel percentages of an already reduced main. */
export function resolveShellLayout(raw:unknown){
  const policy=validateShellLayout(raw);
  const keys=policy.schema==="kanbien.shell-layout/v4"?["toolbar-start","navigation-start",...policy.panelOrder,"navigation-end","toolbar-end"] as const:shellSideSlots;
  const active=keys.filter(slot=>policy.sides[slot]);
  const start=active.filter(s=>policy.sides[s]!.side==="start"),end=active.filter(s=>policy.sides[s]!.side==="end");
  const order=[...start,"main" as const,...end];
  const mainTracks=24-active.reduce((n,s)=>n+(policy.sides[s]!.mode==="reflow"?shellTracks[policy.sides[s]!.width]:0),0);
  const required=Math.max(Number.parseFloat(policy.mainMinimum)*24/mainTracks,...active.filter(s=>policy.sides[s]!.mode==="reflow").map(s=>(s.startsWith("toolbar-")?2:Number.parseFloat(policy.sideMinimum))*24/shellTracks[policy.sides[s]!.width]));
  const breakpoint=([40,48,64,80,96,128] as const).find(n=>n>=required)!;
  if(policy.schema==="kanbien.shell-layout/v4")return {policy,order,placements:orderedBandPlacements(policy,mainTracks),mainTracks,breakpoint};
  let track=1;const overlayOffset:Partial<Record<ShellSideSlot,number>>={};
  for(const side of["start","end"] as const){
    const overlays=active.filter(s=>policy.sides[s]!.side===side&&policy.sides[s]!.mode==="overlay");
    if(side==="end")overlays.reverse();
    let offset=0;for(const slot of overlays){overlayOffset[slot]=offset;offset+=shellTracks[policy.sides[slot]!.width];}
  }
  const secondary=policy.sides["secondary-panel"];
  if(secondary?.overlayPlacement&&secondary.overlayPlacement!=="shell-edge"){
    const edge=active.filter(s=>policy.sides[s]!.side===secondary.side);if(secondary.side==="end")edge.reverse();
    let offset=0;for(const slot of edge){if(slot==="primary-panel")break;const p=policy.sides[slot]!;if(p.mode==="reflow")offset+=shellTracks[p.width];}
    if(secondary.overlayPlacement==="beside-primary")offset+=shellTracks[policy.sides["primary-panel"]!.width];
    overlayOffset["secondary-panel"]=offset;
  }
  const placements=Object.fromEntries(order.map(slot=>{
    if(slot==="main"){const result=[slot,{start:track,span:mainTracks,offset:0}];track+=mainTracks;return result;}
    const s=policy.sides[slot]!,span=shellTracks[s.width];
    if(s.mode==="overlay")return [slot,{start:0,span,offset:overlayOffset[slot]!}];
    const result=[slot,{start:track,span,offset:0}];track+=span;return result;
  })) as Partial<Record<ShellSideSlot,ShellPlacement>>&Record<"main",ShellPlacement>;
  return {policy,order,placements,mainTracks,breakpoint};
}
export const shellLayoutFieldGuide={
  scrollBoundary:"Optional available-layout | viewport. Only attached surfaces covering the whole allocation shorten available-layout scrolling. Floating navigation leaves the track beside it. Omission preserves legacy rendering; runtime bounds are not stored.",
  bars:"All four keys required. null omits a bar; content/minimum region policies grow with content.",
  sides:"V1 has four keys; v2 adds toolbar-start/end outside the adjacent navigation. V4 adds tertiary-panel and panelOrder. null omits a region. Navigation/tool rails reflow at their named logical side; panels independently select side/mode.",
  widths:"V1: quarter6, sixth4, eighth3. V2 panels also third8, half12, two-thirds16, three-quarters18; rails twenty-fourth1 or sixteenth1.5. V3 replaces sixteenth with thirty-second0.75 and uses96 quarter-tracks. Same24 parent tracks; v2 renders48 half-tracks. Reflow leaves6 main tracks. V1-v3 overlays total<=24; v4 checks actual combined band extents including intentional overlap.",
  panelOrder:"V4: all three panel IDs exactly once, logical start-to-end. Side selects band; in-order overlays advance the band but do not reserve main width, over-previous overlaps the outer neighbour. Combined band extents <=24.",
  minima:"V1-v3 mainMinimum16..32rem and sideMinimum6..16rem. V4 allows explicit zero minima up to32/16rem. Derived40/48/64/80/96/128rem container thresholds use the selected minima.",
  overlays:"Non-modal geometry only. Same-side overlays are adjacent from the parent's logical edge; V3 secondary overlays may anchor beside/over a same-side reflow primary, with shell-edge fallback below stacking. Apps own dismissal and future drawer interactions.",
} as const;
/** Fixed track/overlay construction consumes the already validated shell selection. */
export const shellMainMode='reflow' as const;
export function shellPlacementVariables(resolved:ReturnType<typeof resolveShellLayout>){
 const {policy,order,placements}=resolved;
 const v4=policy.schema==='kanbien.shell-layout/v4';
 const scale=v4?4:policy.schema==='kanbien.shell-layout/v3'?4:policy.schema==='kanbien.shell-layout/v2'?2:1;
  const overlays=order.filter((s):s is ShellSideSlot=>s!=="main"&&policy.sides[s]?.mode==="overlay");
  const overlayWidth=(slot:ShellSideSlot)=>{
    const span=placements[slot]!.span,others=overlays.filter(s=>s!==slot).reduce((sum,s)=>sum+placements[s]!.span,0);
    return `max(${span/24*100}%, min(12rem, ${100/Math.max(1,overlays.length)}%, ${(24-others)/24*100}%))`;
  };
 return Object.freeze(Object.fromEntries(order.map(slot=>{
  const side=slot==='main'?null:policy.sides[slot as ShellSideSlot]!,place=placements[slot]!;
  const anchored=!v4&&side?.overlayPlacement&&side.overlayPlacement!=="shell-edge";
  const preceding=!anchored&&place.offset?overlays.find(s=>s!==slot&&policy.sides[s]!.side===side?.side):undefined;
  return [slot,Object.freeze({"--ds-shell-layer":place.layer??(side?.mode==="overlay"?2:0),"--ds-shell-track-start":(place.start-1)*scale+1,"--ds-shell-track-span":place.span*scale,"--ds-shell-anchor-offset":anchored?place.offset/24*100+"%":"0%","--ds-shell-width":side?.mode==="overlay"?v4?place.span/24*100+"%":anchored?place.span/24*100+"%":overlayWidth(slot as ShellSideSlot):place.span/24*100+"%","--ds-shell-offset":v4?`calc(${(place.narrowOffset??0)/24*100}% + var(--ds-shell-anchor-scale, 0) * ${(place.offset-(place.narrowOffset??0))/24*100}%)`:anchored?"calc(var(--ds-shell-anchor-scale, 0) * var(--ds-shell-anchor-offset))":preceding?overlayWidth(preceding):"0%",...(slot==='main'&&policy.scrollBoundary!==undefined?scrollBoundaryVariables(null):{})})];
 })));
}
