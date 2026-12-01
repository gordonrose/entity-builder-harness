import type {CSSProperties,ReactNode} from 'react';
import {defaultNavigationSurfaces,navigationSurfaceProfiles,navigationAppearance,validateNavigationSurfacePolicy,resolveNavigationPolicyForDesign,topNavSurfacePolicy,type NavigationSurfaceProfile} from '@kanbien/design-system-contracts';
import {defaultMotionPolicy,surfaceAppearanceVariables} from '@kanbien/design-system-contracts/foundations';
import {useDesignSettings} from '../../04.providers/settingsContext.js';
import {useSurfacesPolicy,useSurfaceVariables,useSurfacePaint,useResolvedSurface,SurfacePaintContext} from '../../04.providers/SurfacesScope.js';
import {surfaceToneRoles} from '../../contracts.js';
import {spacingValueCSS} from '../../contracts.js';
import {shadowClass} from '../../contracts.js';
import {LayoutInputError} from '../../contracts.js';
import {BarLayout} from '../BarLayout/BarLayout.js';
export interface NavigationSurfaceProps{readonly profile:NavigationSurfaceProfile;readonly label:string;readonly children:ReactNode;readonly id?:string;readonly className?:string;/** Select the design-owned component appearance, never instance-level CSS. */readonly component?:'top'}
/** Saved surface/layout policy only. Destinations, menu items and menu interaction are app-owned. */
export function NavigationSurface({profile,label,children,id,className,component,...rest}:NavigationSurfaceProps){
 const surfaces=useSurfacesPolicy(),settings=useDesignSettings();
 if(Object.keys(rest).length||!navigationSurfaceProfiles.includes(profile)||typeof label!=='string'||!label.trim()||component!==undefined&&(component!=='top'||profile!=='primary'))throw new LayoutInputError('surfaces.policy');
 const base=validateNavigationSurfacePolicy(surfaces.navigation?.[profile]??defaultNavigationSurfaces[profile]);
 const policy=component==='top'?topNavSurfacePolicy(base,surfaces.menu,resolveNavigationPolicyForDesign(settings?.settings,surfaces)):base;
 return <BarLayout options={policy} motion={settings?.settings.motion??defaultMotionPolicy} transition={policy.transition}>{scrolled=><NavigationPaint appearance={navigationAppearance(policy,scrolled)} label={label} id={id} className={className} profile={profile} saved={!!surfaces.navigation}>{children}</NavigationPaint>}</BarLayout>;
}
function NavigationPaint({appearance,label,id,className,profile,saved,children}:{appearance:ReturnType<typeof navigationAppearance>;label:string;id:string|undefined;className:string|undefined;profile:NavigationSurfaceProfile;saved:boolean;children:ReactNode}){
 const surfaces=useSurfacesPolicy(),paint=useSurfacePaint(appearance,surfaceToneRoles.raised),resolved=useResolvedSurface(appearance,surfaceToneRoles.raised);
 const variables={...useSurfaceVariables(surfaces),...surfaceAppearanceVariables(appearance,paint.paint),'--ds-surface-paint':paint.paint,'--ds-surface-ink':paint.ink,'--ds-surface-link':paint.link,'--ds-surface-focus':paint.focus,'--ds-navigation-padding-inline':spacingValueCSS(appearance.paddingInline),'--ds-navigation-padding-block':spacingValueCSS(appearance.paddingBlock)};
 return <nav id={id} aria-label={label} data-navigation-profile={profile} data-navigation-source={saved?'design-system':'defaults'} data-contrast-background={appearance.transparency?'decorated-needs-review':'solid'} className={['ds-surface','ds-navigation-surface',shadowClass(appearance.shadow),className].filter(Boolean).join(' ')} style={variables as CSSProperties}>
  <SurfacePaintContext.Provider value={appearance.transparency?null:resolved?.paint.hex}>{children}</SurfacePaintContext.Provider>
 </nav>;
}
