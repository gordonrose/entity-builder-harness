import {LayoutInputError} from '../foundations/errors';
import type {LayoutProps} from '../design/layout-primitives';

export interface TopNavItem{readonly id:string;readonly label:string;readonly href:string}
export interface TopNavBrand{readonly label:string;readonly href:string}

/** Structural recipe only: spacing follows the selected shared roles, not pixels.
 * Component paint inherits Menu; geometry/scrolling use the primary bar policy. */
export const topNavLayout=Object.freeze({
 surfaceProfile:'primary' as const,
 row:Object.freeze({columns:24,align:'center',columnGap:0,rowGap:0} as const satisfies LayoutProps),
 // A desktop accessory must not become a letter-wide, viewport-tall control.
 // Reuse the shared responsive tracks; desktop retains the middle 16 of 24.
 brandSpan:Object.freeze({initial:24,xs:4} as const),
 itemsSpan:Object.freeze({initial:24,xs:16} as const),
 endSpan:Object.freeze({initial:24,xs:4} as const),
 items:Object.freeze({display:'flex',align:'center',justify:'center',position:'relative',minInlineSize:'0px'} as const satisfies LayoutProps),
 links:Object.freeze({direction:'row',align:'center',justify:'center',wrap:'nowrap',gap:'controlGap'} as const satisfies LayoutProps),
 end:Object.freeze({direction:'row',align:'center',justify:'end',wrap:'nowrap'} as const satisfies LayoutProps),
});
/** Closed construction values; selected field, action and surface paint stays inherited. */
export const topNavPresentationVariables=Object.freeze({
 '--ds-top-nav-full':'100%','--ds-top-nav-link-size':'max-content','--ds-top-nav-link-flex':'none',
 '--ds-top-nav-whitespace':'nowrap','--ds-top-nav-overflow':'hidden','--ds-top-nav-text-overflow':'ellipsis',
 '--ds-top-nav-brand-display':'block','--ds-top-nav-probe-position':'absolute',
 '--ds-top-nav-probe-visibility':'hidden','--ds-top-nav-probe-events':'none',
});
function linkRecord(raw:unknown,keys:readonly string[]):Record<string,unknown>{
 if(!raw||typeof raw!=='object'||![Object.prototype,null].includes(Object.getPrototypeOf(raw))||Object.keys(raw).length!==keys.length||Object.keys(raw).some(key=>!keys.includes(key)))throw new LayoutInputError('actions.props');
 const value=raw as Record<string,unknown>;
 if(typeof value.label!=='string'||!value.label.trim())throw new LayoutInputError('actions.label');
 // NativeLink remains the shared URL-safety owner when rendering this app input.
 if(typeof value.href!=='string')throw new LayoutInputError('actions.href');
 return value;
}
export function validateTopNavBrand(raw:unknown):TopNavBrand{
 const value=linkRecord(raw,['label','href']);
 return Object.freeze({label:value.label as string,href:value.href as string});
}
export function validateTopNavItems(raw:unknown):readonly TopNavItem[]{
 if(!Array.isArray(raw))throw new LayoutInputError('actions.props');
 const ids=new Set<string>();
 return Object.freeze(raw.map(entry=>{
  const value=linkRecord(entry,['id','label','href']);
  if(typeof value.id!=='string'||!value.id.trim()||ids.has(value.id))throw new LayoutInputError('actions.props');
  ids.add(value.id);
  return Object.freeze({id:value.id,label:value.label as string,href:value.href as string});
 }));
}
