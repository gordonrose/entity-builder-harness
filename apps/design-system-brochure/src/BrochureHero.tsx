import {PageContainer,Grid,GridItem,Heading,Text,LayoutRegion} from "@kanbien/design-system";

export function BrochureHero({sized=false}:{readonly sized?:boolean}){
 const content=<PageContainer width="reading"><Grid composition="single"><GridItem>
   <Text variant="eyebrow">A little room for possibility</Text>
   <Heading level={1} variant="banner">Make space for possibility</Heading>
   <Text variant="subtitle">Bring your ideas together. Find a clear next step. Build something worth sharing.</Text>
  </GridItem></Grid></PageContainer>;
 return sized?<LayoutRegion as="header" region="hero" className="ds-colour-banner" data-testid="brochure-hero">{content}</LayoutRegion>:
  <header className="ds-colour-banner" data-testid="brochure-hero">{content}</header>;
}
