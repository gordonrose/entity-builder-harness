import type {CapabilityContract,CapabilitySetting} from '../contract.js';
import {freezeCapability} from '../contract.js';
import {defaultSidePanelPolicy,defaultSurfacesPolicy,validateSurfaces,panelSides,panelModes,panelHeights,mobilePanelModes,mobilePanelHeights,mobilePanelWidthPercentRange,surfaceTones,type SidePanelPolicy} from '../../surfaces.js';
import {shellPanelWidths} from '../../shell-layout.js';
import {spacingRoles,spaceMultipliers} from '../../spacing.js';
import {colourRoles} from '../../01.tokens/colour-roles.js';
import {colourToneStepRange} from '../../colour/tones.js';

const spacingValues=Object.freeze([...spaceMultipliers.keys(),...spacingRoles]);
const mobileSettings={
 mode:{kind:'choice',values:mobilePanelModes,required:true,variantOverride:true,description:'At the shared narrow breakpoint: non-modal top-push, modal side sheet or modal fullscreen.'},
 height:{kind:'choice',values:mobilePanelHeights,required:true,variantOverride:true,description:'Content capped by the viewport for overlays, or viewport height; fullscreen requires viewport.'},
 widthPercent:{kind:'integer',...mobilePanelWidthPercentRange,unit:'percent of viewport width',required:false,variantOverride:true,description:'Only for mobile side-overlay; omission retains the normal width/readability policy.'},
} as const satisfies Record<keyof NonNullable<SidePanelPolicy['mobile']>,CapabilitySetting>;

/** Discovery of existing settings; it does not create another renderer or editor. */
export const panelCapability=freezeCapability({
 schema:'kanbien.component-capability/v1',id:'surface.side-panel',version:1,
 family:'surfaces-and-spaces',status:'pilot',
 implementation:'packages/design-system/06.patterns/SidePanel/SidePanel.tsx',
 policyOwner:'packages/design-system/surfaces.ts',defaults:defaultSidePanelPolicy,
 settings:{
  width:{kind:'choice',values:shellPanelWidths,required:true,variantOverride:true,description:'Named grid fraction, subject to the existing readability and viewport limits.'},
  side:{kind:'choice',values:panelSides,required:true,variantOverride:true,description:'Logical start/end follows the reading direction.'},
  mode:{kind:'choice',values:panelModes,required:true,variantOverride:true,description:'Docked reserves space; non-modal overlay covers content; modal overlay blocks background interaction.'},
  padding:{kind:'choice',values:spacingValues,required:true,variantOverride:true,description:'Interior spacing role or explicit governed scale step, not CSS or pixels.'},
  gap:{kind:'choice',values:spacingValues,required:true,variantOverride:true,description:'Content gap role or explicit governed scale step.'},
  tone:{kind:'choice',values:surfaceTones,required:true,variantOverride:true,description:'Paired surface colour role; follows the selected design theme.'},
  colour:{kind:'choice',values:colourRoles,required:false,variantOverride:true,description:'Optional palette-role override; omission inherits the chosen tone.'},
  toneSteps:{kind:'integer',...colourToneStepRange,unit:'governed lightness steps',required:false,variantOverride:true,description:'Source-relative tone offset; resolved paired ink retains existing contrast protection.'},
  height:{kind:'choice',values:panelHeights,required:false,variantOverride:true,description:'Content, parent allocation or viewport; omission keeps the existing mode default.'},
  mobile:{kind:'group',settings:mobileSettings,required:false,variantOverride:true,description:'Optional responsive presentation; omission keeps existing narrow-screen behaviour.'},
 },
 constraints:[
  {id:'fullscreen-height',description:'mobile.mode fullscreen-overlay requires mobile.height viewport.'},
  {id:'side-overlay-width',description:'mobile.widthPercent is admitted only for side-overlay and must be an integer within its described range.'},
 ],
 invariants:[
  {id:'modal-lifecycle',description:'Modal overlays use the existing native dialog lifecycle, background blocking, focus management and scroll ownership.'},
  {id:'mobile-semantics',description:'Mobile side/fullscreen overlays are modal; top-push is non-modal.'},
  {id:'attached-surface',description:'Panel geometry remains attached, with square corners and no floating-card elevation.'},
  {id:'accessible-name-and-dismissal',description:'A visible title, Close action, Escape handling and focus restoration remain implementation-owned.'},
  {id:'logical-layout',description:'Start/end and the shared breakpoint use the owning document; no variant-specific RTL/mobile engine.'},
 ],
 applicationInputs:['open','onOpenChange','title','children','id','className','triggerRef','initialFocusRef'],
 compatibilityInputs:[{key:'shadow',treatment:'Legacy surface admission validates then discards it; not an editable setting or variant override.'}],
} as const satisfies CapabilityContract<SidePanelPolicy>);

/** Complete-policy admission delegates to the existing surfaces.policy owner. */
export function validatePanelSettings(raw:unknown):SidePanelPolicy{
 return validateSurfaces({...defaultSurfacesPolicy,panel:raw}).panel!;
}
