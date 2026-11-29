import {freezeCapability,type CapabilityContract} from '../../capability';
import {headingVariants} from '../../design/01.tokens/typography-roles';
import {panelCapability} from '../panel/capability';
import {defaultMenuPolicy,type MenuPolicy} from './policy';
import {colourRoles} from '../../foundations/colour-roles';
import {colourToneStepRange,shadowPresets} from '../../foundations/geometry';
import {surfaceCornerSources,surfaceTransparencyRange} from '../../foundations/surface-appearance';

const headerSettings={
 visible:{kind:'choice',values:[true,false],required:true,variantOverride:true,description:'Show the header text; accessible menu/section names remain available when hidden.'},
 sticky:{kind:'choice',values:[true,false],required:true,variantOverride:true,description:'Keep a visible header available while its menu content scrolls.'},
 typography:{kind:'choice',values:headingVariants,required:true,variantOverride:true,description:'An approved visual typography role from the selected design system; semantic heading level stays component-owned.'},
} as const;
export const menuCapability=freezeCapability({
 schema:'kanbien.component-capability/v1',id:'surface.menu',version:1,family:'surfaces-and-spaces',status:'pilot',
 implementation:'packages/design-system/06.patterns/Menu/MenuSurface.tsx',
 policyOwner:'packages/design-system/contracts/src/surfaces-and-spaces/menu/policy.ts',defaults:defaultMenuPolicy,
 settings:{
  padding:panelCapability.settings.padding,gap:panelCapability.settings.gap,
  appearance:{kind:'group',required:false,variantOverride:true,description:'Inherited surface appearance consumed by shared Menu-derived painting and authoring controls. Padding and border retain their existing Menu owners.',settings:{
   colour:{kind:'choice',values:colourRoles,required:false,variantOverride:true,description:'An approved colour role; omission retains the shared Menu appearance default.'},
   toneSteps:{kind:'integer',minimum:colourToneStepRange.minimum,maximum:colourToneStepRange.maximum,unit:'tone steps',required:false,variantOverride:true,description:'An approved tonal adjustment to the selected colour role.'},
   transparency:{kind:'integer',minimum:surfaceTransparencyRange.minimum,maximum:surfaceTransparencyRange.maximum,unit:'percent',required:false,variantOverride:true,description:'Surface paint transparency; children remain opaque.'},
   radius:{kind:'choice',values:surfaceCornerSources,required:false,variantOverride:true,description:'Use shared surface radius or approved square corners.'},
   shadow:{kind:'choice',values:shadowPresets,required:false,variantOverride:true,description:'An approved shared shadow preset.'},
  }},
  border:{kind:'choice',values:[true,false],required:false,variantOverride:true,description:'Show a border using the shared surface border width, style and colour. Defaults to off, including when omitted.'},
  header:{kind:'group',required:false,variantOverride:true,description:'Optional menu title visibility, pinning and typography settings; omission uses shared defaults.',settings:headerSettings},
  sections:{kind:'group',required:false,variantOverride:true,description:'Optional section-heading and disclosure settings; hidden headings always leave all items expanded.',settings:{...headerSettings,collapsible:{kind:'choice',values:[true,false],required:true,variantOverride:true,description:'Allow native expand/collapse only while section headers are visible.'}}},
 },
 constraints:[],
 invariants:[
  {id:'accessible-names',description:'Hidden visible titles do not remove accessible menu/section names or an overlay Close action.'},
  {id:'expanded-without-headings',description:'Sections without visible headers are expanded, with no inaccessible disclosure control.'},
  {id:'shared-typography',description:'Header roles resolve font, size, weight and line height through the selected design system, never raw app CSS.'},
  {id:'native-disclosure',description:'Section disclosure uses native keyboard semantics; collapsed state is instance state, not a saved design setting.'},
 ],
 applicationInputs:['title','children','id','className','tone','colour','toneSteps','appearance'],compatibilityInputs:[],
} as const satisfies CapabilityContract<MenuPolicy>);
