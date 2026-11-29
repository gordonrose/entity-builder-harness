import {useLayoutEffect,useRef} from 'react';
import {defaultSurfacesPolicy,surfacesVariables,useDesignSettings} from '@kanbien/design-system';
import {useThemedPreviewColours} from '../authoring/PreviewTheme';
import {usePreviewDesign} from '../colour/usePreviewDesign';
import {ownDocumentScrollbar} from './document-scrollbar';
import {usePreviewShadows} from './usePreviewShadows';
import {usePreviewSurfaces} from './usePreviewSurfaces';

const majorVariables=Object.keys(surfacesVariables(defaultSurfacesPolicy)).filter(key=>key.startsWith('--ds-scrollbar-major-'));

/** The viewport scrollbar belongs to html, outside the route's DOM scopes.
 * Copy only resolved major variables; keep native scrolling and restore ownership.
 * Render inside the active colour/surface scope, once per owning document.
 */
export function PreviewDocumentScrollbar(){
 const {policy}=usePreviewSurfaces(),colours=useThemedPreviewColours();
 const {registry,design}=usePreviewDesign(),{policy:shadowPolicy}=usePreviewShadows(registry.productId,design);
 const tokens=useDesignSettings()?.settings.tokens;
 const source=useRef<HTMLSpanElement>(null);
 const owner=useRef<ReturnType<typeof ownDocumentScrollbar>|null>(null);
 useLayoutEffect(()=>{
  const node=source.current;if(!node)return;
  if(!node.ownerDocument.defaultView)return;
  const current=ownDocumentScrollbar(node.ownerDocument.documentElement,majorVariables);owner.current=current;
  return()=>{current.restore();owner.current=null;};
 },[]);
 useLayoutEffect(()=>{
  const node=source.current,view=node?.ownerDocument.defaultView;
  if(!node||!view)return;
  owner.current?.update(view.getComputedStyle(node));
 },[policy,colours,shadowPolicy,tokens,design]);
 return <span ref={source} hidden aria-hidden="true" data-preview-document-scrollbar=""/>;
}
