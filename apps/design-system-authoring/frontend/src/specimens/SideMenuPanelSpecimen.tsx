import {useId,useRef,useState} from 'react';
import {SideMenuPanelLayout,Box,Surface,Button,Heading,Text} from '@kanbien/design-system';
import {MenuSpecimenContent} from './MenuSpecimenContent';

/** App-owned sample links and open state; layout/appearance come from the design. */
export function SideMenuPanelSpecimen(){
 const [open,setOpen]=useState(true),[selected,setSelected]=useState('Overview');
 const trigger=useRef<HTMLButtonElement>(null),id=useId(),menuId='side-menu-'+id,contentId='side-menu-content-'+id;
 return <SideMenuPanelLayout open={open} onOpenChange={setOpen} title="Workspace navigation" id={menuId} triggerRef={trigger} mainLabel="Side menu example page"
  menu={<MenuSpecimenContent selected={selected} onSelect={setSelected} contentId={contentId}/>}>
  <Box padding="surfaceInset"><Surface as="article" id={contentId}>
   <Text variant="eyebrow">Side menu panel</Text><Heading level={2}>{selected}</Heading>
   <Text>The menu uses the selected design system’s menu surface. Its position, size, scrolling and mobile presentation come from the separate side menu panel settings.</Text>
   <Button ref={trigger} variant="secondary" aria-expanded={open} aria-controls={menuId} onClick={()=>setOpen(!open)}>{open?'Close menu':'Open menu'}</Button>
   <Text variant="helper">The extra links demonstrate independent menu scrolling. Selecting a link changes this sample page only; nothing is saved until you use the catalogue’s Save action.</Text>
  </Surface></Box>
 </SideMenuPanelLayout>;
}
