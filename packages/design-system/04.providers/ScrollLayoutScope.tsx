import {createContext,useContext,useMemo,type ReactNode,type RefObject} from 'react';
import type {BarLayoutPolicy} from '@kanbien/design-system-contracts/foundations';
const empty:readonly RefObject<HTMLElement|null>[]=Object.freeze([]);
export const ScrollLayoutContext=createContext(empty);
export interface ScrollBarReport{readonly anchor:HTMLElement;readonly surface:HTMLElement;readonly attached:boolean;readonly edge:BarLayoutPolicy['edge'];readonly movement:BarLayoutPolicy['movement']}
export interface ScrollBoundaryController{
 owns(source:HTMLElement):boolean;
 origin(source:HTMLElement):number;
 offset(source:HTMLElement):number;
 report(key:symbol,value:ScrollBarReport|null):void;
}
export const ScrollBoundaryContext=createContext<ScrollBoundaryController|null>(null);
/** Layout declares its possible scrolling areas; components never discover arbitrary ancestors. */
export function ScrollLayoutScope({roots,boundary,children}:{readonly roots:readonly RefObject<HTMLElement|null>[];readonly boundary?:ScrollBoundaryController;readonly children:ReactNode}){
 const inherited=useContext(ScrollLayoutContext),value=useMemo(()=>roots.length?roots:inherited,[roots,inherited]);
 const parentBoundary=useContext(ScrollBoundaryContext),owner=boundary??(roots.length?null:parentBoundary);
 return <ScrollLayoutContext.Provider value={value}><ScrollBoundaryContext.Provider value={owner}>{children}</ScrollBoundaryContext.Provider></ScrollLayoutContext.Provider>;
}
