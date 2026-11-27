import {PanelHeaderVisibility} from './PanelHeaderSettings';
import {modalWidths,shadowPresets,type ModalPolicy,type SpaceStep} from '@kanbien/design-system';
import {SpacingChoice} from './SpacingSettings';
import {SurfaceColourSettings} from './SurfaceColourSettings';
import {PaletteTonePicker} from './PaletteTonePicker';

export function ModalSettings({policy,change,roles}:{policy:ModalPolicy;change:(policy:ModalPolicy)=>void;roles:Readonly<Record<string,string>>}){
 const patch=(value:Partial<ModalPolicy>)=>change({...policy,...value});
 return <div className="modal-settings">
  <PanelHeaderVisibility label="Show modal header" value={policy.showHeader} change={showHeader=>patch({showHeader})}/>
  <details open><summary>Size and presentation</summary>
   <label>Modal width<select value={policy.width} onChange={e=>patch({width:e.target.value as ModalPolicy['width']})}>{modalWidths.map(width=><option key={width} value={width}>{width==='reading'?'Reading container maximum':'Wide container maximum'}</option>)}</select></label>
   <label>Modal height<select value={policy.height} onChange={e=>patch({height:e.target.value as ModalPolicy['height']})}><option value="content">Content-sized, capped at viewport</option><option value="viewport">Fill available viewport height</option></select></label>
   <label>Mobile modal presentation<select value={policy.mobile} onChange={e=>patch({mobile:e.target.value as ModalPolicy['mobile']})}><option value="inset">Inset dialog</option><option value="fullscreen">Full-screen dialog</option></select></label>
   <p>Widths use Layout Foundations. Full-screen fills the mobile viewport; inset presentation keeps a safe exterior gap.</p>
  </details>
  <details><summary>Spacing and dividers</summary>
   {(['padding','gap'] as const).map(key=><SpacingChoice key={key} label={key==='padding'?'Modal padding':'Modal content gap'} value={policy[key]} change={value=>patch({[key]:value})}/>)}
   <label>Modal exterior gap<output>Step {policy.gutter}</output><input aria-label="Modal exterior gap" type="range" min="1" max="9" step="1" value={policy.gutter} onChange={e=>patch({gutter:Number(e.target.value) as SpaceStep})}/></label>
   <label className="surfaces-check"><input type="checkbox" checked={policy.dividers} onChange={e=>patch({dividers:e.target.checked})}/>Show modal dividers</label>
   <p>Shared container dividers separate the body and footer. The header border is selected under Panel header. Large spacing steps are capped against the viewport to leave usable room on narrow screens.</p>
  </details>
  <details><summary>Surface and elevation</summary>
   <SurfaceColourSettings part="Modal surface" policy={policy} change={change} roles={roles}/>
   <label>Modal elevation<select value={policy.shadow} onChange={e=>patch({shadow:e.target.value as ModalPolicy['shadow']})}>{shadowPresets.map(shadow=><option key={shadow}>{shadow}</option>)}</select></label>
   <p>Border and corner radius inherit the shared foundation settings. Elevation uses the saved lighting recipe, not a separate shadow engine.</p>
  </details>
  <details><summary>Backdrop</summary>
   <label>Backdrop opacity<output>{policy.backdropOpacity}%</output><input aria-label="Backdrop opacity" type="range" min="0" max="80" step="1" value={policy.backdropOpacity} onChange={e=>patch({backdropOpacity:Number(e.target.value)})}/></label>
   <PaletteTonePicker roles={roles} selected={policy.backdropColour} steps={policy.backdropToneSteps??0} onChange={(colour,steps)=>{const {backdropColour,backdropToneSteps,...rest}=policy;void backdropColour;void backdropToneSteps;change({...rest,...(colour?{backdropColour:colour}:{}),...(steps?{backdropToneSteps:steps}:{})});}}/>
   <p>The translucent backdrop is decorative; no opaque contrast pass is claimed for it. Modal text, links and focus are protected against the opaque modal surface instead. Escape and Close remain available; clicking outside never discards the current task.</p>
  </details>
 </div>;
}
