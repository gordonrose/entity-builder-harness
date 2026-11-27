import {useEffect,useRef,useState} from 'react';
import {FieldsScope,FieldGrid,FieldBox,Flex,Heading,Link,MenuSection,SimpleSelect,Text,resolveNavigationPolicyForDesign,validateNavigationPolicy,type NavigationPolicy} from '@kanbien/design-system';
import {AuthoringPageLayout} from '../authoring/AuthoringPageLayout';
import {usePreviewSurfaces} from '../inspection/usePreviewSurfaces';
import {TopNavSpecimen} from '../specimens/TopNavSpecimen';
import {useDesignSystem} from '../authoring/DesignSystemWorkspace';
import {SecondaryNavSettings} from '../inspection/SecondaryNavSettings';
import {NavigationComponentSurfaceSettings} from '../inspection/NavigationComponentSurfaceSettings';
import {SecondaryNavSpecimen} from '../specimens/SecondaryNavSpecimen';
import {navigationPreviewSizes} from '../specimens/NavigationSpecimenViewport';

const components=[{id:'top-nav',label:'Top nav'},{id:'secondary-nav',label:'Secondary nav'}] as const;
type ComponentId=typeof components[number]['id'];
const selectedComponent=():ComponentId=>components.find(item=>item.id===new URLSearchParams(location.search).get('component'))?.id??'top-nav';
/** Selection and viewport are inspection state; design changes use the workspace. */
export function NavigationPage(){
 const surfaces=usePreviewSurfaces(),system=useDesignSystem();
 const [component,setComponent]=useState(selectedComponent),[menuOpen,setMenuOpen]=useState(true),[settingsOpen,setSettingsOpen]=useState(true);
 const [viewport,setViewport]=useState<typeof navigationPreviewSizes[number]>(navigationPreviewSizes[0]);
 const menuTrigger=useRef<HTMLButtonElement>(null),settingsTrigger=useRef<HTMLButtonElement>(null);
 useEffect(()=>{const restore=()=>setComponent(selectedComponent());window.addEventListener('popstate',restore);return()=>window.removeEventListener('popstate',restore);},[]);
 const title=components.find(item=>item.id===component)!.label;
 const navigation=resolveNavigationPolicyForDesign(system.settings,surfaces.policy);
 const change=(value:NavigationPolicy)=>system.update({navigation:validateNavigationPolicy(value)});
 return <AuthoringPageLayout id="navigation" title="Navigation" menuOpen={menuOpen} onMenuOpenChange={setMenuOpen} menuTriggerRef={menuTrigger}
       menu={<MenuSection title="Components">{components.map(item=><Link key={item.id} className="ds-menu-link" href={'/navigation?component='+item.id} aria-current={component===item.id?'page':undefined}
        onClick={event=>{if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;event.preventDefault();setComponent(item.id);setSettingsOpen(true);if(item.id!==component){const url=new URL(location.href);url.searchParams.set('component',item.id);history.pushState(null,'',url);}if(event.currentTarget.closest('dialog[open]'))setMenuOpen(false);}}>{item.label}</Link>)}</MenuSection>}
       settingsTitle={title+' settings'} settingsOpen={settingsOpen} onSettingsOpenChange={setSettingsOpen} settingsTriggerRef={settingsTrigger} mainLabel={title+' preview'}
       settings={<>
        {component==='secondary-nav'?<>
         <SecondaryNavSettings policy={navigation} change={change} disabled={!system.ready||system.busy}/>
         <NavigationComponentSurfaceSettings component="secondary" policy={navigation} menu={surfaces.policy.menu} change={change} disabled={!system.ready||system.busy}/>
         <Heading level={3}>Preview inspection</Heading>
         <FieldsScope><FieldGrid><FieldBox kind="select"><SimpleSelect label="Inspection viewport" value={viewport.value} options={navigationPreviewSizes.map(size=>({value:size.value,label:size.label}))}
          onValueChange={value=>{const selected=navigationPreviewSizes.find(size=>size.value===value);if(selected)setViewport(selected);}}/></FieldBox></FieldGrid></FieldsScope>
         <Text variant="helper">Viewport size changes the example only. It is not saved with the design system.</Text>
        </>:<>
         <Text variant="helper">Brand and destinations belong to the app. These settings change only this design system's Top nav surface.</Text>
         <NavigationComponentSurfaceSettings component="top" policy={navigation} menu={surfaces.policy.menu} change={change} disabled={!system.ready||system.busy}/>
        </>}
        <Link href="/surfaces?section=menu">Menu surface settings</Link>
        <Link href="/surfaces?section=navigation-surface">Navigation surface placement and scrolling settings</Link>
       </>}>
      <Flex role="main" aria-labelledby="navigation-title" blockSize="full" padding="surfaceInset" direction="column" wrap="nowrap" gap="contentGap">
        <Heading level={1} id="navigation-title">{title}</Heading>
        <Text>{component==='top-nav'?'A brand/home link and primary navigation links inside the existing navigation surface.':'A governed row for page controls, using app-assigned columns and shared design sizing.'}</Text>
        <Text variant="helper">The example below has its own page viewport. The real authoring Save and Publish controls remain above it.</Text>
        {component==='top-nav'?<TopNavSpecimen/>:<SecondaryNavSpecimen viewport={viewport}/>}
      </Flex>
 </AuthoringPageLayout>;
}
