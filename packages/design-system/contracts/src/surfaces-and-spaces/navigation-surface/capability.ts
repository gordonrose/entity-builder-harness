import {freezeCapability,type CapabilityContract,type CapabilitySetting} from '../../capability';
import {colourRoles} from '../../foundations/colour-roles';
import {shadowPresets,colourToneStepRange} from '../../foundations/geometry';
import {spacingRoles,spaceMultipliers} from '../../foundations/spacing';
import {surfaceBorderEdges,surfaceCornerSources,surfaceWidthSources,surfaceWidthReferences,surfaceTransparencyRange} from '../../foundations/surface-appearance';
import {barEdges,barMovements,barReservations} from '../../foundations/bar-layout';
import {scrollTriggerKinds} from '../../foundations/scroll-response';
import {motionDurations,motionEasings} from '../../foundations/motion';
import {defaultNavigationSurfaces,type NavigationSurfacePolicy} from './policy';
const choice=(values:readonly (string|number|boolean)[],description:string):CapabilitySetting=>({kind:'choice',values,required:true,variantOverride:true,description});
const spaces=[...spacingRoles,...spaceMultipliers.map((_,step)=>step)];
const appearance={
 colour:choice(colourRoles,'Shared palette role.'),toneSteps:{kind:'integer',...colourToneStepRange,unit:'tone steps',required:true,variantOverride:true,description:'Shared surface colour adjustment.'},
 transparency:{kind:'integer',minimum:surfaceTransparencyRange.minimum,maximum:surfaceTransparencyRange.maximum,unit:'percent',required:true,variantOverride:true,description:'Background transparency only; contents never fade.'},
 outerInline:choice(spaces,'Shared exterior horizontal spacing.'),outerBlock:choice(spaces,'Shared exterior vertical spacing.'),
 widthReference:{...choice(surfaceWidthReferences,'Width and horizontal alignment reference; omission uses container. Edge overrides inherit initial selection.'),required:false},
 paddingInline:choice(spaces,'Shared internal horizontal spacing.'),paddingBlock:choice(spaces,'Shared internal vertical spacing; height follows content plus padding.'),
 maxWidth:choice(surfaceWidthSources,'Existing reading/wide width foundation or available width.'),radius:choice(surfaceCornerSources,'Existing shared surface radius or square.'),border:choice(surfaceBorderEdges,'Edges consuming shared surface border width/style/colour.'),shadow:choice(shadowPresets,'Existing shared lighting preset.'),
} as const satisfies Record<string,CapabilitySetting>;
export const navigationSurfaceCapability=freezeCapability({
 schema:'kanbien.component-capability/v1',id:'surface.navigation',version:2,family:'surfaces-and-spaces',status:'pilot',
 implementation:'packages/design-system/06.patterns/NavigationSurface/NavigationSurface.tsx',policyOwner:'packages/design-system/contracts/src/surfaces-and-spaces/navigation-surface/policy.ts',defaults:defaultNavigationSurfaces.primary,
 settings:{
  initial:{kind:'group',required:true,variantOverride:true,description:'Complete initial appearance.',settings:appearance},
  scrolled:{kind:'group',required:false,variantOverride:true,description:'Partial overrides; omitted fields inherit initial appearance. Called Edge when the viewport-edge trigger is selected.',settings:Object.fromEntries(Object.entries(appearance).map(([key,value])=>[key,{...value,required:false}]))},
  layout:{kind:'group',required:true,variantOverride:true,description:'Independent top/bottom placement and measured content-space reservation.',settings:{edge:choice(barEdges,'Viewport edge.'),movement:choice(barMovements,'Flow, sticky or pinned.'),reservation:choice(barReservations,'No space, initial size or current size.')}},
  scroll:{kind:'group',required:true,variantOverride:true,description:'Select after-scroll appearance using original geometry.',settings:{enabled:choice([true,false],'Enable after-scroll appearance.'),trigger:{kind:'group',required:true,variantOverride:true,description:'Distance has a shared spacing value; edge/passed triggers have no distance field.',settings:{kind:choice(scrollTriggerKinds,'Trigger kind.'),distance:{...choice(spaces,'Required only for a distance trigger.'),required:false}}}}},
  transition:{kind:'group',required:true,variantOverride:true,description:'Uses shared motion durations and honours reduced motion.',settings:{enabled:choice([true,false],'Animate changes.'),duration:choice(motionDurations,'Shared motion duration.'),easing:choice(motionEasings,'Shared easing.')}},
 },
 constraints:[{id:'reservation',description:'Flow requires current space; sticky requires initial or current space.'}],
 invariants:[{id:'surface-only',description:'App-owned contents, destinations and interaction do not enter the surface contract.'},{id:'original-trigger',description:'Changing the visible height or width does not move the original scroll trigger.'},{id:'background-transparency',description:'Transparency affects background paint only and does not assert contrast against an unknown backdrop.'},{id:'reduced-motion',description:'Reduced-motion preference suppresses transitions.'}],
 applicationInputs:['profile','label','children','id','className'],compatibilityInputs:[{key:'omitted navigation',treatment:'Explicit version-one defaults without rewriting old documents.'},{key:'omitted widthReference',treatment:'Container-relative width; admission preserves the omission and older triggers retain their meaning.'}],
} as const satisfies CapabilityContract<NavigationSurfacePolicy>);
