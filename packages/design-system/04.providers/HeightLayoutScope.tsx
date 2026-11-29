import {createContext,useContext,useMemo,type ReactNode,type RefObject} from 'react';

const empty:readonly RefObject<HTMLElement|null>[]=Object.freeze([]);
/** Explicit allocated layout boxes, never content-grown container bottoms. */
export const HeightLayoutContext=createContext(empty);
export interface HeightLayoutScopeProps{readonly root:RefObject<HTMLElement|null>;readonly children:ReactNode}
/** Register an already allocated layout element without adding a DOM wrapper. */
export function HeightLayoutScope({root,children}:HeightLayoutScopeProps){
 const parent=useContext(HeightLayoutContext),value=useMemo(()=>Object.freeze([...parent,root]),[parent,root]);
 return <HeightLayoutContext.Provider value={value}>{children}</HeightLayoutContext.Provider>;
}
