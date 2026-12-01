import type {CapabilityContract,CapabilitySetting} from '../../capability';
import {freezeCapability} from '../../capability';
import {shellPanelWidths,spacingRoles,spaceMultipliers,colourRoles,colourToneStepRange} from '../../foundations';
import {defaultSidePanelPolicy,panelSides,panelModes,panelHeights,mobilePanelModes,mobilePanelHeights,mobilePanelWidthPercentRange,surfaceTones,type SidePanelPolicy} from './policy';
import {panelWidthLimitBounds} from './width-limits';
import {heightLimitTokens} from '../../design/region-sizing';
const spacingValues=Object.freeze([...spaceMultipliers.keys(),...spacingRoles]);
const mobileSettings={
 mode:{kind:'choice',values:mobilePanelModes,required:true,variantOverride:true,description:'At the shared narrow breakpoint: non-modal top-push, modal side sheet or modal fullscreen.'},
 height:{kind:'choice',values:mobilePanelHeights,required:false,variantOverride:false,description:'Compatibility-only stored mobile height. New authoring uses shared heightLimits; fullscreen always uses viewport bounds.'},
 widthPercent:{kind:'integer',...mobilePanelWidthPercentRange,unit:'percent of viewport width',required:false,variantOverride:true,description:'Preferred width for mobile side-overlay, subject to the selected explicit minimum and viewport cap. Omission uses the named fraction.'},
} as const satisfies Record<keyof NonNullable<SidePanelPolicy['mobile']>,CapabilitySetting>;

/** Discovery of existing settings; it does not create another renderer or editor. */
export const panelCapability=freezeCapability({
 schema:'kanbien.component-capability/v1',id:'surface.side-panel',version:1,
 family:'surfaces-and-spaces',status:'pilot',
 implementation:'packages/design-system/06.patterns/SidePanel/SidePanel.tsx',
 policyOwner:'packages/design-system/contracts/src/surfaces-and-spaces/panel/policy.ts',defaults:defaultSidePanelPolicy,
 settings:{
  showHeader:{kind:'choice',values:[true,false],required:false,variantOverride:true,description:'Use the shared Panel header surface. Omission shows it; hiding removes its row and button, retaining accessible naming. Modal overlays provide footer dismissal.'},
  width:{kind:'choice',values:shellPanelWidths,required:true,variantOverride:true,description:'Named grid fraction of the parent for docked/non-modal modes, or viewport for modal. Only declared width limits may alter it.'},
  widthLimits:{kind:'group',required:false,variantOverride:true,description:'Independent component width limits. Omission inherits no panel minimum and a 24rem page-content minimum from the declared shared width contract.',settings:{
   minimum:{kind:'integer',...panelWidthLimitBounds.minimum,unit:'rem; zero disables the minimum',required:true,variantOverride:true,description:'Explicit panel width floor. Docked layouts may stack below it; overlays apply it within their owning allocation.'},
   mainMinimum:{kind:'integer',...panelWidthLimitBounds.mainMinimum,unit:'rem; zero disables the minimum',required:true,variantOverride:true,description:'Explicit minimum for the remaining main content when docked; determines stacking through the shared shell resolver.'},
  }},
  side:{kind:'choice',values:panelSides,required:true,variantOverride:true,description:'Logical start/end follows the reading direction.'},
  mode:{kind:'choice',values:panelModes,required:true,variantOverride:true,description:'Docked reserves space; non-modal overlay covers content; modal overlay blocks background interaction.'},
  padding:{kind:'choice',values:spacingValues,required:true,variantOverride:true,description:'Interior spacing role or explicit governed scale step, not CSS or pixels.'},
  gap:{kind:'choice',values:spacingValues,required:true,variantOverride:true,description:'Content gap role or explicit governed scale step.'},
  tone:{kind:'choice',values:surfaceTones,required:true,variantOverride:true,description:'Paired surface colour role; follows the selected design theme.'},
  colour:{kind:'choice',values:colourRoles,required:false,variantOverride:true,description:'Optional palette-role override; omission inherits the chosen tone.'},
  toneSteps:{kind:'integer',...colourToneStepRange,unit:'governed lightness steps',required:false,variantOverride:true,description:'Source-relative tone offset; resolved paired ink retains existing contrast protection.'},
  height:{kind:'choice',values:panelHeights,required:false,variantOverride:false,description:'Compatibility-only stored height; new heightLimits replace this field when authored.'},
  heightLimits:{kind:'group',required:false,variantOverride:true,description:'Shared height foundation. Defaults to content minimum and available-viewport maximum. Each surface selects independently; maximum wins if bounds conflict.',settings:{
   minimum:{kind:'choice',values:heightLimitTokens,required:true,variantOverride:true,description:'Content, full viewport, available viewport, layout above reserved bars, or padded container space.'},
   maximum:{kind:'choice',values:heightLimitTokens,required:true,variantOverride:true,description:'Upper height bound using the same shared choices; available-layout respects reserved bars, available-container also respects surrounding padding. Overflow scrolls inside it.'},
  }},
  mobile:{kind:'group',settings:mobileSettings,required:false,variantOverride:true,description:'Optional responsive presentation; omission keeps existing narrow-screen behaviour.'},
 },
 constraints:[
  {id:'fullscreen-height',description:'Fullscreen overlays always resolve viewport minimum and maximum; a supplied legacy mobile.height must be viewport.'},
  {id:'side-overlay-width',description:'mobile.widthPercent is admitted only for side-overlay and must be an integer within its described range.'},
 ],
 invariants:[
  {id:'modal-lifecycle',description:'Modal overlays use the existing native dialog lifecycle, background blocking, focus management and scroll ownership.'},
  {id:'mobile-semantics',description:'Mobile side/fullscreen overlays are modal; top-push is non-modal.'},
  {id:'attached-surface',description:'Panel geometry remains attached, with square corners and no floating-card elevation.'},
  {id:'accessible-name-and-dismissal',description:'Accessible naming, Escape and focus restoration remain implementation-owned. Modal overlays retain a reachable Close action, in the footer when the header is hidden.'},
  {id:'logical-layout',description:'Start/end and the shared breakpoint use the owning document; no variant-specific RTL/mobile engine.'},
 ],
 applicationInputs:['open','onOpenChange','title','children','id','className','triggerRef','initialFocusRef'],
 compatibilityInputs:[{key:'shadow',treatment:'Legacy surface admission validates then discards it; not an editable setting or variant override.'},{key:'height / mobile.height',treatment:'Concrete old stored modes remain readable. New heightLimits take precedence and normalisation omits the replaced legacy fields; published rows are never rewritten.'}],
} as const satisfies CapabilityContract<SidePanelPolicy>);

