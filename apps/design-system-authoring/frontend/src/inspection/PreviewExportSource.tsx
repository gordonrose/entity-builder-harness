import {useRef} from 'react';
import {DesignSettingsScope,defaultActionPolicy,defaultMotionPolicy,resolveNavigationPolicyForDesign} from '@kanbien/design-system';
import {DesignProvider} from '@kanbien/design-catalogue';
import {captureDesignSettings,readDesignTokens} from '@kanbien/design-system/bundles';
import {useDesignSystem,useDesignSystemCapture} from '../authoring/DesignSystemWorkspace';
import {usePreviewDesign} from '../colour/usePreviewDesign';
import {usePreviewFields} from './usePreviewFields';
import {usePreviewSurfaces} from './usePreviewSurfaces';
import {usePreviewLayoutPrimitives} from './usePreviewLayoutPrimitives';
import {usePreviewShadows} from './usePreviewShadows';
import {usePreviewColours} from './usePreviewColours';
/** Capture governed design values, never inspection controls or specimen DOM. */
export function PreviewExportSource(){
 const {registry,design}=usePreviewDesign(),system=useDesignSystem(),fields=usePreviewFields(),surfaces=usePreviewSurfaces(),layout=usePreviewLayoutPrimitives(),shadows=usePreviewShadows(registry.productId,design),colours=usePreviewColours(),scope=useRef<HTMLSpanElement>(null);
 useDesignSystemCapture(design,previous=>{
  const base=system.baseline,option=registry.designs.find(d=>d.id===design)!;
  if(!base&&!scope.current)throw Error('Design defaults are unavailable');
  return captureDesignSettings({schema:'kanbien.design-settings/v1',source:base?.source??{productId:registry.productId,designId:design},tokens:base?.tokens??readDesignTokens(scope.current!),colours,actions:base?.actions??defaultActionPolicy,fields:fields.policy,surfaces:surfaces.policy,...((system.settings?.tooltip??base?.tooltip)?{tooltip:system.settings?.tooltip??base?.tooltip}:{}),motion:system.settings?.motion??base?.motion??defaultMotionPolicy,navigation:resolveNavigationPolicyForDesign(system.settings??base,surfaces.policy),layoutPrimitives:layout.policy,shadows:shadows.policy,page:base?.page??null,regions:base?.regions??option.regions??{},shells:base?.shells??option.shells??{},authoring:base?.authoring??{calibration:null,colours:null}},previous??base);
 });
 return system.baseline?null:<DesignSettingsScope settings={null}><DesignProvider design={design} hidden><span ref={scope}/></DesignProvider></DesignSettingsScope>;
}
