import {useMemo} from 'react';
import {previewSaveScope,useSavedDesignRevision} from '../saved-design-events';
import {useDesignSettings} from '@kanbien/design-system';
import {usePreviewDesign} from '../colour/usePreviewDesign';
import {browserSession,loadSessionColours,sessionColourDefinition,validateSessionColours} from '../colour-session';
/** One palette precedence for the layout and surface authoring pages. */
export function usePreviewColours(){
 const {registry,design,template}=usePreviewDesign(),settings=useDesignSettings();
 const scope=previewSaveScope(settings),revision=useSavedDesignRevision();
 const saved=useMemo(()=>loadSessionColours(browserSession(),registry.productId,design,scope),[registry.productId,design,scope,revision]);
 return useMemo(()=>(saved.value?sessionColourDefinition(saved.value):null)??settings?.settings.colours??template?.colours
  ??sessionColourDefinition(validateSessionColours({schema:'kanbien.preview-colours/v1',productId:registry.productId,designId:design,primary:'#EB7E00',secondary:'#D4EAFF',accent:'#002E51',theme:'light',treatments:{light:{},dark:{},desert:{}}},registry.productId,design)),
 [settings,saved.value,registry.productId,design,template]);
}
