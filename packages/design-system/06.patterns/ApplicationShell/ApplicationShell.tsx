import {type CSSProperties,type HTMLAttributes,type ReactNode} from "react";
import {useSelectedDesign} from "../../04.providers/DesignProvider.js";
import {regionId,regionSizingVariables} from "../../region-sizing.js";
import {resolveShellLayout,shellSlots,shellBarSlots,type ShellSlot,type ShellBarSlot,type ShellSideSlot,type ShellLayoutPolicy} from "../../shell-layout.js";
import {LayoutInputError} from "../../validation.js";
export interface ShellContent {readonly label:string;readonly content:ReactNode}
export type ApplicationShellProps=Omit<HTMLAttributes<HTMLDivElement>,"style"|"children">&{
  readonly shell:string;
  readonly slots:Partial<Record<ShellSlot,ShellContent>>&{readonly main:ShellContent};
};
/** Selected layout only. Apps supply content, navigation behaviour and dismissal. */
export function ApplicationShell({shell,slots,className,...props}:ApplicationShellProps){
  const selected=useSelectedDesign(),policies=selected?.registry.designs.find(d=>d.id===selected.design)?.shells;
  const raw=policies&&Object.hasOwn(policies,shell)?policies[shell]:undefined;
  if(!raw)throw new LayoutInputError('layout.shell');
  return <ShellLayoutView {...props} shell={shell} policy={raw} slots={slots} className={className} contentOwnsSemantics={false}/>;
}
/** Internal renderer shared by selected shells and the closed side-panel composition. */
export function ShellLayoutView({policy:raw,shell,slots,className,contentOwnsSemantics=false,...props}:ApplicationShellProps&{policy:ShellLayoutPolicy;contentOwnsSemantics?:boolean}){
  if(!regionId(shell)||Object.hasOwn(props,"style")||Object.hasOwn(props,"children")||!slots||Object.keys(slots).some(k=>!shellSlots.includes(k as ShellSlot))||props.tabIndex!==undefined&&![0,-1].includes(props.tabIndex))throw new LayoutInputError("layout.shell");
  const {policy,order,placements,breakpoint}=resolveShellLayout(raw);
  const overlays=order.filter((s):s is ShellSideSlot=>s!=="main"&&policy.sides[s]?.mode==="overlay");
  const v4=policy.schema==="kanbien.shell-layout/v4";
  const scale=v4?4:policy.schema==="kanbien.shell-layout/v3"?4:policy.schema==="kanbien.shell-layout/v2"?2:1;
  const overlayWidth=(slot:ShellSideSlot)=>{
    const span=placements[slot]!.span,others=overlays.filter(s=>s!==slot).reduce((sum,s)=>sum+placements[s]!.span,0);
    return `max(${span/24*100}%, min(12rem, ${100/Math.max(1,overlays.length)}%, ${(24-others)/24*100}%))`;
  };
  const enabled=["main",...shellBarSlots.filter(s=>policy.bars[s]),...order.filter(s=>s!=="main")];
  if(enabled.some(s=>{const slot=slots[s as ShellSlot];return !slot||typeof slot.label!=="string"||!slot.label.trim()||slot.label.length>120||slot.content===undefined||slot.content===null;}))throw new LayoutInputError("layout.shell");
  function bar(slot:ShellBarSlot){
    const sizing=policy.bars[slot];if(!sizing)return null;
    const Tag=slot==="title-bar"?"header":slot==="footer"?"footer":"nav";
    return <Tag key={slot} data-shell-slot={slot} className="ds-shell-bar ds-scrollbar--minor" aria-label={slots[slot]!.label}
      style={regionSizingVariables(sizing) as CSSProperties}>{slots[slot]!.content}</Tag>;
  }
  return <div {...props} data-ds-shell={shell} data-shell-layout-version={v4?4:scale===4?3:scale===2?2:1} className={["ds-shell",className].filter(Boolean).join(" ")}>
    <div className="ds-shell-top">{bar("title-bar")}{bar("sub-navigation")}</div>
    <div className="ds-shell-body ds-scrollbar--major" role="region" aria-label="Shell content" tabIndex={0} data-shell-breakpoint={breakpoint}>
      {order.map(slot=>{
        const side=slot==="main"?null:policy.sides[slot as ShellSideSlot]!,place=placements[slot]!;
        const ownsSide=contentOwnsSemantics&&slot!=="main";
        const Tag=slot==="main"?"section":ownsSide?"div":slot.startsWith("navigation-")||slot.startsWith("toolbar-")?"nav":"aside";
        const anchored=!v4&&side?.overlayPlacement&&side.overlayPlacement!=="shell-edge";
        const preceding=!anchored&&place.offset?overlays.find(s=>s!==slot&&policy.sides[s]!.side===side?.side):undefined;
        return <Tag key={slot} data-shell-slot={slot} data-shell-mode={side?.mode??"reflow"} data-shell-side={side?.side} data-shell-placement={side?.overlayPlacement}
          className={'ds-shell-region ds-scrollbar--'+(slot==='main'?'major':'minor')} aria-label={ownsSide?undefined:slots[slot]!.label} tabIndex={ownsSide?undefined:0}
          style={{"--ds-shell-layer":place.layer??(side?.mode==="overlay"?2:0),"--ds-shell-track-start":(place.start-1)*scale+1,"--ds-shell-track-span":place.span*scale,"--ds-shell-anchor-offset":anchored?place.offset/24*100+"%":"0%","--ds-shell-width":side?.mode==="overlay"?v4?place.span/24*100+"%":anchored?place.span/24*100+"%":overlayWidth(slot as ShellSideSlot):place.span/24*100+"%","--ds-shell-offset":v4?`calc(${(place.narrowOffset??0)/24*100}% + var(--ds-shell-anchor-scale, 0) * ${(place.offset-(place.narrowOffset??0))/24*100}%)`:anchored?"calc(var(--ds-shell-anchor-scale, 0) * var(--ds-shell-anchor-offset))":preceding?overlayWidth(preceding):"0%"} as CSSProperties}>
          {slots[slot]!.content}
        </Tag>;
      })}
    </div>
    <div className="ds-shell-bottom">{bar("bottom-navigation")}{bar("footer")}</div>
  </div>;
}
