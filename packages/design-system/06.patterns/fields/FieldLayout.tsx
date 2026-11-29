import {createContext,useContext,useEffect,useRef,useState,useImperativeHandle,type HTMLAttributes,type RefObject} from 'react';
import {FieldBoxSizingContext} from './FieldSizing.js';
import {Grid} from '../../05.primitives/Grid/Grid.js';
import {GridItem} from '../../05.primitives/Grid/GridItem.js';
import type {GridItemProps} from '../../05.primitives/Grid/Grid.types.js';
import {useFieldAppearance} from '../../04.providers/fieldContext.js';
import {defaultFieldLayout,fieldLayoutDefaults} from '../../field-layout.js';
import {LayoutInputError} from '../../validation.js';
import type {FieldKind} from '../../fields.js';
export interface FieldGridProps extends Omit<HTMLAttributes<HTMLDivElement>,'style'|'align'>{outlines?:boolean}
const Allocation=createContext<{columns:number;narrow:boolean;minReadableSpan:number;root:RefObject<HTMLDivElement|null>|null}>({columns:1,narrow:true,minReadableSpan:24,root:null});
export function FieldGrid({outlines=fieldLayoutDefaults.outlines,className,children,...props}:FieldGridProps){
 const layout=useFieldAppearance('text').layout??defaultFieldLayout;
 const host=useRef<HTMLDivElement>(null),[allocation,setAllocation]=useState({columns:1,narrow:true,minReadableSpan:24});
 const ranged=layout.minSpan!==undefined||layout.maxSpan!==undefined||layout.maxColumns!==undefined;
 useEffect(()=>{
  const node=host.current?.querySelector<HTMLElement>('[data-ds-grid]'),view=node?.ownerDocument.defaultView;if(!node||!view)return;
  const update=()=>{const width=node.getBoundingClientRect().width,rem=parseFloat(view.getComputedStyle(node.ownerDocument.documentElement).fontSize),budget=12*rem,style=view.getComputedStyle(node);
   // Resolved tracks also handle container-relative/min() gaps whose computed
   // columnGap is not a plain px length. A span includes only its internal gaps.
   const tracks=style.gridTemplateColumns.split(/\s+/).map(v=>Number.parseFloat(v));
   const gap=tracks.length===24&&tracks.every(Number.isFinite)?Math.max(0,(width-tracks.reduce((sum,n)=>sum+n,0))/23):style.columnGap.endsWith('px')?Math.max(0,Number.parseFloat(style.columnGap)):0;
   const columns=Math.max(1,Math.min(layout.maxColumns??24,Math.floor(24/(layout.minSpan??1)),Math.floor((width+gap)/(budget+gap))));
   const minReadableSpan=Math.min(24,Math.ceil((budget+gap)/Math.max(1,width+gap)*24));
   setAllocation(previous=>previous.columns===columns&&previous.narrow===(width<budget)&&previous.minReadableSpan===minReadableSpan?previous:{columns,narrow:width<budget,minReadableSpan});};
  update();const observer=new view.ResizeObserver(update);observer.observe(node);view.addEventListener('resize',update);return()=>{observer.disconnect();view.removeEventListener('resize',update);};
 },[layout.minSpan,layout.maxColumns,layout.gap]);
 if(typeof outlines!=='boolean'||['style','columns','composition','span'].some(k=>Object.hasOwn(props,k)))throw new LayoutInputError('fields.props');
 return <Allocation.Provider value={{...allocation,root:host}}><div ref={host} className="ds-field-grid-host"><Grid role="group" {...props} gap={layout.gap} className={['ds-field-grid',className].filter(Boolean).join(' ')} data-field-columns={ranged?allocation.columns:undefined} data-field-boxed={layout.boxed??false} data-field-outlines={outlines}>{children}</Grid></div></Allocation.Provider>;
}
export type FieldBoxProps=Omit<GridItemProps,'span'>&{kind?:FieldKind;span?:typeof defaultFieldLayout.span;minSpan?:typeof defaultFieldLayout.span;maxSpan?:typeof defaultFieldLayout.span};
export function FieldBox({kind='text',span,minSpan,maxSpan,className,ref,...props}:FieldBoxProps){
 const box=useRef<HTMLDivElement>(null);useImperativeHandle(ref,()=>box.current!,[]);
 const appearance=useFieldAppearance(kind),layout=appearance.layout??defaultFieldLayout;
 const width=kind==='textarea'&&appearance.textarea?.width.unit==='grid'?appearance.textarea.width:undefined;
 const allocation=useContext(Allocation),minimum=minSpan??width?.min??layout.minSpan??1,maximum=maxSpan??width?.max??layout.maxSpan??Math.max(layout.span,minimum);
 for(const value of [minimum,maximum])if(!Number.isInteger(value)||value<1||value>24)throw new LayoutInputError('fields.props');
 if(minimum>maximum)throw new LayoutInputError('fields.props');
 const ranged=span===undefined&&!width&&(minSpan!==undefined||maxSpan!==undefined||layout.minSpan!==undefined||layout.maxSpan!==undefined||layout.maxColumns!==undefined);
 const resolved=span??(width?Math.min(maximum,Math.max(minimum,width.initial)):ranged?(allocation.narrow||maximum<allocation.minReadableSpan?24:Math.min(maximum,Math.max(minimum,Math.floor(24/allocation.columns)))):layout.span);
 return <FieldBoxSizingContext.Provider value={{box,allocation:allocation.root}}><GridItem {...props} ref={box} span={resolved as typeof defaultFieldLayout.span} data-field-range={ranged||undefined} data-field-min-span={minimum} data-field-max-span={maximum} className={['ds-field-box',className].filter(Boolean).join(' ')}/></FieldBoxSizingContext.Provider>;
}
