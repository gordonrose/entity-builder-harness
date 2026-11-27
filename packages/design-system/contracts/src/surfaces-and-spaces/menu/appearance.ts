import {resolveSurfaceStyle,type SurfaceStyle} from '../../foundations/surface-appearance';
import {defaultMenuAppearance,defaultMenuPolicy,type MenuPolicy} from './policy';
import {validateMenuPolicy} from './validation';

/** Resolve references, not CSS: current menu padding/border remain authoritative. */
export function resolveMenuSurfaceStyle(raw:MenuPolicy=defaultMenuPolicy):SurfaceStyle{
 const menu=validateMenuPolicy(raw);
 return resolveSurfaceStyle({...defaultMenuAppearance,paddingInline:menu.padding,paddingBlock:menu.padding,border:menu.border?'all':'none'},menu.appearance);
}
