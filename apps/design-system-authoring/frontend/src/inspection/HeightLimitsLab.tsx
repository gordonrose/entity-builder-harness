import {useMemo,useState,type ReactNode,type RefObject} from 'react';
import {SidePanelLayout,ApplicationShell,defineDesignRegistry,validateShellLayout,DesignProvider,SurfacesScope,Box,Surface,Heading,Text,FieldsScope,FieldGrid,FieldBox,SimpleSelect,Checkbox,defaultHeightLimits,heightLimitTokens,heightLimitDefinitions,resolveHeightLimits,type HeightLimits,type HeightMeasurements} from '@kanbien/design-system';
import {ColourScope} from '@kanbien/design-system/colour/react';
import type {ColourTheme} from '@kanbien/design-system/colour';
import {usePreviewDesign} from '../colour/usePreviewDesign';
import {useLayoutLabColour} from './LayoutPrimitivesLab';
import {usePreviewSurfaces} from './usePreviewSurfaces';
import {LayoutViewport} from './LayoutViewport';
import {HeightLimitsSettings} from './HeightLimitsSettings';
import {PreviewDocumentScrollbar} from './PreviewDocumentScrollbar';

// These are explicit inspection inputs, never values saved to a design system.
const viewports=[{value:'desktop',label:'Desktop · 1280 × 800',width:1280,height:800},{value:'mobile',label:'Mobile · 390 × 844',width:390,height:844},{value:'short',label:'Short viewport · 1024 × 480',width:1024,height:480}] as const;
export function HeightLimitsLab({open,onOpenChange,triggerRef,theme,specimenSelector,renderLayout}:{open:boolean;onOpenChange:(value:boolean)=>void;triggerRef:RefObject<HTMLButtonElement|null>;theme:ColourTheme;specimenSelector:ReactNode;renderLayout?:(tools:ReactNode,preview:ReactNode)=>ReactNode}){
 const {registry,design}=usePreviewDesign(),colours=useLayoutLabColour(),surfaces=usePreviewSurfaces();
 const [limits,setLimits]=useState<HeightLimits>(defaultHeightLimits),[viewport,setViewport]=useState<typeof viewports[number]>(viewports[0]);
 const [long,setLong]=useState(false),[header,setHeader]=useState(false),[metrics,setMetrics]=useState<HeightMeasurements|null>(null),[scrollbar,setScrollbar]=useState<'major'|'minor'>('major');
 const [navigation,setNavigation]=useState(true),[tallNavigation,setTallNavigation]=useState(false),[padding,setPadding]=useState(true);
 const shell=useMemo(()=>validateShellLayout({schema:'kanbien.shell-layout/v4',bars:{'title-bar':{mode:'content',padding:'0px'},'sub-navigation':null,'bottom-navigation':navigation?{mode:'content',padding:'0px'}:null,footer:null},sides:{'toolbar-start':null,'toolbar-end':null,'navigation-start':null,'navigation-end':null,'primary-panel':null,'secondary-panel':null,'tertiary-panel':null},panelOrder:['primary-panel','secondary-panel','tertiary-panel'],mainMinimum:'0rem',sideMinimum:'0rem'}),[navigation]);
 const previewRegistry=useMemo(()=>defineDesignRegistry({...registry,designs:registry.designs.map(entry=>({...entry,shells:{...entry.shells,'height-foundations':shell}}))}),[registry,shell]);
 const resolved=metrics?resolveHeightLimits(limits,metrics):null;
 const tools=<Box padding="surfaceInset">{specimenSelector}<Heading level={2}>Height limits</Heading>
  <HeightLimitsSettings value={limits} change={setLimits}/>
  <FieldsScope><FieldGrid>
   <FieldBox kind="select"><SimpleSelect label="Inspection viewport" value={viewport.value} options={viewports.map(({value,label})=>({value,label}))} onValueChange={value=>{const next=viewports.find(viewport=>viewport.value===value);if(next)setViewport(next);}}/></FieldBox>
   <FieldBox kind="select"><SimpleSelect label="Inspection scrollbar" value={scrollbar} options={[{value:'major',label:'Major'},{value:'minor',label:'Minor'}]} onValueChange={value=>{if(value==='major'||value==='minor')setScrollbar(value);}}/></FieldBox>
   <FieldBox kind="checkbox"><Checkbox label="Add long content" checked={long} onChange={event=>setLong(event.target.checked)}/></FieldBox>
   <FieldBox kind="checkbox"><Checkbox label="Make the area above taller" checked={header} onChange={event=>setHeader(event.target.checked)}/></FieldBox>
   <FieldBox kind="checkbox"><Checkbox label="Show bottom navigation" checked={navigation} onChange={event=>setNavigation(event.target.checked)}/></FieldBox>
   <FieldBox kind="checkbox"><Checkbox label="Make bottom navigation taller" checked={tallNavigation} disabled={!navigation} onChange={event=>setTallNavigation(event.target.checked)}/></FieldBox>
   <FieldBox kind="checkbox"><Checkbox label="Use surrounding surface inset padding" checked={padding} onChange={event=>setPadding(event.target.checked)}/></FieldBox>
  </FieldGrid></FieldsScope>
  {heightLimitTokens.map(token=><Text key={token} variant="helper">{token}: {heightLimitDefinitions[token]}</Text>)}
  <Text variant="helper">Set minimum and maximum to the same available choice. Toggle bottom navigation and surrounding padding: Available layout stops above navigation; Available container also leaves the padded edges visible.</Text>
  <Text variant="helper">This is a visual inspection, not a saved design edit. Use the panel, side-menu or Content card editor to save those components’ selections.</Text>
  <output aria-live="polite">{metrics&&resolved?`Surface top: ${Math.round(metrics.containerTop)}px · viewport: ${Math.round(metrics.viewportHeight)}px · available viewport: ${Math.round(resolved.available)}px · layout: ${Math.round(resolved.availableLayout)}px · container: ${Math.round(resolved.availableContainer)}px · content: ${Math.round(metrics.contentHeight)}px · resolved height: ${Math.round(resolved.height)}px`:'Measuring the shared region…'}</output>
 </Box>;
 const preview=<LayoutViewport width={viewport.width} height={viewport.height}>
   <DesignProvider registry={previewRegistry} design={design} className="foundation-viewport-scope"><ColourScope definition={colours} settings="local" theme={theme}><SurfacesScope policy={surfaces.policy} className="foundation-viewport-scope">
    <PreviewDocumentScrollbar/><ApplicationShell shell="height-foundations" slots={{
     'title-bar':{label:'Height foundations header',content:<Box padding="controlGap"><Heading level={1}>Height foundations</Heading><Text>The region below starts after this content—not at the top of the viewport.</Text>
      {header&&<><Text>Extra header content moves the containing area down.</Text><Text>The shared available-viewport measurement updates to the remaining space.</Text><Text>Full viewport keeps the viewport’s complete height regardless of this offset.</Text></>}
     </Box>},
     main:{label:'Height foundation content',content:<Box padding={padding?'surfaceInset':0}><Surface as="article" heightLimits={limits} scrollbar={scrollbar} aria-label="Height-limit specimen" onMeasure={setMetrics}>
       <Heading level={2}>{limits.minimum} → {limits.maximum}</Heading>
       {Array.from({length:long?24:2},(_,index)=><Text key={index}>Content item {index+1}. This region uses the same height foundation and owning-document measurement as panels and side menus.</Text>)}
     </Surface></Box>},
     ...(navigation?{'bottom-navigation':{label:'Bottom navigation',content:<Box padding="controlGap"><Text>Bottom navigation · this space belongs to the layout, not the surface.</Text>{tallNavigation&&<><Text>Additional navigation content increases the reserved height.</Text><Text>The available layout and container measurements follow automatically.</Text></>}</Box>}}:{}),
    }}/>
   </SurfacesScope></ColourScope></DesignProvider>
  </LayoutViewport>;
 return renderLayout?renderLayout(tools,preview):<SidePanelLayout id="layout-settings" open={open} onOpenChange={onOpenChange} title="Height limit inspection" triggerRef={triggerRef} panel={tools} mainLabel="Height foundation viewport">{preview}</SidePanelLayout>;
}
