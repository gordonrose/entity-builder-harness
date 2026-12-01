import type {HTMLAttributes,CSSProperties,Ref} from 'react';
import {useSurfacesPolicy,useSurfaceVariables,useSurfaceFocus} from '../../04.providers/SurfacesScope.js';

import {scrollbarVariants,defaultScrollbarVariant,type ScrollbarVariant} from '../../contracts.js';
import {LayoutInputError} from '../../contracts.js';
export interface ScrollAreaProps extends Omit<HTMLAttributes<HTMLDivElement>,'style'|'role'|'tabIndex'|'aria-label'>{readonly label:string;readonly variant?:ScrollbarVariant;readonly ref?:Ref<HTMLDivElement>}
/** Native scrolling. The parent/class supplies a bounded allocation. */
export function ScrollArea({label,variant=defaultScrollbarVariant,className,ref,...props}:ScrollAreaProps){
 const policy=useSurfacesPolicy();
 const focus=useSurfaceFocus(),variables={...useSurfaceVariables(policy),...(focus?{'--ds-surface-focus':focus}:{})};
 if(typeof label!=='string'||!label.trim()||label.length>120||!scrollbarVariants.includes(variant)||['style','role','tabIndex','aria-label'].some(key=>Object.hasOwn(props,key)))throw new LayoutInputError('surfaces.policy');
 return <div {...props} ref={ref} role="region" aria-label={label} tabIndex={0} className={['ds-scroll-area','ds-scrollbar--'+variant,className].filter(Boolean).join(' ')} style={variables as CSSProperties}/>;
}
