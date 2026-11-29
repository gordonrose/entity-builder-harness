import {useEffect,useRef,type HTMLAttributes} from 'react';
import {useHeightLimits} from '../../06.patterns/layout/useHeightLimits.js';
import {validateHeightLimits,type HeightLimits,type HeightMeasurements} from '../../region-sizing.js';
import {LayoutInputError} from '../../validation.js';
import {defaultScrollbars} from '../../surfaces.js';

export interface HeightRegionProps extends Omit<HTMLAttributes<HTMLDivElement>,'style'>{readonly limits:HeightLimits;readonly scrollbar:keyof typeof defaultScrollbars;readonly 'aria-label':string;readonly onMeasure?:(value:HeightMeasurements)=>void}
/** The same foundational limit resolver and measurement used by panels. */
export function HeightRegion({limits,scrollbar,children,className,onMeasure,...props}:HeightRegionProps){
 const root=useRef<HTMLDivElement>(null),content=useRef<HTMLDivElement>(null),checked=validateHeightLimits(limits),height=useHeightLimits(root,content,checked);
 if(Object.hasOwn(props,'style')||!props['aria-label']?.trim()||!Object.hasOwn(defaultScrollbars,scrollbar))throw new LayoutInputError('layout.region');
 useEffect(()=>{if(height.measurement)onMeasure?.(height.measurement);},[height.measurement,onMeasure]);
 return <div {...props} ref={root} className={['ds-height-region','ds-scrollbar--'+scrollbar,className].filter(Boolean).join(' ')} role={props.role??'region'} tabIndex={props.tabIndex??0}
  data-height-minimum={checked.minimum} data-height-maximum={checked.maximum} style={height.variables}>
  <div ref={content} className="ds-height-region-content">{children}</div>
 </div>;
}
