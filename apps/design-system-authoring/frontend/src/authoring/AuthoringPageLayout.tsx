import {useEffect,useRef,useState,type ReactNode,type RefObject} from 'react';
import {ActionsScope,Button,DesignProvider,Flex,IconButton,LayoutPrimitivesScope,ShadowScope,SideMenuPanelLayout,SidePanelLayout,SurfacesScope} from '@kanbien/design-system';
import {ColourScope} from '@kanbien/design-system/colour/react';
import {usePreviewDesign} from '../colour/usePreviewDesign';
import {PreviewDocumentScrollbar} from '../inspection/PreviewDocumentScrollbar';
import {PreviewNavigation} from '../inspection/PreviewNavigation';
import {usePreviewActions} from '../inspection/usePreviewActions';
import {useThemedPreviewColours as usePreviewColours} from './PreviewTheme';
import {usePreviewLayoutPrimitives} from '../inspection/usePreviewLayoutPrimitives';
import {usePreviewSurfaces} from '../inspection/usePreviewSurfaces';
import {DesignSystemControls,MenuIcon} from './DesignSystemControls';
import {catalogueInputTime,useCatalogueCommit,useCataloguePage,useCataloguePerformance} from '../inspection/FrontendPerformance';

export interface AuthoringPageLayoutProps{
 id:string;title:string;menu:ReactNode;children:ReactNode;
 menuTitle?:string;menuOpen?:boolean;onMenuOpenChange?:(open:boolean)=>void;
 menuTriggerRef?:RefObject<HTMLButtonElement|null>;
 settings?:ReactNode;settingsTitle?:string;settingsOpen?:boolean;onSettingsOpenChange?:(open:boolean)=>void;
 settingsTriggerRef?:RefObject<HTMLElement|null>;settingsVersion?:string;measurementEligible?:boolean;mainLabel?:string;direction?:'ltr'|'rtl';
}
/** App composition only: shared components own every surface and control. */
export function AuthoringPageLayout({id,title,menu,children,menuTitle=title,menuOpen,onMenuOpenChange,menuTriggerRef,settings,settingsTitle=title+' settings',settingsOpen,onSettingsOpenChange,settingsTriggerRef,settingsVersion=settingsTitle,measurementEligible=true,mainLabel=title+' preview',direction}:AuthoringPageLayoutProps){
 useCataloguePage(id,measurementEligible);
 const performance=useCataloguePerformance();
 const {registry,design}=usePreviewDesign(),colours=usePreviewColours(),spacing=usePreviewLayoutPrimitives(),surfaces=usePreviewSurfaces(),actions=usePreviewActions(registry.productId,design);
 const [localMenu,setLocalMenu]=useState(true),[localSettings,setLocalSettings]=useState(true);
 const ownMenuTrigger=useRef<HTMLButtonElement>(null),ownSettingsTrigger=useRef<HTMLButtonElement>(null);
 const menuTrigger=menuTriggerRef??ownMenuTrigger,settingsTrigger=settingsTriggerRef??ownSettingsTrigger;
 const showMenu=menuOpen??localMenu,showSettings=settingsOpen??localSettings;
 const changeMenu=onMenuOpenChange??setLocalMenu,changeSettings=onSettingsOpenChange??setLocalSettings;
 useCatalogueCommit('settings.open',id+':'+settingsVersion,measurementEligible&&showSettings&&settings!=null);
 useEffect(()=>{if(!showSettings)performance?.cancel('settings.open');},[performance,showSettings]);
 return <DesignProvider registry={registry} design={design} dir={direction}>
  <ColourScope definition={colours} settings="local"><LayoutPrimitivesScope policy={spacing.policy}>
   <SurfacesScope policy={surfaces.policy}><ShadowScope><ActionsScope policy={actions.policy} settings="local">
    <PreviewDocumentScrollbar/>
    <header><PreviewNavigation presentation="top-nav" end={settings!=null?<Button ref={ownSettingsTrigger} variant="secondary" aria-expanded={showSettings} aria-controls={id+'-settings'} onClick={event=>{settingsTrigger.current=event.currentTarget;if(!showSettings)performance?.start('settings.open',catalogueInputTime(event),id+':'+settingsVersion);changeSettings(!showSettings);}}>{showSettings?'Hide settings':'Show settings'}</Button>:undefined}/></header>
    <DesignSystemControls presentation="secondary" menuToggle={<IconButton ref={menuTrigger} variant="secondary" aria-label={showMenu?'Hide menu':'Show menu'} title={showMenu?'Hide menu':'Show menu'} aria-expanded={showMenu} aria-controls={id+'-menu'} onClick={()=>changeMenu(!showMenu)}><MenuIcon/></IconButton>}/>
    <SideMenuPanelLayout id={id+'-menu'} title={menuTitle} open={showMenu} onOpenChange={changeMenu} triggerRef={menuTrigger} mainLabel={title+' authoring workspace'} menu={menu}>
     {settings!=null?<SidePanelLayout id={id+'-settings'} title={settingsTitle} open={showSettings} onOpenChange={changeSettings} triggerRef={settingsTrigger} mainLabel={mainLabel}
      panel={<Flex direction="column" wrap="nowrap" gap="controlGap">{settings}</Flex>}>{children}</SidePanelLayout>:children}
    </SideMenuPanelLayout>
   </ActionsScope></ShadowScope></SurfacesScope>
  </LayoutPrimitivesScope></ColourScope>
 </DesignProvider>;
}
