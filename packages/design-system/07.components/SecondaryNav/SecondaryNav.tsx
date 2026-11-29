import {secondaryNavRecipe,resolveSecondaryNavAllocation,resolveSecondaryNavControlSize,resolveNavigationPolicyForDesign,resolveNavigationSurfaceStyle,type SecondaryNavAllocation} from '@kanbien/design-system-contracts';
import {useDesignSettings} from '../../04.providers/settingsContext.js';
import {useSurfacesPolicy} from '../../04.providers/SurfacesScope.js';
import {Surface} from '../../05.primitives/Surface/Surface.js';
import {SpaceAllocation,type SpaceAllocationProps} from '../../06.patterns/layout/SpaceAllocation/SpaceAllocation.js';
import {ControlSizingScope} from '../../04.providers/ControlSizingScope.js';

/** Page controls can precede breadcrumb/search consumers without a routing engine. */
export interface SecondaryNavProps extends Omit<SpaceAllocationProps,'policy'>{readonly allocation:SecondaryNavAllocation}
export function SecondaryNav({allocation,...props}:SecondaryNavProps){
 const settings=useDesignSettings(),surfaces=useSurfacesPolicy(),navigation=resolveNavigationPolicyForDesign(settings?.settings,surfaces),policy=resolveSecondaryNavAllocation(allocation,navigation);
 const appearance=resolveNavigationSurfaceStyle(surfaces.menu,navigation,'secondary');
 return <ControlSizingScope size={resolveSecondaryNavControlSize(navigation.secondary)}><Surface as="section" variant={secondaryNavRecipe.variant} appearance={appearance} aria-label={props.label}>
  <SpaceAllocation {...props} policy={policy}/>
 </Surface></ControlSizingScope>;
}
