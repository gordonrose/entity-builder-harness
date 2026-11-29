import {Link,MenuSection} from '@kanbien/design-system';
export function ColourViewNavigation(){
 const path=window.location.pathname;
 return <MenuSection title="Colour views">{([['/colour','Colour composer'],['/colour/named-colours','Named colours']] as const).map(([href,label])=><Link key={href} className="ds-menu-link" href={href} aria-current={path===href?'page':undefined}>{label}</Link>)}</MenuSection>;
}
