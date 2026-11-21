import type {CSSProperties,HTMLAttributes} from 'react';
import {useSurfacesPolicy,useSurfaceVariables,useSurfacePaint,useResolvedSurface,SurfacePaintContext} from '../../04.providers/SurfacesScope.js';
import {surfaceTones,surfaceToneRoles,dividerEffects,dividerVariants,type SurfaceTone,type DividerWeight,type DividerEffect} from '../../surfaces.js';
import {shadowClass} from '../../shadows.js';
import {LayoutInputError} from '../../validation.js';
export interface SurfaceProps extends Omit<HTMLAttributes<HTMLElement>,'style'>{as?:'div'|'article'|'section'|'nav';variant?:'card'|'menu';tone?:SurfaceTone;/** Outer member of a directly nested pair with the same policy. */nested?:boolean}
export type PageBackgroundProps=Omit<HTMLAttributes<HTMLDivElement>,'style'>;
/** Decoration only. Consumers put reading content on solid paired Surfaces. */
export function PageBackground({className,children,...props}:PageBackgroundProps){
 const policy=useSurfacesPolicy();
 const background=policy.pageBackground,solid=!background||background.kind==='solid';
 const resolved=useResolvedSurface({...(background?.baseColour?{colour:background.baseColour}:{}),...(background?.baseSteps?{toneSteps:background.baseSteps}:{})},surfaceToneRoles.page);
 if(Object.hasOwn(props,'style'))throw new LayoutInputError('surfaces.policy');
 return <div {...props} className={['ds-page-background',className].filter(Boolean).join(' ')} data-background-kind={policy.pageBackground?.kind??'solid'} data-contrast-background={solid?'solid':'decorated-needs-review'} style={useSurfaceVariables(policy) as CSSProperties}><SurfacePaintContext.Provider value={solid?resolved?.paint.hex:null}>{children}</SurfacePaintContext.Provider></div>;
}
export function Surface({as:Tag='div',variant='card',tone,nested=false,className,children,...props}:SurfaceProps){
 const p=useSurfacesPolicy(),paint=tone??(variant==='menu'?'section':p.card.tone),pair=surfaceToneRoles[paint];
 if(!['div','article','section','nav'].includes(Tag)||!['card','menu'].includes(variant)||!surfaceTones.includes(paint)||!pair||typeof nested!=='boolean'||Object.hasOwn(props,'style'))throw new LayoutInputError('surfaces.policy');
 const followsInner=nested&&!!p.nestedRadius;
 const colours=useSurfacePaint(variant==='card'&&!tone?p.card:{},pair);
 const resolved=useResolvedSurface(variant==='card'&&!tone?p.card:{},pair);
 const padding=variant==='card'?'var(--ds-card-padding)':'var(--ds-menu-padding)';
 const variables={...useSurfaceVariables(p),'--ds-surface-padding':padding,'--ds-surface-effective-radius':followsInner?`calc(var(--ds-surface-radius) + ${padding} + var(--ds-surface-border-width))`:'var(--ds-surface-radius)','--ds-surface-paint':colours.paint,'--ds-surface-ink':colours.ink,'--ds-surface-link':colours.link,'--ds-surface-focus':colours.focus};
 return <Tag {...props} data-ds-surface={variant} data-surface-tone={paint} data-nested-radius={followsInner||undefined} className={['ds-surface',`ds-surface--${variant}`,variant==='card'?shadowClass(p.card.shadow):'',className].filter(Boolean).join(' ')} style={variables as CSSProperties}><SurfacePaintContext.Provider value={resolved?.paint.hex}><div className="ds-surface-content">{children}</div></SurfacePaintContext.Provider></Tag>;
}
export type DividerProps=Omit<HTMLAttributes<HTMLElement>,'style'|'children'>&{weight?:DividerWeight;effect?:DividerEffect}&({variant?:'surface';label?:string|undefined}|{variant:'container'|'menu';label?:never});
export function Divider({className,variant='surface',weight='subtle',effect,label,...props}:DividerProps){
 const p=useSurfacesPolicy(),depth=effect??p.divider.effect??'flat';
 if(!dividerVariants.includes(variant)||!['subtle','strong'].includes(weight)||!dividerEffects.includes(depth)||label!==undefined&&(typeof label!=='string'||label.length>256||variant!=='surface')||Object.hasOwn(props,'style')||Object.hasOwn(props,'children'))throw new LayoutInputError('surfaces.policy');
 const variables={...useSurfaceVariables(p),'--ds-divider-space-before':`var(--ds-divider-${variant}-space-before)`,'--ds-divider-space-after':`var(--ds-divider-${variant}-space-after)`,...(weight==='strong'?{'--ds-divider-width':'var(--ds-divider-strong-width)','--ds-divider-style':'var(--ds-divider-strong-style)','--ds-divider-colour':'var(--ds-divider-strong-colour)'}:{})};
 const lineClass=['ds-divider-line',depth==='flat'?'':shadowClass(depth==='inset'?'inset':'contact')].filter(Boolean).join(' '),text=label?.trim();
 if(text)return <div {...props} className={['ds-divider','surface-divider','ds-divider--labelled',className].filter(Boolean).join(' ')} role="separator" aria-orientation="horizontal" aria-label={props['aria-label']??text} data-divider-weight={weight} style={variables as CSSProperties}><span aria-hidden="true" className={lineClass} data-divider-effect={depth}/><span className="ds-divider-label" aria-hidden="true">{text}</span><span aria-hidden="true" className={lineClass} data-divider-effect={depth}/></div>;
 return <hr {...props} className={['ds-divider',variant+'-divider',lineClass,className].filter(Boolean).join(' ')} data-divider-weight={weight} data-divider-effect={depth} style={variables as CSSProperties}/>;
}
