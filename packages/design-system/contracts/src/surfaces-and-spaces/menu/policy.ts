import type {SpaceValue} from '../../foundations';
import type {HeadingVariant} from '../../design/01.tokens/typography-roles';
import type {SurfaceStyle} from '../../foundations/surface-appearance';

/** Padding and border retain their existing single owners on MenuPolicy. */
export const menuAppearanceKeys=Object.freeze(['colour','toneSteps','transparency','radius','shadow'] as const);
export type MenuAppearance=Readonly<Partial<Pick<SurfaceStyle,typeof menuAppearanceKeys[number]>>>;
export const defaultMenuAppearance=Object.freeze({colour:'surface.section',toneSteps:0,transparency:0,radius:'shared',shadow:'none'} as const satisfies Required<MenuAppearance>);

export interface SurfaceSpacing{readonly padding:SpaceValue;readonly gap:SpaceValue}
export interface MenuHeaderPolicy{readonly visible:boolean;readonly sticky:boolean;readonly typography:HeadingVariant}
export interface MenuSectionsPolicy extends MenuHeaderPolicy{readonly collapsible:boolean}
export interface MenuPolicy extends SurfaceSpacing{
 readonly appearance?:MenuAppearance;
 readonly border?:boolean;
 readonly header?:MenuHeaderPolicy;
 readonly sections?:MenuSectionsPolicy;
}
export const defaultMenuHeader:MenuHeaderPolicy=Object.freeze({visible:true,sticky:true,typography:'heading-3'});
export const defaultMenuSections:MenuSectionsPolicy=Object.freeze({visible:true,sticky:false,typography:'heading-4',collapsible:false});
/** Legacy omission keeps the existing compact menu spacing. */
export const defaultSurfaceMenuSpacing:MenuPolicy=Object.freeze({padding:3,gap:2});
export const defaultMenuPolicy:MenuPolicy=Object.freeze({padding:'controlGap',gap:'contentGap',border:false,header:defaultMenuHeader,sections:defaultMenuSections});
