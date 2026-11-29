import {useLayoutEffect,type RefObject} from 'react';
import {DesignSettingsScope} from '@kanbien/design-system';
import {DesignProvider} from '@kanbien/design-catalogue/rendering';
import type {DesignId} from '@kanbien/design-catalogue/selection';

/** Legacy designs without saved settings need the catalogue's generated defaults. */
export default function PreviewExportFallback({design,scope,onReady}:{design:DesignId;scope:RefObject<HTMLSpanElement|null>;onReady:(ready:boolean)=>void}){
 useLayoutEffect(()=>{onReady(true);return()=>onReady(false);},[design,onReady]);
 return <DesignSettingsScope settings={null}><DesignProvider design={design} hidden><span ref={scope}/></DesignProvider></DesignSettingsScope>;
}
