import {useMemo,useState} from 'react';
import {Box,FieldsScope,FieldGrid,FieldBox,SimpleSelect,NavigationSurface,ApplicationShell,DesignProvider,defineDesignRegistry,useDesignRegistry,scrollablePageShell,defaultScrollShellLayout,Heading,Text,defaultNavigationSurfaces,useDesignSettings,type NavigationSurfaceProfile} from '@kanbien/design-system';

/** Read-only published consumer; absent page layouts use the declared shared example default. */
export function NavigationSurfaceConsumer(){
 const settings=useDesignSettings(),registry=useDesignRegistry()!,[profile,setProfile]=useState<NavigationSurfaceProfile>('primary');
 const savedShell=settings?.settings.shells[scrollablePageShell],shell=savedShell??defaultScrollShellLayout;
 const scoped=useMemo(()=>defineDesignRegistry({...registry,designs:registry.designs.map(entry=>({...entry,shells:{...entry.shells,[scrollablePageShell]:shell}}))}),[registry,shell]);
 const saved=settings?.settings.surfaces?.navigation,policy=(saved??defaultNavigationSurfaces)[profile];
 const bar=<Box paddingInline="surfaceInset"><NavigationSurface profile={profile} label="Published navigation surface"><Text>Published design · navigation surface</Text></NavigationSurface></Box>;
 return <Box padding="surfaceInset"><Heading level={2}>Published navigation surface</Heading>
  <Text>{saved?'This example consumes navigation settings from the selected published document.':'This published document has no navigation settings yet. This example uses shared defaults; publish navigation settings and select that version to consume them here.'}</Text>
  <FieldsScope><FieldGrid><FieldBox kind="select"><SimpleSelect label="Inspect published navigation surface" value={profile} options={[{value:'primary',label:'Primary'},{value:'bottom',label:'Bottom'}]} onValueChange={value=>setProfile(value as NavigationSurfaceProfile)}/></FieldBox></FieldGrid></FieldsScope>
  {!savedShell&&<Text variant="helper">This publication has no scrollable-page layout. The example uses the shared layout default until that layout is saved and published.</Text>}
  <DesignProvider registry={scoped}><Box blockSize="100dvh"><ApplicationShell shell={scrollablePageShell} slots={{main:{label:'Published navigation scrolling example',content:<>
   {policy.layout.edge==='top'&&policy.layout.movement==='pinned'&&bar}
   <Box padding="surfaceInset" paddingBlock="sectionGap"><Heading level={3}>Before navigation reaches the edge</Heading><Text>Scroll this app-owned content. A published scroll-then-attach policy moves navigation with the page until the shared edge event attaches it and selects its Edge appearance.</Text></Box>
   {policy.layout.edge==='top'&&policy.layout.movement!=='pinned'&&bar}
   <Box padding="surfaceInset"><Heading level={3}>App-owned page content</Heading>{Array.from({length:16},(_,index)=><Box key={index} paddingBlock="sectionGap"><Text>Page section {index+1}. The app supplies content; the selected published design supplies the navigation surface settings.</Text></Box>)}</Box>
   {policy.layout.edge==='bottom'&&bar}
  </>}}}/></Box></DesignProvider>
 </Box>;
}
