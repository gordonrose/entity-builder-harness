import {defaultHeightLimits,viewportHeightLimits,type HeightLimits} from '../../design/region-sizing';
import type {SidePanelPolicy} from './policy';

/** Existing stored modes have concrete readers; new selections replace them on save. */
export function resolvePanelHeightLimits(policy:Pick<SidePanelPolicy,'height'|'heightLimits'|'mobile'>,narrow:boolean):HeightLimits|undefined{
 if(narrow&&policy.mobile?.mode==='fullscreen-overlay')return viewportHeightLimits;
 if(policy.heightLimits)return policy.heightLimits;
 if(policy.height!==undefined||narrow&&policy.mobile?.height!==undefined)return undefined;
 return defaultHeightLimits;
}
export function panelHeightEditorLimits(policy:Pick<SidePanelPolicy,'height'|'heightLimits'>):HeightLimits{
 if(policy.heightLimits)return policy.heightLimits;
 if(policy.height==='viewport')return viewportHeightLimits;
 if(policy.height==='content')return Object.freeze({minimum:'content',maximum:'content'});
 return defaultHeightLimits;
}
