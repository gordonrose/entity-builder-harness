import {useState} from 'react';
import {Box,Button,FieldsScope,Heading,IconButton,SecondaryNav,SimpleSelect,Text} from '@kanbien/design-system';
import {MenuIcon,SaveIcon,PreviewThemeSelector,secondaryAllocation} from '../authoring/DesignSystemControls';
import {NavigationSpecimenViewport} from './NavigationSpecimenViewport';

export function SecondaryNavSpecimen({viewport}:{viewport:{width:number;height:number}}){
 const [notice,setNotice]=useState('Example buttons only; they do not save or publish a design.');
 return <NavigationSpecimenViewport label="Secondary nav example page" viewport={viewport}>
  <SecondaryNav label="Example secondary navigation" allocation={secondaryAllocation} slots={{
   menu:<IconButton variant="secondary" aria-label="Example menu" onClick={()=>setNotice('Example menu selected. The real menu control is above this example.')}><MenuIcon/></IconButton>,
   theme:<FieldsScope><PreviewThemeSelector label="Example theme"/></FieldsScope>,
   revision:<Text variant="helper">Version 17</Text>,
   'design-system':<FieldsScope><SimpleSelect label="Example design system" presentation="inline" value="example" options={[{value:'example',label:'Example design'}]}/></FieldsScope>,
   save:<IconButton variant="secondary" aria-label="Example save" onClick={()=>setNotice('Example Save selected. No design data was changed.')}><SaveIcon/></IconButton>,
   publish:<Button variant="primary" onClick={()=>setNotice('Example Publish selected. No design data was changed.')}>Publish</Button>,
  }}/>
  <Box padding="surfaceInset">
   <Heading level={2}>Page content</Heading>
   <Text role="status">{notice}</Text>
   <Text>Menu uses one square column, theme four columns, status two columns, the design-system selector four columns, Save one square column, and Publish two columns. The remaining columns are empty space.</Text>
   <Text>Use the inspection viewport setting to reduce the available width. Empty space gives way first, then occupied columns shrink to their declared minimums.</Text>
  </Box>
 </NavigationSpecimenViewport>;
}
