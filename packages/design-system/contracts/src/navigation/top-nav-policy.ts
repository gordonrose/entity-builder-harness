import {presentationRecord} from '../foundations/presentation-input';
import {validateSurfaceStyleOverrides,type SurfaceStyleOverrides} from '../foundations/surface-appearance';
import {validateControlSizeSelection,type ControlSizeSelection} from '../foundations/control-sizing';

export interface TopNavPolicy{readonly surface?:SurfaceStyleOverrides;readonly edgeSurface?:SurfaceStyleOverrides;readonly controlSize?:ControlSizeSelection}
export function validateTopNavPolicy(raw:unknown):TopNavPolicy{
 const value=presentationRecord(raw,[],['surface','edgeSurface','controlSize'],['navigation','top']);
 return Object.freeze({
  ...(Object.hasOwn(value,'controlSize')?{controlSize:validateControlSizeSelection(value.controlSize,['navigation','top','controlSize'])}:{}),
  ...(Object.hasOwn(value,'surface')?{surface:validateSurfaceStyleOverrides(value.surface,['navigation','top','surface'])}:{}),
  ...(Object.hasOwn(value,'edgeSurface')?{edgeSurface:validateSurfaceStyleOverrides(value.edgeSurface,['navigation','top','edgeSurface'])}:{}),
 });
}
