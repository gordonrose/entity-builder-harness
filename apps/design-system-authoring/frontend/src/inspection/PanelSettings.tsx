import {PanelHeaderVisibility} from './PanelHeaderSettings';
import {FieldsScope,FieldGrid,FieldBox,SimpleSelect,Text,shellPanelWidths,mobilePanelModes,type SidePanelPolicy} from '@kanbien/design-system';
import {validatePanelPolicy,panelHeightEditorLimits} from '@kanbien/design-system-contracts/panel';
import {SpacingChoice} from './SpacingSettings';
import {SurfaceColourSettings} from './SurfaceColourSettings';
import {PanelWidthSettings} from './PanelWidthSettings';
import {HeightLimitsSettings} from './HeightLimitsSettings';
export function PanelSettings({policy,change,roles}:{policy:SidePanelPolicy;change:(policy:SidePanelPolicy)=>void;roles:Readonly<Record<string,string>>}){
 const patch=(value:Partial<SidePanelPolicy>)=>change(validatePanelPolicy({...policy,...value}));
 return <div className="panel-settings">
  <PanelHeaderVisibility label="Show panel header" value={policy.showHeader} change={showHeader=>patch({showHeader})}/>
  <FieldsScope><FieldGrid><FieldBox kind="select"><SimpleSelect label="Panel width" value={policy.width} options={shellPanelWidths.map(width=>({value:width,label:width}))} onValueChange={value=>{const width=shellPanelWidths.find(width=>width===value);if(width)patch({width});}}/></FieldBox></FieldGrid></FieldsScope>
  <PanelWidthSettings value={policy.widthLimits} change={widthLimits=>patch({widthLimits})}/>
  <label>Panel side<select aria-label="Panel side" value={policy.side} onChange={e=>patch({side:e.target.value as SidePanelPolicy['side']})}><option value="start">Start (left in LTR)</option><option value="end">End (right in LTR)</option></select></label>
  <label>Panel mode<select value={policy.mode} onChange={e=>patch({mode:e.target.value as SidePanelPolicy['mode']})}><option value="docked">Docked / squeeze</option><option value="overlay-nonmodal">Overlay / non-modal</option><option value="overlay">Modal overlay</option></select></label>
  <HeightLimitsSettings value={panelHeightEditorLimits(policy)} change={heightLimits=>patch({heightLimits})}/>
  {!policy.heightLimits&&(policy.height||policy.mobile?.height)&&<Text variant="helper">Existing saved height rules remain active until you change these limits. New selections replace those legacy fields on Save.</Text>}
  <details><summary>Mobile behaviour</summary>
   <label>Mobile presentation<select value={policy.mobile?.mode??'default'} onChange={e=>{const {mobile,...rest}=policy;void mobile;const mode=e.target.value,heightLimits=panelHeightEditorLimits(policy);if(mode==='default')change(validatePanelPolicy({...rest,heightLimits}));else change(validatePanelPolicy({...rest,heightLimits,mobile:{mode:mode as NonNullable<SidePanelPolicy['mobile']>['mode']}}));}}><option value="default">Existing responsive layout</option>{mobilePanelModes.map(mode=><option key={mode} value={mode}>{mode==='top-push'?'Top panel / push content down':mode==='side-overlay'?'Modal side overlay':'Modal full-screen overlay'}</option>)}</select></label>
   {policy.mobile?.mode==='side-overlay'&&<>
    <label><input type="checkbox" checked={policy.mobile.widthPercent!==undefined} onChange={e=>{const {widthPercent,...mobile}=policy.mobile!;void widthPercent;patch({mobile:e.target.checked?{...mobile,widthPercent:80}:mobile});}}/>Override mobile side width</label>
    {policy.mobile.widthPercent!==undefined&&<label>Mobile width (% of viewport)<output>{policy.mobile.widthPercent}%</output><input aria-label="Mobile width (% of viewport)" type="range" min="50" max="100" step="1" value={policy.mobile.widthPercent} onChange={e=>patch({mobile:{...policy.mobile!,widthPercent:Number(e.target.value)}})}/></label>}
    <p>Choose 50–100% of the preview viewport. Without an override, the normal panel fraction applies. The declared minimum width and viewport cap still apply. Height is independent; at 100% this is still a side sheet.</p>
   </>}
   <p>Uses the shared narrow-screen breakpoint. Top-push stays interactive and precedes page content. Both overlays are modal; full-screen always fills the viewport. These choices save with the design.</p>
  </details>
  {(['padding','gap'] as const).map(key=><SpacingChoice key={key} label={key==='padding'?'Panel padding':'Panel content gap'} value={policy[key]} change={value=>patch({[key]:value})}/>)}
  <SurfaceColourSettings part="Panel surface" policy={policy} change={change} roles={roles}/>
  <p>Attached container: square corners, no outer gap or shadow. Squeeze reserves space in this workspace. Non-modal overlay covers its edge without blocking the page. Modal overlay holds focus and blocks the rest of its document. Widths use the selected fraction and explicit limits; mobile side-overlay can select a viewport percentage. Escape inside the panel or the close button dismisses; the backdrop does not discard edits.</p>
 </div>;
}
