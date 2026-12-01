import {surfaceComponentDefaults,dividerComponentDefaults} from '../../contracts.js';
import {useEffect,useRef,type CSSProperties,type HTMLAttributes} from 'react';
import {useSurfacesPolicy,useSurfaceVariables,useSurfacePaint,useResolvedSurface,SurfacePaintContext} from '../../04.providers/SurfacesScope.js';
import {surfaceTones,surfaceToneRoles,dividerEffects,dividerVariants,defaultScrollbars,defaultCardHeightSettings,type SurfaceTone,type DividerWeight,type DividerEffect} from '../../contracts.js';
import {validateHeightLimits,type HeightLimits,type HeightMeasurements} from '../../contracts.js';
import {useHeightLimits} from '../../06.patterns/layout/useHeightLimits.js';
import {shadowClass} from '../../contracts.js';
import {LayoutInputError} from '../../contracts.js';
import type {ColourRole} from '../../01.tokens/colour-roles.js';
import {resolveMenuSurfaceStyle} from '@kanbien/design-system-contracts';
import {defaultSurfaceMenuSpacing} from '../../contracts.js';
import {resolveSurfaceStyle,surfaceStyleVariables,type SurfaceStyle} from '@kanbien/design-system-contracts/foundations';
export interface SurfaceProps extends Omit<HTMLAttributes<HTMLElement>,'style'>{as?:'div'|'article'|'section'|'nav';variant?:'card'|'menu';tone?:SurfaceTone;colour?:ColourRole;toneSteps?:number;/** Validated design-owned style for a Menu-derived surface, not CSS. */appearance?:SurfaceStyle;/** Outer member of a directly nested pair with the same policy. */nested?:boolean;/** Size the painted surface itself using the shared height foundation. Requires a scrollbar choice and accessible name. */heightLimits?:HeightLimits;scrollbar?:keyof typeof defaultScrollbars;onMeasure?:(value:HeightMeasurements)=>void}
export type PageBackgroundProps=Omit<HTMLAttributes<HTMLDivElement>,'style'>;
/** Decoration only. Consumers put reading content on solid paired Surfaces. */
export function PageBackground({className,children,...props}:PageBackgroundProps){
 const policy=useSurfacesPolicy();
 const background=policy.pageBackground,solid=!background||background.kind==='solid';
 const resolved=useResolvedSurface({...(background?.baseColour?{colour:background.baseColour}:{}),...(background?.baseSteps?{toneSteps:background.baseSteps}:{})},surfaceToneRoles.page);
 if(Object.hasOwn(props,'style'))throw new LayoutInputError('surfaces.policy');
 return <div {...props} className={['ds-page-background',className].filter(Boolean).join(' ')} data-background-kind={policy.pageBackground?.kind??'solid'} data-contrast-background={solid?'solid':'decorated-needs-review'} style={useSurfaceVariables(policy) as CSSProperties}><SurfacePaintContext.Provider value={solid?resolved?.paint.hex:null}>{children}</SurfacePaintContext.Provider></div>;
}
export function Surface({as:Tag='div',variant=surfaceComponentDefaults.variant,tone,colour,toneSteps,appearance,nested=surfaceComponentDefaults.nested,className,children,heightLimits,scrollbar,onMeasure,...props}:SurfaceProps){
 const p=useSurfacesPolicy(),selectedLimits=heightLimits===undefined?(variant==='card'?p.card.heightLimits:undefined):heightLimits;
 const root=useRef<HTMLElement>(null),content=useRef<HTMLDivElement>(null),checked=selectedLimits===undefined?undefined:validateHeightLimits(selectedLimits),height=useHeightLimits(root,content,checked);
 const selectedScrollbar=scrollbar===undefined&&checked&&variant==='card'?(p.card.scrollbar??defaultCardHeightSettings.scrollbar):scrollbar;
 const named=!!(props['aria-label']?.trim()||props['aria-labelledby']?.trim());
 useEffect(()=>{if(checked&&height.measurement)onMeasure?.(height.measurement);},[checked?.minimum,checked?.maximum,height.measurement,onMeasure]);
 if(checked?(!selectedScrollbar||!Object.hasOwn(defaultScrollbars,selectedScrollbar)||heightLimits!==undefined&&!named):scrollbar!==undefined||onMeasure!==undefined)throw new LayoutInputError('layout.region');
 const paint=tone??(variant==='menu'?'section':p.card.tone),pair=surfaceToneRoles[paint];
 if(!['div','article','section','nav'].includes(Tag)||!['card','menu'].includes(variant)||!surfaceTones.includes(paint)||!pair||typeof nested!=='boolean'||Object.hasOwn(props,'style'))throw new LayoutInputError('surfaces.policy');
 if(appearance!==undefined&&variant!=='menu')throw new LayoutInputError('surfaces.policy');
 const selectedStyle=variant==='menu'?resolveSurfaceStyle(appearance??resolveMenuSurfaceStyle(p.menu??defaultSurfaceMenuSpacing)):undefined;
 const followsInner=nested&&!!p.nestedRadius&&(!selectedStyle||selectedStyle.radius==='shared');
 const source={...(selectedStyle?{colour:selectedStyle.colour,toneSteps:selectedStyle.toneSteps}:variant==='card'&&!tone?p.card:{}),...(tone?{colour:pair[0]}:{}),...(colour===undefined?{}:{colour}),...(toneSteps===undefined?{}:{toneSteps})};
 const colours=useSurfacePaint(source,pair);
 const resolved=useResolvedSurface(source,pair);
 const padding=variant==='card'?'var(--ds-card-padding)':'var(--ds-menu-padding)';
 const styleVariables=selectedStyle?surfaceStyleVariables(selectedStyle,colours.paint):undefined;
 const variables={...useSurfaceVariables(p),...height.variables,'--ds-surface-padding':styleVariables?.['--ds-surface-padding-inline']??padding,'--ds-surface-effective-radius':'var(--ds-surface-radius)','--ds-surface-paint':colours.paint,'--ds-surface-ink':colours.ink,'--ds-surface-link':colours.link,'--ds-surface-focus':colours.focus,...styleVariables,...(followsInner?{'--ds-surface-effective-radius':`calc(var(--ds-surface-radius) + var(--ds-surface-padding) + var(--ds-surface-border-width))`}:{})};
 return <Tag {...props} ref={node=>{root.current=node;}} role={props.role??(checked&&named?'region':undefined)} tabIndex={props.tabIndex??(checked?0:undefined)} data-ds-surface={variant} data-surface-tone={paint} data-contrast-background={selectedStyle?.transparency?'decorated-needs-review':undefined} data-nested-radius={followsInner||undefined} data-height-minimum={checked?.minimum} data-height-maximum={checked?.maximum} className={['ds-surface',`ds-surface--${variant}`,variant==='card'?shadowClass(p.card.shadow):selectedStyle?shadowClass(selectedStyle.shadow):'',checked?'ds-height-region ds-scrollbar--'+selectedScrollbar:'',className].filter(Boolean).join(' ')} style={variables as CSSProperties}><SurfacePaintContext.Provider value={selectedStyle?.transparency?null:resolved?.paint.hex}><div ref={content} className="ds-surface-content">{children}</div></SurfacePaintContext.Provider></Tag>;
}
export type DividerProps=Omit<HTMLAttributes<HTMLElement>,'style'|'children'>&{weight?:DividerWeight;effect?:DividerEffect}&({variant?:'surface';label?:string|undefined}|{variant:'container'|'menu';label?:never});
export function Divider({className,variant=dividerComponentDefaults.variant,weight=dividerComponentDefaults.weight,effect,label,...props}:DividerProps){
 const p=useSurfacesPolicy(),depth=effect??p.divider.effect??'flat';
 if(!dividerVariants.includes(variant)||!['subtle','strong'].includes(weight)||!dividerEffects.includes(depth)||label!==undefined&&(typeof label!=='string'||label.length>256||variant!=='surface')||Object.hasOwn(props,'style')||Object.hasOwn(props,'children'))throw new LayoutInputError('surfaces.policy');
 const variables={...useSurfaceVariables(p),'--ds-divider-space-before':`var(--ds-divider-${variant}-space-before)`,'--ds-divider-space-after':`var(--ds-divider-${variant}-space-after)`,...(weight==='strong'?{'--ds-divider-width':'var(--ds-divider-strong-width)','--ds-divider-style':'var(--ds-divider-strong-style)','--ds-divider-colour':'var(--ds-divider-strong-colour)'}:{})};
 const lineClass=['ds-divider-line',depth==='flat'?'':shadowClass(depth==='inset'?'inset':'contact')].filter(Boolean).join(' '),text=label?.trim();
 if(text)return <div {...props} className={['ds-divider','surface-divider','ds-divider--labelled',className].filter(Boolean).join(' ')} role="separator" aria-orientation="horizontal" aria-label={props['aria-label']??text} data-divider-weight={weight} style={variables as CSSProperties}><span aria-hidden="true" className={lineClass} data-divider-effect={depth}/><span className="ds-divider-label" aria-hidden="true">{text}</span><span aria-hidden="true" className={lineClass} data-divider-effect={depth}/></div>;
 return <hr {...props} className={['ds-divider',variant+'-divider',lineClass,className].filter(Boolean).join(' ')} data-divider-weight={weight} data-divider-effect={depth} style={variables as CSSProperties}/>;
}
