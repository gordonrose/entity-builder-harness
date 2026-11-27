import {validateAllocationSizing,validateSpaceAllocation,SpaceAllocationError,type AllocationSizing,type SpaceAllocationPolicy} from '../foundations/space-allocation/index';
import {presentationRecord} from '../foundations/presentation-input';
import {validateSurfaceStyleOverrides,type SurfaceStyleOverrides} from '../foundations/surface-appearance';
import type {NavigationPolicy} from './policy';
import {controlSizes,validateControlSizeSelection,type ControlSizeSelection} from '../foundations/control-sizing';

export interface SecondaryNavPolicy extends AllocationSizing{readonly surface?:SurfaceStyleOverrides;readonly controlSize?:ControlSizeSelection}
export type SecondaryNavAllocation=Omit<SpaceAllocationPolicy,'unit'|'gap'>;
export const defaultSecondaryNavPolicy:SecondaryNavPolicy=Object.freeze({unit:'control',gap:'controlGap'});
export function validateSecondaryNavPolicy(raw:unknown):SecondaryNavPolicy{
 const value=presentationRecord(raw,['unit','gap'],['surface','controlSize'],['navigation','secondary']);
 return Object.freeze({...validateAllocationSizing({unit:value.unit,gap:value.gap}),...(Object.hasOwn(value,'controlSize')?{controlSize:validateControlSizeSelection(value.controlSize,['navigation','secondary','controlSize'])}:{}),...(Object.hasOwn(value,'surface')?{surface:validateSurfaceStyleOverrides(value.surface,['navigation','secondary','surface'])}:{})});
}
/** Old action-height choices are read as shared presets, without rewriting rows. */
export function resolveSecondaryNavControlSize(raw:SecondaryNavPolicy):ControlSizeSelection{
 const policy=validateSecondaryNavPolicy(raw);
 return policy.controlSize??controlSizes.find(size=>policy.unit==='action-'+size)??'inherit';
}
export function resolveSecondaryNavAllocation(allocation:SecondaryNavAllocation,raw?:NavigationPolicy):SpaceAllocationPolicy{
 if(!allocation||typeof allocation!=='object'||Object.hasOwn(allocation,'unit')||Object.hasOwn(allocation,'gap'))throw new SpaceAllocationError('policy');
 const {unit,gap}=validateSecondaryNavPolicy(raw===undefined?defaultSecondaryNavPolicy:raw.secondary);
 return validateSpaceAllocation({...allocation,unit:unit.startsWith('action-')?'control':unit,gap});
}
/** Appearance inherits Menu surface. Placement and content stay with the app. */
export const secondaryNavRecipe=Object.freeze({variant:'menu' as const});
