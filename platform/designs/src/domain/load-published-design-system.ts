import {designIdentifier,designVersion} from '@kanbien/design-system-contracts';
import {validatePublishedDesignSystem,type DesignSystemSelection} from '@kanbien/design-system-contracts/design-system';
import {ok,err} from '@kanbien/core/shared';
import {designLoadError} from '../contract/errors';
export async function loadPublishedDesignSystem(selection:DesignSystemSelection,read:(s:DesignSystemSelection)=>Promise<unknown|null>){
 if(!selection||Object.keys(selection).length!==2||!designIdentifier(selection.designSystemId)||!designVersion(selection.version))return err(designLoadError('selection-invalid'));
 let raw:unknown;try{raw=await read(selection);}catch{return err(designLoadError('source-failed'));}if(raw===null)return err(designLoadError('missing'));
 try{const doc=validatePublishedDesignSystem(raw);if(doc.designSystemId!==selection.designSystemId||doc.version!==selection.version||doc.settings.colours===null)throw Error();return ok(doc);}catch{return err(designLoadError('incompatible'));}
}
