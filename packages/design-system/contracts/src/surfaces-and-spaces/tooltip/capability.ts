import {freezeCapability,type CapabilityContract} from '../../capability';
import {colourRoles} from '../../foundations/colour-roles';
import {textVariants} from '../../design/01.tokens/typography-roles';
import {surfaceCornerSources} from '../../foundations/surface-appearance';
import {shadowPresets} from '../../foundations/geometry';
import {scrollbarVariants} from '../../foundations/scrollbars';
import {panelCapability} from '../panel/capability';
import {defaultTooltipSurfacePolicy,tooltipBorderValues,tooltipSizeBounds,type TooltipSurfacePolicy} from './policy';
export const tooltipSurfaceCapability=freezeCapability({
 schema:'kanbien.component-capability/v1',id:'surface.tooltip',version:1,family:'surfaces-and-spaces',status:'pilot',implementation:'packages/design-system/05.primitives/Surface/TooltipSurface.tsx',policyOwner:'packages/design-system/contracts/src/surfaces-and-spaces/tooltip/policy.ts',defaults:defaultTooltipSurfacePolicy,
 settings:{
  colour:{kind:'choice',values:colourRoles,required:true,variantOverride:true,description:'Bubble and arrow background.'},
  textColour:{kind:'choice',values:colourRoles,required:true,variantOverride:true,description:'Requested text colour, protected against the opaque surface.'},
  typography:{kind:'choice',values:textVariants,required:true,variantOverride:true,description:'Shared text role, default helper.'},
  paddingInline:panelCapability.settings.padding,paddingBlock:panelCapability.settings.padding,
  radius:{kind:'choice',values:surfaceCornerSources,required:true,variantOverride:true,description:'Shared radius or square corners.'},
  border:{kind:'choice',values:tooltipBorderValues,required:true,variantOverride:true,description:'No border or shared border on all edges and arrow.'},
  shadow:{kind:'choice',values:shadowPresets,required:true,variantOverride:true,description:'Existing lighting preset.'},
  maxWidth:{kind:'integer',unit:'rem',minimum:tooltipSizeBounds.maxWidth.minimum,maximum:tooltipSizeBounds.maxWidth.maximum,required:true,variantOverride:true,description:'Maximum width; constrained by viewport and allocation.'},
  maxHeight:{kind:'integer',unit:'rem',minimum:tooltipSizeBounds.maxHeight.minimum,maximum:tooltipSizeBounds.maxHeight.maximum,required:true,variantOverride:true,description:'Maximum height; excess content scrolls, arrow remains outside.'},
  arrowSize:{...panelCapability.settings.padding,description:'Arrow depth from shared spacing. Step 0 hides the arrow.'},
  viewportInset:{...panelCapability.settings.padding,description:'Shared spacing kept inside the viewport bounds.'},
  scrollbar:{kind:'choice',values:scrollbarVariants,required:true,variantOverride:true,description:'Native scrollbar profile; default Tooltip.'},
 },constraints:[],invariants:[{id:'surface-only',description:'Surface does not open itself, take focus or implement tooltip semantics. The consumer supplies content and optional scroll-region label.'},{id:'colour-and-overflow',description:'Text contrast resolves against the opaque bubble; the arrow remains outside content overflow.'}],applicationInputs:['children','id','className','arrowSide','scrollLabel','ref'],compatibilityInputs:[],
} as const satisfies CapabilityContract<TooltipSurfacePolicy>);
