import {useId,useState} from 'react';
import {MenuSurface,Heading,Text} from '@kanbien/design-system';
import {MenuSpecimenContent} from './MenuSpecimenContent';

export function MenuSurfaceSpecimen(){
 const [selected,setSelected]=useState('Overview'),id=useId();
 return <section aria-label="Menu surface example">
  <Heading level={2}>Menu surface</Heading><Text>Use the properties panel to show, pin or collapse headers. The same settings apply to the catalogue navigation and side menu panel.</Text>
  <div className="menu-surface-preview-allocation"><MenuSurface title="Workspace menu"><MenuSpecimenContent selected={selected} onSelect={setSelected} contentId={id}/></MenuSurface></div>
  <Text id={id}>Selected example: {selected}</Text>
 </section>;
}
