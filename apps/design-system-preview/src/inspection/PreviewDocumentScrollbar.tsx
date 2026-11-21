import {useLayoutEffect,useRef} from 'react';
import {defaultSurfacesPolicy,surfacesVariables} from '@kanbien/design-system';
import {usePreviewSurfaces} from './usePreviewSurfaces';

const majorVariables=Object.keys(surfacesVariables(defaultSurfacesPolicy)).filter(key=>key.startsWith('--ds-scrollbar-major-'));

/** The viewport scrollbar belongs to html, outside the route's DOM scopes.
 * Copy only resolved major variables; keep native scrolling and restore ownership.
 * Render inside the active colour/surface scope, once per owning document.
 */
export function PreviewDocumentScrollbar(){
 // Re-sample inherited DOM variables when the selected saved scope changes too.
 usePreviewSurfaces();
 const source=useRef<HTMLSpanElement>(null);
 useLayoutEffect(()=>{
  const node=source.current;if(!node)return;
  const root=node.ownerDocument.documentElement,view=node.ownerDocument.defaultView;
  if(!view)return;
  const computed=view.getComputedStyle(node),hadClass=root.classList.contains('ds-scrollbar--major');
  const previous=majorVariables.map(key=>[key,root.style.getPropertyValue(key),root.style.getPropertyPriority(key)] as const);
  for(const key of majorVariables){const value=computed.getPropertyValue(key).trim();if(value)root.style.setProperty(key,value);else root.style.removeProperty(key);}
  root.classList.add('ds-scrollbar--major');
  return()=>{
   for(const [key,value,priority] of previous){if(value)root.style.setProperty(key,value,priority);else root.style.removeProperty(key);}
   if(!hadClass)root.classList.remove('ds-scrollbar--major');
  };
 });
 return <span ref={source} hidden aria-hidden="true" data-preview-document-scrollbar=""/>;
}
