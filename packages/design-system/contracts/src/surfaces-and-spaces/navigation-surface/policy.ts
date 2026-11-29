import type {SurfaceAppearance} from '../../foundations/surface-appearance';
import {barReservationsForMovement,type BarLayoutPolicy} from '../../foundations/bar-layout';
import {defaultScrollTrigger,type ScrollResponsePolicy} from '../../foundations/scroll-response';
import {defaultMotionSelection,type MotionSelection} from '../../foundations/motion';
export const navigationSurfaceProfiles=Object.freeze(['primary','bottom'] as const);
export type NavigationSurfaceProfile=typeof navigationSurfaceProfiles[number];
export interface NavigationSurfacePolicy{readonly initial:SurfaceAppearance;readonly scrolled?:Partial<SurfaceAppearance>;readonly layout:BarLayoutPolicy;readonly scroll:ScrollResponsePolicy;readonly transition:MotionSelection}
export type NavigationSurfaces=Readonly<Record<NavigationSurfaceProfile,NavigationSurfacePolicy>>;
const initial:SurfaceAppearance=Object.freeze({colour:'surface.raised',toneSteps:0,transparency:0,outerInline:0,outerBlock:0,maxWidth:'full',paddingInline:'surfaceInset',paddingBlock:'controlGap',radius:'square',border:'bottom',shadow:'none'});
export const defaultNavigationSurfaces:NavigationSurfaces=Object.freeze({
 primary:Object.freeze({initial,scrolled:Object.freeze({paddingBlock:'captionGap',shadow:'contact'}),layout:Object.freeze({edge:'top',movement:'pinned',reservation:'initial'}),scroll:Object.freeze({enabled:true,trigger:defaultScrollTrigger}),transition:defaultMotionSelection}),
 bottom:Object.freeze({initial:Object.freeze({...initial,border:'top'}),scrolled:Object.freeze({paddingBlock:'captionGap',shadow:'contact'}),layout:Object.freeze({edge:'bottom',movement:'pinned',reservation:'initial'}),scroll:Object.freeze({enabled:false,trigger:defaultScrollTrigger}),transition:defaultMotionSelection}),
});
export function navigationAppearance(policy:NavigationSurfacePolicy,scrolled:boolean):SurfaceAppearance{return scrolled?Object.freeze({...policy.initial,...policy.scrolled}):policy.initial;}
/** Shared editor operation: choose edge-driven attachment without local rule copies. */
export function navigationWithMovement(policy:NavigationSurfacePolicy,movement:BarLayoutPolicy['movement']):NavigationSurfacePolicy{
 const reservations=barReservationsForMovement(movement),reservation=reservations.includes(policy.layout.reservation)?policy.layout.reservation:reservations[0]!;
 return Object.freeze({...policy,layout:Object.freeze({...policy.layout,movement,reservation}),...(movement==='sticky'?{scroll:Object.freeze({enabled:true,trigger:Object.freeze({kind:'viewport-edge' as const})})}:{})});
}
