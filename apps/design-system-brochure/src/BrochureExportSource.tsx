import {useRef} from 'react';
import {DesignProvider,DesignSettingsScope,defaultActionPolicy,defaultShadowPolicy,useDesignSettings,type DesignRegistry,type DesignSettings} from '@kanbien/design-system';
import {captureDesignSettings,readDesignTokens} from '@kanbien/design-system/bundles';
import {useDesignBundleCapture} from '@kanbien/design-system/bundles/react';

/** Product/imported settings only. Page-local primary/theme choices are not saves. */
export function BrochureExportSource({registry,design,colours}:{registry:DesignRegistry;design:string;colours:DesignSettings['colours']}){
 const imported=useDesignSettings(),tokenScope=useRef<HTMLSpanElement>(null);
 useDesignBundleCapture({productId:registry.productId,designId:design},previous=>{
  if(!imported?.settings&&!tokenScope.current)throw new Error('Saved design token scope is unavailable.');
  const base=imported?.settings,option=registry.designs.find(d=>d.id===design)!;
  return captureDesignSettings({schema:'kanbien.design-settings/v1',source:base?.source??{productId:registry.productId,designId:design},
   tokens:base?.tokens??readDesignTokens(tokenScope.current!),colours:base?base.colours:colours,actions:base?.actions??defaultActionPolicy,
   shadows:base?.shadows??defaultShadowPolicy,page:base?.page??null,regions:base?.regions??option.regions??{},shells:base?.shells??option.shells??{},
   ...(base?.fields?{fields:base.fields}:{}),...(base?.surfaces?{surfaces:base.surfaces}:{}),...(base?.layoutPrimitives?{layoutPrimitives:base.layoutPrimitives}:{}),
   authoring:base?.authoring??{calibration:null,colours:null}},previous);
 });
 if(imported?.settings)return null;
 return <DesignSettingsScope settings={null}><DesignProvider registry={registry} design={design} hidden><span ref={tokenScope}/></DesignProvider></DesignSettingsScope>;
}
