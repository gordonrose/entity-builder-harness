import {presentationChoice} from '../foundations/presentation-input';
import {resolveSurfaceStyle,type SurfaceStyle} from '../foundations/surface-appearance';
import {resolveMenuSurfaceStyle} from '../surfaces-and-spaces/menu/appearance';
import {defaultSurfaceMenuSpacing,type MenuPolicy} from '../surfaces-and-spaces/menu/policy';
import {defaultNavigationPolicy,validateNavigationPolicy,type NavigationPolicy} from './policy';
import type {NavigationSurfacePolicy} from '../surfaces-and-spaces/navigation-surface/policy';

export const navigationComponents=Object.freeze(['top','secondary'] as const);
export const navigationSurfaceStates=Object.freeze(['initial','edge'] as const);
export function resolveNavigationSurfaceStyle(menu:MenuPolicy|undefined,navigation:NavigationPolicy|undefined,component:typeof navigationComponents[number],state:typeof navigationSurfaceStates[number]='initial'):SurfaceStyle{
 const selected=presentationChoice(component,navigationComponents,['navigation','component']);
 const active=presentationChoice(state,navigationSurfaceStates,['navigation','state']);
 const policy=validateNavigationPolicy(navigation===undefined?defaultNavigationPolicy:navigation);
 const base=resolveSurfaceStyle(resolveMenuSurfaceStyle(menu??defaultSurfaceMenuSpacing),policy[selected]?.surface);
 return selected==='top'&&active==='edge'?resolveSurfaceStyle(base,policy.top?.edgeSurface):base;
}
/** Preserve bar geometry/behavior; only the component's style changes per state. */
export function topNavSurfacePolicy(base:NavigationSurfacePolicy,menu:MenuPolicy|undefined,navigation:NavigationPolicy):NavigationSurfacePolicy{
 return Object.freeze({...base,initial:Object.freeze({...base.initial,...resolveNavigationSurfaceStyle(menu,navigation,'top','initial')}),scrolled:Object.freeze({...base.scrolled,...resolveNavigationSurfaceStyle(menu,navigation,'top','edge')})});
}
