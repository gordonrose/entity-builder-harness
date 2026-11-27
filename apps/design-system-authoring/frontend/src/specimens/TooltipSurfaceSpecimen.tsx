import {Box,TooltipSurface,Heading,Text,type TooltipArrowSide} from '@kanbien/design-system';
export function TooltipSurfaceSpecimen({long,arrowSide}:{long:boolean;arrowSide:TooltipArrowSide}){
 const sentence='This is supporting information about an element. Its colour, type, spacing and size limits follow the selected design system. ';
 return <section aria-label="Tooltip surface preview">
  <Heading level={2}>Tooltip surface</Heading>
  <Text>This bubble stays visible so you can inspect it. Interactive tooltips use this same surface, with delayed opening and automatic placement. Try them on property names in the Forms CSS editor.</Text>
  <Box padding="surfaceInset"><TooltipSurface arrowSide={arrowSide} scrollLabel="Tooltip preview content">{long?sentence.repeat(24):'Save your changes before publishing.'}</TooltipSurface></Box>
  <Text variant="helper">Use the settings panel to show long content or inspect another arrow direction. Focus the content area to scroll with the keyboard.</Text>
 </section>;
}
