import {shellPanelSlots,type ShellLayoutPolicy,type ShellPanelSlot} from "@kanbien/design-system";
/** Authoring repair only: removing/moving a neighbour cannot retain an orphaned overlap. */
export function normaliseShellEdit(raw:unknown):unknown {
 if(!raw||typeof raw!=="object"||Array.isArray(raw)||![Object.prototype,null].includes(Object.getPrototypeOf(raw)))return raw;
 const policy=raw as Record<string,unknown>;
 if(policy.schema!=="kanbien.shell-layout/v4"||!Array.isArray(policy.panelOrder)||policy.panelOrder.some(s=>!shellPanelSlots.includes(s))||!policy.sides||typeof policy.sides!=="object"||Array.isArray(policy.sides)||![Object.prototype,null].includes(Object.getPrototypeOf(policy.sides)))return raw;
 const order=policy.panelOrder as ShellPanelSlot[],sides={...policy.sides} as Record<string,unknown>;
 const sidePolicy=(slot:ShellPanelSlot)=>{const p=sides[slot];return p&&typeof p==="object"&&!Array.isArray(p)?p as Record<string,unknown>:undefined;};
 for(const side of["start","end"] as const){
  const edge=order.filter(s=>sidePolicy(s)?.side===side);if(side==="end")edge.reverse();
  edge.forEach((slot,index)=>{const p=sidePolicy(slot)!;if(["in-order","over-previous"].includes(p.overlayPlacement as string)&&(p.mode!=="overlay"||p.overlayPlacement==="over-previous"&&index===0)){const {overlayPlacement,...rest}=p;sides[slot]=rest;}});
 }
 return {...policy,sides};
}
export function relativePanelEdit(policy:ShellLayoutPolicy,slot:ShellPanelSlot,target:ShellPanelSlot,before:boolean):unknown {
 if(policy.schema!=="kanbien.shell-layout/v4"||slot===target||!policy.sides[slot]||!policy.sides[target]||!shellPanelSlots.includes(slot)||!shellPanelSlots.includes(target))return policy;
 const order=policy.panelOrder.filter(s=>s!==slot),index=order.indexOf(target);order.splice(index+(before?0:1),0,slot);
 return normaliseShellEdit({...policy,panelOrder:order,sides:{...policy.sides,[slot]:{...policy.sides[slot]!,side:policy.sides[target]!.side}}});
}
