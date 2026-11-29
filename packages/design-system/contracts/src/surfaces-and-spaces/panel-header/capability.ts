import {surfaceBorderEdges} from '../../foundations/surface-appearance';
import {freezeCapability,type CapabilityContract} from '../../capability';
import {colourRoles} from '../../foundations/colour-roles';
import {headingVariants} from '../../design/01.tokens/typography-roles';
import {panelCapability} from '../panel/capability';
import {defaultPanelHeaderPolicy,panelHeaderHeightValues,type PanelHeaderPolicy} from './policy';
export const panelHeaderCapability=freezeCapability({
 schema:'kanbien.component-capability/v1',id:'surface.panel-header',version:1,family:'surfaces-and-spaces',status:'pilot',
 implementation:'packages/design-system/06.patterns/PanelHeader/PanelHeader.tsx',policyOwner:'packages/design-system/contracts/src/surfaces-and-spaces/panel-header/policy.ts',defaults:defaultPanelHeaderPolicy,
 settings:{
  border:{kind:'choice',values:surfaceBorderEdges,required:false,variantOverride:true,description:'Header edges: none by default, or selected edges using shared border width, style and colour.'},
  colour:{kind:'choice',values:colourRoles,required:true,variantOverride:true,description:'Header background from the selected design system palette.'},
  textColour:{kind:'choice',values:colourRoles,required:true,variantOverride:true,description:'Requested title colour; nearest readable tone is resolved against the header background.'},
  height:{kind:'choice',values:panelHeaderHeightValues,required:true,variantOverride:true,description:'Content height or a shared spacing role/step minimum. Text growth and Close are never clipped.'},
  paddingInline:panelCapability.settings.padding,paddingBlock:panelCapability.settings.padding,gap:panelCapability.settings.gap,
  typography:{kind:'choice',values:headingVariants,required:true,variantOverride:true,description:'Shared heading typography role; semantic heading level remains two.'},
 },constraints:[],invariants:[{id:'accessible-name-and-close',description:'Hiding removes the whole header and its button without removing its accessible name. Modal consumers supply a footer Close action; nonmodal consumers retain external controls and Escape.'},{id:'shared-contrast',description:'Opaque header paint uses shared text/link/focus contrast resolution, retaining the requested palette roles.'}],
 applicationInputs:['title','id','headingRef','onClose'],compatibilityInputs:[],
} as const satisfies CapabilityContract<PanelHeaderPolicy>);
