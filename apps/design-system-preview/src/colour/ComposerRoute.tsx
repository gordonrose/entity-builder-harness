import {useMemo} from 'react';
import {useDesignSettings} from '@kanbien/design-system';
import {browserSession,loadSessionColours,validateSessionColours} from '../colour-session';
import {usePreviewDesign} from './usePreviewDesign';
import {ColourComposerPage} from './ColourComposerPage';
import {previewSaveScope} from '../saved-design-events';

export function ComposerRoute(){
 const {registry,design,selectDesign,notice,template}=usePreviewDesign();
 const imported=useDesignSettings();
 const scope=previewSaveScope(imported);
 const productTemplate=!!template&&imported?.origin==='product';
 const state=useMemo(()=>{
  const saved=loadSessionColours(browserSession(),registry.productId,design,scope);
  const source=productTemplate?template.authoring.colours:null;
  const initial=saved.value??validateSessionColours({schema:'kanbien.preview-colours/v1',productId:registry.productId,designId:design,...(source??{primary:'#EB7E00',secondary:'#D4EAFF',accent:'#002E51',treatments:{light:{},dark:{},desert:{}}}),theme:productTemplate?template.colours?.selection.theme??'light':'light'},registry.productId,design);
  return {initial,saved:saved.value,notice:saved.notice};
 },[registry,design,productTemplate,template,scope]);
 return <ColourComposerPage key={design} initial={state.initial} saved={state.saved} preferSaved={!!state.saved} productName="Design catalogue" initialNotice={state.notice||notice} designControls={<>
  <label>Design system<select value={design} onChange={event=>selectDesign(event.target.value)}>{registry.designs.map(d=><option key={d.id} value={d.id}>{d.label}</option>)}</select></label>
  <a href="/showcase">View with typography and layout</a>
 </>}/>;
}
