import {validateDesignSelection,validatePublishedDesign,resolvePublishedPanel,type DesignSelection} from '@kanbien/design-system-contracts';
import {ok,err} from '@kanbien/core/shared';
import type {PublishedDesignSource} from '../contract/published-source';
import {designLoadError} from '../contract/errors';
export async function loadPublishedDesign(selection:DesignSelection,source:PublishedDesignSource){
 let checked:DesignSelection;try{checked=validateDesignSelection(selection);}catch{return err(designLoadError('selection-invalid'));}
 let raw:unknown;try{raw=await source.read(checked);}catch{return err(designLoadError('source-failed'));}
 if(raw===null)return err(designLoadError('missing'));
 try{const design=validatePublishedDesign(raw),panel=resolvePublishedPanel(checked,design);return ok({design,panel});}catch{return err(designLoadError('incompatible'));}
}
