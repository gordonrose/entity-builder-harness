import {lazy,Suspense,useRef,useState} from 'react';
import {defaultActionPolicy,defaultMotionPolicy,resolveNavigationPolicyForDesign} from '@kanbien/design-system';
import {captureDesignSettings,readDesignTokens} from '@kanbien/design-system/bundles/capture';
import {useDesignSystem,useDesignSystemCapture} from '../authoring/DesignSystemWorkspace';
import {usePreviewDesign} from '../colour/usePreviewDesign';
import {usePreviewFields} from './usePreviewFields';
import {usePreviewSurfaces} from './usePreviewSurfaces';
import {usePreviewLayoutPrimitives} from './usePreviewLayoutPrimitives';
import {usePreviewShadows} from './usePreviewShadows';
import {usePreviewColours} from './usePreviewColours';
const ExportFallback=lazy(()=>import('./PreviewExportFallback'));
/** Capture governed design values, never inspection controls or specimen DOM. */
export function PreviewExportSource(){
 const {registry,design}=usePreviewDesign(),system=useDesignSystem(),fields=usePreviewFields(),surfaces=usePreviewSurfaces(),layout=usePreviewLayoutPrimitives(),shadows=usePreviewShadows(registry.productId,design),colours=usePreviewColours(),scope=useRef<HTMLSpanElement>(null);
 const [fallbackReady,setFallbackReady]=useState(false);
 useDesignSystemCapture(design,previous=>{
  const base=system.baseline,option=registry.designs.find(d=>d.id===design)!,tooltip=system.settings?.tooltip??base?.tooltip;
  if(!base&&!scope.current)throw Error('Design defaults are unavailable');
  return captureDesignSettings({schema:'kanbien.design-settings/v1',source:base?.source??{productId:registry.productId,designId:design},tokens:base?.tokens??readDesignTokens(scope.current!),colours,actions:base?.actions??defaultActionPolicy,fields:fields.policy,surfaces:surfaces.policy,...(tooltip?{tooltip}:{}),motion:system.settings?.motion??base?.motion??defaultMotionPolicy,navigation:resolveNavigationPolicyForDesign(system.settings??base,surfaces.policy),layoutPrimitives:layout.policy,shadows:shadows.policy,page:base?.page??null,regions:base?.regions??option.regions??{},shells:base?.shells??option.shells??{},authoring:base?.authoring??{calibration:null,colours:null}},previous??base);
 },Boolean(system.baseline)||fallbackReady);
 return system.baseline?null:<Suspense fallback={null}><ExportFallback design={design} scope={scope} onReady={setFallbackReady}/></Suspense>;
}
