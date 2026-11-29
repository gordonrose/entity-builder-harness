import {useRef,type CSSProperties} from 'react';
import {useSurfacesPolicy,useSurfaceVariables,useResizeContrast} from '../../04.providers/SurfacesScope.js';

import {LayoutInputError} from '../../validation.js';

export interface ResizeBarProps {
 readonly value:number;readonly min?:number;readonly max?:number;readonly step?:number;
 readonly orientation?:'vertical'|'horizontal';readonly edge?:'start'|'end';
 readonly label:string;readonly controls:string;readonly onValueChange:(value:number)=>void;
 readonly className?:string;
}
/** Percentage of the immediate parent allocation; the caller applies the size. */
export function ResizeBar({value,min=15,max=85,step=1,orientation='vertical',edge='end',label,controls,onValueChange,className,...rest}:ResizeBarProps){
 const policy=useSurfacesPolicy(),drag=useRef<{id:number;start:number;value:number;extent:number;sign:number}|null>(null);
 const contrast=useResizeContrast(policy),variables={...useSurfaceVariables(policy),...(contrast?{'--ds-resize-colour':contrast.line.effective.hex,'--ds-resize-hover-colour':contrast.hover.effective.hex,'--ds-surface-focus':contrast.focus.effective.hex}:{})};
 if(Object.keys(rest).length||![value,min,max,step].every(Number.isFinite)||min<0||max>100||min>=max||value<min||value>max||step<=0||step>100||!['vertical','horizontal'].includes(orientation)||!['start','end'].includes(edge)||typeof label!=='string'||!label.trim()||label.length>120||typeof controls!=='string'||!controls.trim()||controls.length>120||typeof onValueChange!=='function')throw new LayoutInputError('surfaces.policy');
 const change=(next:number)=>onValueChange(Math.max(min,Math.min(max,Math.round(next*100)/100)));
 return <div className={['ds-resize-bar',className].filter(Boolean).join(' ')} style={variables as CSSProperties} data-contrast-background={contrast?'solid':'unresolved-needs-review'}
  role="separator" tabIndex={0} aria-label={label} aria-controls={controls} aria-orientation={orientation}
  aria-valuemin={min} aria-valuemax={max} aria-valuenow={value} aria-valuetext={value+'%'} data-resize-edge={edge} data-resize-appearance={policy.resizeBar?.appearance??'line'}
  onPointerDown={event=>{if(event.button!==0||drag.current)return;const node=event.currentTarget,parent=node.parentElement;if(!parent)return;const box=parent.getBoundingClientRect(),rtl=node.ownerDocument.defaultView!.getComputedStyle(node).direction==='rtl',extent=orientation==='vertical'?box.width:box.height;if(!extent)return;event.preventDefault();node.focus();drag.current={id:event.pointerId,start:orientation==='vertical'?event.clientX:event.clientY,value,extent,sign:(edge==='end'?1:-1)*(orientation==='vertical'&&rtl?-1:1)};node.setPointerCapture(event.pointerId);}}
  onPointerMove={event=>{const d=drag.current;if(!d||d.id!==event.pointerId)return;const position=orientation==='vertical'?event.clientX:event.clientY;change(d.value+(position-d.start)/d.extent*100*d.sign);}}
  onPointerUp={event=>{if(drag.current?.id===event.pointerId){drag.current=null;if(event.currentTarget.hasPointerCapture(event.pointerId))event.currentTarget.releasePointerCapture(event.pointerId);}}}
  onPointerCancel={event=>{const d=drag.current;if(d?.id===event.pointerId){drag.current=null;change(d.value);}}}
  onLostPointerCapture={()=>{drag.current=null;}}
  onKeyDown={event=>{if(event.key==='Escape'&&drag.current){const d=drag.current;drag.current=null;change(d.value);if(event.currentTarget.hasPointerCapture(d.id))event.currentTarget.releasePointerCapture(d.id);event.preventDefault();event.stopPropagation();return;}let next:number|undefined;const rtl=event.currentTarget.ownerDocument.defaultView!.getComputedStyle(event.currentTarget).direction==='rtl',sign=(edge==='end'?1:-1)*(orientation==='vertical'&&rtl?-1:1),delta=step*(event.shiftKey?10:1);if(event.key==='Home')next=min;else if(event.key==='End')next=max;else if(orientation==='vertical'&&['ArrowLeft','ArrowRight'].includes(event.key))next=value+(event.key==='ArrowRight'?delta:-delta)*sign;else if(orientation==='horizontal'&&['ArrowUp','ArrowDown'].includes(event.key))next=value+(event.key==='ArrowDown'?delta:-delta)*sign;if(next!==undefined){event.preventDefault();event.stopPropagation();change(next);}}}
 ><span aria-hidden="true"/></div>;
}
