import {useMemo,type ReactNode} from 'react';
import {ActionsScope,ApplicationShell,Box,DesignProvider,LayoutPrimitivesScope,ShadowScope,SurfacesScope,defaultScrollShellLayout,defineDesignRegistry,scrollablePageShell} from '@kanbien/design-system';
import {ColourScope} from '@kanbien/design-system/colour/react';
import {usePreviewDesign} from '../colour/usePreviewDesign';
import {useDesignSystem} from '../authoring/DesignSystemWorkspace';
import {LayoutViewport} from '../inspection/LayoutViewport';
import {useThemedPreviewColours as usePreviewColours} from '../authoring/PreviewTheme';
import {usePreviewLayoutPrimitives} from '../inspection/usePreviewLayoutPrimitives';
import {usePreviewSurfaces} from '../inspection/usePreviewSurfaces';
import {usePreviewActions} from '../inspection/usePreviewActions';

// Inspection dimensions are app-owned and never enter the saved design.
export const navigationPreviewSizes=[
 {value:'desktop',label:'Desktop · 1280 × 800',width:1280,height:800},
 {value:'tablet',label:'Tablet · 768 × 1024',width:768,height:1024},
 {value:'phone',label:'Phone · 480 × 720',width:480,height:720},
] as const;
export function NavigationSpecimenViewport({label,children,viewport=navigationPreviewSizes[0]}:{label:string;children:ReactNode;viewport?:{width:number;height:number}}){
 const {registry,design}=usePreviewDesign(),system=useDesignSystem(),colours=usePreviewColours();
 const spacing=usePreviewLayoutPrimitives(),surfaces=usePreviewSurfaces(),actions=usePreviewActions(registry.productId,design);
 const shell=system.settings?.shells[scrollablePageShell]??defaultScrollShellLayout;
 const scoped=useMemo(()=>defineDesignRegistry({...registry,designs:registry.designs.map(entry=>entry.id===design?{...entry,shells:{...entry.shells,[scrollablePageShell]:shell}}:entry)}),[registry,design,shell]);
 return <Box shrink={0}><LayoutViewport width={viewport.width} height={viewport.height} fit="width">
  <DesignProvider registry={scoped} design={design} className="foundation-viewport-scope">
   <ColourScope definition={colours} settings="local">
    <LayoutPrimitivesScope policy={spacing.policy} className="foundation-viewport-scope">
     <ShadowScope className="foundation-viewport-scope"><SurfacesScope policy={surfaces.policy} className="foundation-viewport-scope">
      <ActionsScope policy={actions.policy} settings="local" className="foundation-viewport-scope"><Box blockSize="100dvh">
       <ApplicationShell shell={scrollablePageShell} slots={{main:{label,content:children}}}/>
      </Box></ActionsScope>
     </SurfacesScope></ShadowScope>
    </LayoutPrimitivesScope>
   </ColourScope>
  </DesignProvider>
 </LayoutViewport></Box>;
}
