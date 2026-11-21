import type {HTMLAttributes,CSSProperties} from 'react';
import {useSurfacesPolicy,useSurfaceVariables,useSurfaceFocus} from '../../04.providers/SurfacesScope.js';

import {LayoutInputError} from '../../validation.js';
export interface ScrollAreaProps extends Omit<HTMLAttributes<HTMLDivElement>,'style'|'role'|'tabIndex'|'aria-label'>{readonly label:string;readonly variant?:'major'|'minor'}
/** Native scrolling. The parent/class supplies a bounded allocation. */
export function ScrollArea({label,variant='major',className,...props}:ScrollAreaProps){
 const policy=useSurfacesPolicy();
 const focus=useSurfaceFocus(),variables={...useSurfaceVariables(policy),...(focus?{'--ds-surface-focus':focus}:{})};
 if(typeof label!=='string'||!label.trim()||label.length>120||!['major','minor'].includes(variant)||['style','role','tabIndex','aria-label'].some(key=>Object.hasOwn(props,key)))throw new LayoutInputError('surfaces.policy');
 return <div {...props} role="region" aria-label={label} tabIndex={0} className={['ds-scroll-area','ds-scrollbar--'+variant,className].filter(Boolean).join(' ')} style={variables as CSSProperties}/>;
}
