import {useContext,useRef,type CSSProperties,type MouseEvent,type ReactNode} from 'react';
import {topNavLayout,topNavPresentationVariables,validateTopNavBrand,validateTopNavItems,resolveNavigationPolicyForDesign,type TopNavBrand,type TopNavItem} from '@kanbien/design-system-contracts';
import {ControlSizingScope} from '../../04.providers/ControlSizingScope.js';
import {useDesignSettings} from '../../04.providers/settingsContext.js';
import {useSurfacesPolicy} from '../../04.providers/SurfacesScope.js';
import {Box,Flex} from '../../05.primitives/Box/Box.js';
import {Grid} from '../../05.primitives/Grid/Grid.js';
import {GridItem} from '../../05.primitives/Grid/GridItem.js';
import {FieldsScope} from '../../04.providers/FieldsScope.js';
import {FieldContext} from '../../04.providers/fieldContext.js';
import {NavigationSurface} from '../../06.patterns/NavigationSurface/NavigationSurface.js';
import {useInlineFit} from '../../06.patterns/layout/useInlineFit.js';
import {Link} from '../Actions/Actions.js';
import {SimpleSelect} from '../Fields/SimpleSelect.js';
import {LayoutInputError} from '../../validation.js';

export interface TopNavProps{
 readonly label:string;readonly brand:TopNavBrand;readonly items:readonly TopNavItem[];
 readonly currentId?:string;readonly id?:string;
 /** Optional app-owned inspection or accessory content; no built-in actions. */
 readonly end?:ReactNode;
 readonly onNavigate?:(item:TopNavItem,event:MouseEvent<HTMLAnchorElement>)=>void;
 readonly onBrandNavigate?:(event:MouseEvent<HTMLAnchorElement>)=>void;
}
/** Semantic navigation, not an ARIA application menu. Routing and selection are app-owned. */
export function TopNav({label,brand,items,currentId,id,end,onNavigate,onBrandNavigate,...rest}:TopNavProps){
 if(Object.keys(rest).length||currentId!==undefined&&typeof currentId!=='string'||onNavigate!==undefined&&typeof onNavigate!=='function'||onBrandNavigate!==undefined&&typeof onBrandNavigate!=='function')throw new LayoutInputError('actions.props');
 const home=validateTopNavBrand(brand),links=validateTopNavItems(items);
 const settings=useDesignSettings(),surfaces=useSurfacesPolicy(),navigation=resolveNavigationPolicyForDesign(settings?.settings,surfaces);
 const available=useRef<HTMLDivElement>(null),content=useRef<HTMLDivElement>(null),destinations=useRef(new Map<string,HTMLAnchorElement>());
 const fits=useInlineFit(available,content),fields=useContext(FieldContext);
 const selector=<SimpleSelect label={label} presentation="inline" value={links.some(item=>item.id===currentId)?currentId!:''}
  options={links.map(item=>({value:item.id,label:item.label}))} onValueChange={value=>destinations.current.get(value)?.click()}/>;
 return <ControlSizingScope size={navigation.top?.controlSize}><NavigationSurface profile={topNavLayout.surfaceProfile} component="top" label={label} {...(id===undefined?{}:{id})}>
  <div className="ds-top-nav" data-top-nav-overflow={!fits} style={topNavPresentationVariables as CSSProperties}>
   <Grid {...topNavLayout.row}>
    <GridItem span={topNavLayout.brandSpan}><Link className="ds-top-nav-brand" title={home.label} href={home.href} onClick={onBrandNavigate}>{home.label}</Link></GridItem>
    <GridItem span={topNavLayout.itemsSpan} ref={available}>
     <Box {...topNavLayout.items}>
      <div ref={content} className="ds-top-nav-links" aria-hidden={!fits||undefined} inert={!fits||undefined}>
       <Flex {...topNavLayout.links} role="list">
        {links.map(item=><Box key={item.id} role="listitem"><Link ref={node=>{if(node)destinations.current.set(item.id,node);else destinations.current.delete(item.id);}} href={item.href} aria-current={item.id===currentId?'page':undefined} onClick={event=>onNavigate?.(item,event)}>{item.label}</Link></Box>)}
       </Flex>
      </div>
      {!fits&&<div className="ds-top-nav-selector">{fields?selector:<FieldsScope>{selector}</FieldsScope>}</div>}
     </Box>
    </GridItem>
    <GridItem span={topNavLayout.endSpan}><Flex {...topNavLayout.end}>{end}</Flex></GridItem>
   </Grid>
  </div>
 </NavigationSurface></ControlSizingScope>;
}
export type {TopNavBrand,TopNavItem} from '@kanbien/design-system-contracts';
