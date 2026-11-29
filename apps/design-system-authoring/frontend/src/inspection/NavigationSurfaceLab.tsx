import {useMemo} from 'react';
import {Box,DesignProvider,LayoutPrimitivesScope,ShadowScope,SurfacesScope,ApplicationShell,defineDesignRegistry,scrollablePageShell,NavigationSurface,Heading,Text,defaultNavigationSurfaces,type NavigationSurfaceProfile,type ShellLayoutPolicy} from '@kanbien/design-system';
import {ColourScope} from '@kanbien/design-system/colour/react';
import type {ColourTheme} from '@kanbien/design-system/colour';
import {LayoutViewport} from './LayoutViewport';
import {usePreviewDesign} from '../colour/usePreviewDesign';
import {useThemedPreviewColours as usePreviewColours} from '../authoring/PreviewTheme';
import {usePreviewSurfaces} from './usePreviewSurfaces';
import {usePreviewLayoutPrimitives} from './usePreviewLayoutPrimitives';
import {usePreviewShadows} from './usePreviewShadows';
export function NavigationSurfaceLab({profile,theme,viewport,intro,shell}:{profile:NavigationSurfaceProfile;theme:ColourTheme;viewport:{width:number;height:number};intro:boolean;shell:ShellLayoutPolicy}){
 const {registry,design}=usePreviewDesign(),colours=usePreviewColours(),surfaces=usePreviewSurfaces();
 const spacing=usePreviewLayoutPrimitives(),shadows=usePreviewShadows(registry.productId,design);
 const scoped=useMemo(()=>defineDesignRegistry({...registry,designs:registry.designs.map(entry=>entry.id===design?{...entry,shells:{...entry.shells,[scrollablePageShell]:shell}}:entry)}),[registry,design,shell]);
 return <Box><Heading level={1}>Navigation surface</Heading><Text>Scroll inside this preview. Choose “Scroll with the page, then attach at the edge” in the side panel to inspect Initial and Edge appearances. This is a surface with sample text, not a menu implementation.</Text>
  <Text variant="helper">Change viewport dimensions under Design and inspection → Viewport in the side panel. Preview dimensions are not saved design settings.</Text>
  <div className="side-menu-preview-allocation"><LayoutViewport width={viewport.width} height={viewport.height}>
   <DesignProvider registry={scoped} design={design} className="foundation-viewport-scope"><ColourScope definition={colours} theme={theme} settings="local"><LayoutPrimitivesScope policy={spacing.policy} className="foundation-viewport-scope"><ShadowScope policy={shadows.policy} settings="local" className="foundation-viewport-scope"><SurfacesScope policy={surfaces.policy} className="foundation-viewport-scope"><NavigationScrollExample profile={profile} intro={intro}/></SurfacesScope></ShadowScope></LayoutPrimitivesScope></ColourScope></DesignProvider>
  </LayoutViewport></div>
 </Box>;
}
function NavigationScrollExample({profile,intro}:{profile:NavigationSurfaceProfile;intro:boolean}){
 const surfaces=usePreviewSurfaces();
 const policy=(surfaces.policy.navigation??defaultNavigationSurfaces)[profile];
 const bar=<Box paddingInline="surfaceInset"><NavigationSurface profile={profile} label="Navigation surface preview"><Text>Navigation surface · sample content only</Text></NavigationSurface></Box>;
 const pinnedTop=policy.layout.edge==='top'&&policy.layout.movement==='pinned';
 return <Box blockSize="100dvh"><ApplicationShell shell={scrollablePageShell} slots={{main:{label:'Navigation surface scrolling preview',content:<>
  {pinnedTop&&bar}
  {intro&&<Box padding="surfaceInset" paddingBlock="sectionGap"><Heading level={1}>Content above navigation</Heading><Text>This introductory area scrolls away. In scroll-then-attach mode, the navigation follows until its upper edge reaches the viewport top.</Text><Text>Navigation starts in an inset allocation. Its selected width reference controls whether it stays there; an Edge width reference of Viewport can expand it across the whole preview.</Text></Box>}
  {policy.layout.edge==='top'&&!pinnedTop&&bar}
  <Box padding="surfaceInset" minBlockSize="100dvh"><Heading level={1}>Content beneath the navigation surface</Heading><Text>Scroll down to reach Edge, then back up to restore Initial. The selected space-reservation rule keeps content clear of an attached bar. Background transparency does not fade the text inside the bar.</Text>
   {Array.from({length:16},(_,index)=><Box key={index} paddingBlock="sectionGap"><Heading level={2}>Page section {index+1}</Heading><Text>The navigation surface follows this declared scrolling area. Its spacing, paint, radius, border and shadow come from the selected design system.</Text></Box>)}
  </Box>
  {policy.layout.edge==='bottom'&&bar}
 </>}}}/></Box>;
}
