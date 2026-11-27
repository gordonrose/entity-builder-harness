import {presentationRecord} from '../../foundations/presentation-input';
import {surfaceAppearanceKeys,validateSurfaceAppearance,type SurfaceAppearance} from '../../foundations/surface-appearance';
import {validateBarLayout} from '../../foundations/bar-layout';
import {validateScrollResponse} from '../../foundations/scroll-response';
import {validateMotionSelection} from '../../foundations/motion';
import {navigationSurfaceProfiles,type NavigationSurfacePolicy,type NavigationSurfaces} from './policy';
export function validateNavigationSurfacePolicy(raw:unknown,path:readonly string[]=[]):NavigationSurfacePolicy{
 const p=presentationRecord(raw,['initial','layout','scroll','transition'],['scrolled'],path),initial=validateSurfaceAppearance(p.initial,[...path,'initial']);
 const patch=Object.hasOwn(p,'scrolled')?presentationRecord(p.scrolled,[],surfaceAppearanceKeys,[...path,'scrolled']):undefined;
 const effective=patch?validateSurfaceAppearance({...initial,...patch},[...path,'scrolled']):undefined;
 const scrolled=patch?Object.freeze(Object.fromEntries(Object.keys(patch).map(key=>[key,effective![key as keyof SurfaceAppearance]]))) as Partial<SurfaceAppearance>:undefined;
 return Object.freeze({initial,...(scrolled?{scrolled}:{}),layout:validateBarLayout(p.layout,[...path,'layout']),scroll:validateScrollResponse(p.scroll,[...path,'scroll']),transition:validateMotionSelection(p.transition,[...path,'transition'])});
}
export function validateNavigationSurfaces(raw:unknown):NavigationSurfaces{
 const p=presentationRecord(raw,navigationSurfaceProfiles,[],['navigation']);
 return Object.freeze({primary:validateNavigationSurfacePolicy(p.primary,['navigation','primary']),bottom:validateNavigationSurfacePolicy(p.bottom,['navigation','bottom'])});
}
