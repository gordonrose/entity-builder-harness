import {surfaceStyleDifference,surfaceStyleFromAppearance} from '../foundations/surface-appearance';
import type {SurfacesPolicy} from '../design/surfaces';
import {defaultSurfaceMenuSpacing} from '../surfaces-and-spaces/menu/policy';
import {resolveMenuSurfaceStyle} from '../surfaces-and-spaces/menu/appearance';
import {defaultNavigationSurfaces,navigationAppearance} from '../surfaces-and-spaces/navigation-surface/policy';
import {defaultSecondaryNavPolicy} from './secondary-nav';
import {defaultNavigationPolicy,navigationPolicySchema,validateNavigationPolicy,type NavigationPolicy} from './policy';

/** Published rows stay immutable; old appearances become explicit read-time overrides.
 * The authoring capture persists this result only on an ordinary user Save. */
export function resolveNavigationPolicyForDesign(settings:{readonly navigation?:NavigationPolicy}|null|undefined,surfaces:SurfacesPolicy):NavigationPolicy{
 if(!settings)return defaultNavigationPolicy;
 const policy:NavigationPolicy=settings.navigation===undefined?{secondary:defaultSecondaryNavPolicy}:validateNavigationPolicy(settings.navigation);
 if('schema' in policy)return policy;
 const primary=surfaces.navigation?.primary??defaultNavigationSurfaces.primary;
 const menu=surfaces.menu??defaultSurfaceMenuSpacing,{appearance:unused,...legacyMenu}=menu;void unused;
 const oldSecondary={...resolveMenuSurfaceStyle(legacyMenu),colour:'surface.raised' as const};
 const menuStyle=resolveMenuSurfaceStyle(menu),initial=surfaceStyleFromAppearance(primary.initial);
 return validateNavigationPolicy({...policy,schema:navigationPolicySchema,
  top:policy.top??{surface:surfaceStyleDifference(menuStyle,initial),edgeSurface:surfaceStyleDifference(initial,surfaceStyleFromAppearance(navigationAppearance(primary,true)))},
  secondary:{...policy.secondary,surface:policy.secondary.surface??surfaceStyleDifference(menuStyle,oldSecondary)},
 });
}
