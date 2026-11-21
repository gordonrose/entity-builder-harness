import {useMemo,useRef} from 'react';
import {DesignSettingsScope,defaultActionPolicy,useDesignSettings} from '@kanbien/design-system';
import {DesignProvider} from '@kanbien/design-catalogue';
import {captureDesignSettings,readDesignTokens} from '@kanbien/design-system/bundles';
import {useDesignBundleCapture} from '@kanbien/design-system/bundles/react';
import {usePreviewDesign} from '../colour/usePreviewDesign';
import {browserSession,loadSessionColours,sessionColourDefinition} from '../colour-session';
import {loadSessionTypography,resolveTypographyFonts} from '../typography-session';
import {actionSessionKey,loadSessionActions} from '../action-session';
import {typographyExperimentStyles} from '../typography/font-choices';
import {previewSaveScope,useSavedDesignRevision} from '../saved-design-events';
import {usePreviewFields} from './usePreviewFields';
import {usePreviewSurfaces} from './usePreviewSurfaces';
import {usePreviewLayoutPrimitives} from './usePreviewLayoutPrimitives';
import {usePreviewShadows} from './usePreviewShadows';
import {usePreviewColours} from './usePreviewColours';

/** Catalogue-only adapter. It never reads a visible specimen or a page draft. */
export function PreviewExportSource(){
 const {registry,design}=usePreviewDesign(),settings=useDesignSettings(),scope=previewSaveScope(settings);
 const revision=useSavedDesignRevision();
 const typography=useMemo(()=>loadSessionTypography(browserSession(),registry.productId,design,scope).value,[registry.productId,design,scope,revision]);
 const fields=usePreviewFields(),surfaces=usePreviewSurfaces(),layout=usePreviewLayoutPrimitives();
 const shadows=usePreviewShadows(registry.productId,design),fallbackColours=usePreviewColours();
 const tokenScope=useRef<HTMLSpanElement>(null);
 useDesignBundleCapture({productId:registry.productId,designId:design},previous=>{
  const base=settings?.settings;
  if((typography||!base)&&!tokenScope.current)throw new Error('Saved design token scope is unavailable.');
  const defaults=typography||!base?readDesignTokens(tokenScope.current!):base.tokens;
  const savedColours=loadSessionColours(browserSession(),registry.productId,design,scope).value;
  const actions=loadSessionActions(browserSession(),actionSessionKey(registry.productId,design,settings?.origin==='preset'?settings.settings.id:'product')).value;
  const tokens={...defaults,...base?.tokens,...(typography?Object.fromEntries(Object.keys(defaults).filter(k=>k.startsWith('--ds-typography-')).map(k=>[k,defaults[k]!])):{}),
   ...(typography?Object.fromEntries(Object.entries(typographyExperimentStyles(resolveTypographyFonts(typography))).map(([k,v])=>[k,String(v)])): {})};
  const option=registry.designs.find(d=>d.id===design)!;
  const authoring=savedColours?{primary:savedColours.primary,secondary:savedColours.secondary,accent:savedColours.accent,...(savedColours.neutral?{neutral:savedColours.neutral}:{}),treatments:savedColours.treatments}:base?.authoring.colours??null;
  return captureDesignSettings({schema:'kanbien.design-settings/v1',source:base?.source??{productId:registry.productId,designId:design},tokens,
   colours:savedColours?sessionColourDefinition(savedColours):base?base.colours:fallbackColours,
   actions:actions??base?.actions??defaultActionPolicy,fields:fields.policy,surfaces:surfaces.policy,layoutPrimitives:layout.policy,
   shadows:shadows.policy,page:base?.page??null,regions:base?.regions??option.regions??{},shells:base?.shells??option.shells??{},
   authoring:{calibration:typography?.pairing??base?.authoring.calibration??null,colours:authoring}},previous);
 });
 // Explicitly owned compiled-default scope: no imported/draft/inspection styles.
 if(settings?.settings&&!typography)return null;
 return <DesignSettingsScope settings={null}>{typography?<DesignProvider design={design} calibration={typography.pairing} hidden><span ref={tokenScope}/></DesignProvider>:<DesignProvider design={design} hidden><span ref={tokenScope}/></DesignProvider>}</DesignSettingsScope>;
}
