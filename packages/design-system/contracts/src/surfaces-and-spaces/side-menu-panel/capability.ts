import {freezeCapability,type CapabilityContract} from '../../capability';
import {panelCapability} from '../panel/capability';
import {defaultSideMenuPanelPolicy,sideMenuScrollModes,sideMenuScrollbars,type SideMenuPanelPolicy} from './policy';

export const sideMenuPanelCapability=freezeCapability({
 schema:'kanbien.component-capability/v1',id:'surface.side-menu-panel',version:1,
 family:'surfaces-and-spaces',status:'pilot',
 implementation:'packages/design-system/06.patterns/SideMenuPanel/SideMenuPanel.tsx',
 policyOwner:'packages/design-system/contracts/src/surfaces-and-spaces/side-menu-panel/policy.ts',
 defaults:defaultSideMenuPanelPolicy,
 settings:{
  showHeader:panelCapability.settings.showHeader,
  width:panelCapability.settings.width,
  widthLimits:{...panelCapability.settings.widthLimits,description:'This side menu’s own width limits, not the selected side panel’s values. Shared defaults mean no menu minimum and a 24rem page-content minimum.'},
  side:panelCapability.settings.side,
  mode:panelCapability.settings.mode,
  height:panelCapability.settings.height,
  heightLimits:{...panelCapability.settings.heightLimits,description:'This side menu’s selected shared height limits, independently of ordinary panel values. Default: content minimum and available-viewport maximum.'},
  mobile:panelCapability.settings.mobile,
  colour:{...panelCapability.settings.colour,description:'Optional palette-role colour for the whole side menu panel. Omission uses raised surface; the menu body uses this paint; the header inherits Panel header settings.'},
  toneSteps:panelCapability.settings.toneSteps,
  scrolling:{kind:'choice',values:sideMenuScrollModes,required:true,variantOverride:true,description:'Menu content scrolls independently, automatically or with a permanently reserved scroll track; native platform visibility still applies.'},
  scrollbar:{kind:'choice',values:sideMenuScrollbars,required:true,variantOverride:true,description:'Uses the selected design system\'s major or minor scrollbar recipe; defaults to minor.'},
 },
 constraints:panelCapability.constraints,
 invariants:[...panelCapability.invariants,
  {id:'menu-surface',description:'Navigation content uses the existing menu surface and its padding/gap. A saved container colour is applied through shared surface paint resolution, including ink/link/focus protection.'},
  {id:'independent-settings',description:'Side menu panel values do not change the selected side panel policy.'},
 ],
 applicationInputs:panelCapability.applicationInputs,
 compatibilityInputs:[],
} as const satisfies CapabilityContract<SideMenuPanelPolicy>);
