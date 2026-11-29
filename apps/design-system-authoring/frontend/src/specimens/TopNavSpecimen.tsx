import {useState,type MouseEvent} from 'react';
import {Box,Heading,Text,TopNav,type TopNavItem} from '@kanbien/design-system';
import {NavigationSpecimenViewport} from './NavigationSpecimenViewport';

// App-owned inspection dimensions and example destinations, never saved design settings.
const items:readonly TopNavItem[]=[
 {id:'overview',label:'Overview',href:'#top-nav-overview'},
 {id:'projects',label:'Projects',href:'#top-nav-projects'},
 {id:'activity',label:'Activity',href:'#top-nav-activity'},
];
export function TopNavSpecimen(){
 return <NavigationSpecimenViewport label="Top nav example page"><ExamplePage/></NavigationSpecimenViewport>;
}
function ExamplePage(){
 const [currentId,setCurrentId]=useState(items[0]!.id);
 const navigate=(item:TopNavItem,event:MouseEvent<HTMLAnchorElement>)=>{
  if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  event.preventDefault();setCurrentId(item.id);
  event.currentTarget.ownerDocument.getElementById(item.href.slice(1))?.scrollIntoView({block:'start'});
 };
 return <>
  <TopNav label="Example primary navigation" brand={{label:'Example workspace',href:'#top-nav-overview'}} items={items} currentId={currentId}
   onBrandNavigate={event=>navigate(items[0]!,event)} onNavigate={navigate}/>
  <Box padding="surfaceInset">
   <Text role="status">Current page: {items.find(item=>item.id===currentId)!.label}</Text>
   {items.map(item=><Box key={item.id} id={item.href.slice(1)} paddingBlock="sectionGap" minBlockSize="100dvh">
    <Heading level={2}>{item.label}</Heading>
    <Text>This is example app content. Use the links above to jump between sections.</Text>
    <Text>The selected design system supplies the navigation surface, links, typography and spacing. Navigation destinations belong to the app.</Text>
   </Box>)}
  </Box>
 </>;
}
