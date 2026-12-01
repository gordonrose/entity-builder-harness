import {menuSurfaceDefaults} from '../../contracts.js';
import {useId,useState,type ReactNode,type RefObject} from 'react';
import {useSurfacesPolicy} from '../../04.providers/SurfacesScope.js';
import {Surface,type SurfaceProps} from '../../05.primitives/Surface/Surface.js';
import {Heading} from '../../07.components/Typography/Typography.js';
import {defaultSurfaceMenuSpacing,defaultMenuHeader,defaultMenuSections,validateMenuPolicy} from '../../contracts.js';
import {LayoutInputError} from '../../contracts.js';

function useMenu(){return validateMenuPolicy(useSurfacesPolicy().menu??defaultSurfaceMenuSpacing);}
function titleValue(title:unknown){if(typeof title!=='string'||!title.trim()||title.length>120)throw new LayoutInputError('surfaces.policy');}
export interface MenuHeaderProps{title:string;id?:string;headingRef?:RefObject<HTMLHeadingElement|null>;action?:ReactNode}
/** Also used by a side menu panel; hiding text never removes its accessible title. */
export function MenuHeader({title,id,headingRef,action,...rest}:MenuHeaderProps){
 const header=useMenu().header??defaultMenuHeader;
 titleValue(title);if(Object.keys(rest).length)throw new LayoutInputError('surfaces.policy');
 return <header className="ds-menu-header" data-menu-visible={header.visible} data-menu-has-action={!!action}>
  <h2 ref={headingRef} id={id} tabIndex={headingRef?-1:undefined} className={['ds-type','ds-heading','ds-type--'+header.typography,'ds-menu-title',header.visible?'':'ds-menu-title--hidden'].filter(Boolean).join(' ')} data-typography-role={header.typography}>{title}</h2>
  {action}
 </header>;
}

export interface MenuSectionProps{title:string;children:ReactNode;defaultExpanded?:boolean}
/** Native disclosure keeps keyboard semantics; hidden headers always expose all items. */
export function MenuSection({title,children,defaultExpanded=true,...rest}:MenuSectionProps){
 const policy=useMenu().sections??defaultMenuSections,[expanded,setExpanded]=useState(defaultExpanded),id=useId();
 titleValue(title);if(Object.keys(rest).length||typeof defaultExpanded!=='boolean')throw new LayoutInputError('surfaces.policy');
 const heading=<Heading level={3} variant={policy.typography} id={id} className="ds-menu-section-title">{title}</Heading>;
 const items=<div className="ds-menu-section-items">{children}</div>;
 if(!policy.visible)return <section className="ds-menu-section" aria-label={title}>{items}</section>;
 if(policy.collapsible)return <details className="ds-menu-section" open={expanded} onToggle={event=>setExpanded(event.currentTarget.open)}>
  <summary className="ds-menu-section-heading" data-menu-sticky={policy.sticky}>{heading}</summary>{items}
 </details>;
 return <section className="ds-menu-section" aria-labelledby={id}>
  <header className="ds-menu-section-heading" data-menu-sticky={policy.sticky}>{heading}</header>{items}
 </section>;
}

export interface MenuSurfaceProps extends Omit<SurfaceProps,'as'|'variant'|'children'|'aria-label'|'title'>{title:string;children:ReactNode}
/** One bounded menu scroll owner; fixed headers sit outside the scrolling body. */
export function MenuSurface({title,children,className,...props}:MenuSurfaceProps){
 const header=useMenu().header??defaultMenuHeader;
 titleValue(title);
 const fixed=header.visible&&header.sticky,heading=<MenuHeader title={title}/>;
 return <Surface {...props} as="nav" variant={menuSurfaceDefaults.variant} aria-label={title} className={['ds-menu-surface',className].filter(Boolean).join(' ')} data-menu-header-fixed={fixed}>
  {fixed&&heading}
  <div className="ds-menu-body ds-scrollbar--minor" tabIndex={0} role="region" aria-label={title+' items'}>{!fixed&&heading}{children}</div>
 </Surface>;
}
