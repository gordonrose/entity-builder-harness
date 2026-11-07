import {useMemo,useState} from "react";
import {defineDesignRegistry,DesignProvider,PageContainer,Grid,GridItem,Heading,Text,List,ListItem,Quote,Code,type DesignRegistry,type HeadingLevel} from "@kanbien/design-system";

export interface DesignSystemBrochureProps {readonly registry:DesignRegistry;readonly productName:string;readonly fontLicensesUrl:string}
export function DesignSystemBrochure({registry:input,productName,fontLicensesUrl}:DesignSystemBrochureProps) {
 const registry=useMemo(()=>defineDesignRegistry(input),[input]);
 const [choice,setChoice]=useState(registry.defaultDesign),[open,setOpen]=useState(true);
 const selected=registry.designs.some(design=>design.id===choice)?choice:registry.defaultDesign;
 return <div className={"brochure-shell"+(open?"":" brochure-shell--closed")}>
  <header className="brochure-header"><div><strong>{productName}</strong><span>Design-system brochure</span></div>
   <button type="button" aria-expanded={open} aria-controls="brochure-settings" onClick={()=>setOpen(!open)}>{open?"Hide settings":"Show settings"}</button>
  </header>
  <aside id="brochure-settings" className="brochure-settings" aria-label="Brochure settings" hidden={!open}>
   <h1>Typography</h1>
   <label htmlFor="brochure-design">Design system</label>
   <select id="brochure-design" value={selected} onChange={event=>setChoice(event.target.value)}>
    {registry.designs.map(design=><option key={design.id} value={design.id}>{design.label}</option>)}
   </select>
   <p className="brochure-note">Product-owned designs. Shared components.</p>
   <fieldset disabled><legend>Not supported yet</legend>
    <label htmlFor="brochure-colour">Primary colour</label><select id="brochure-colour"><option>Not supported yet</option></select>
    <label htmlFor="brochure-direction">Text direction</label><select id="brochure-direction"><option>LTR / RTL — not supported yet</option></select>
    <label htmlFor="brochure-viewport">Viewport preview</label><select id="brochure-viewport"><option>Desktop / mobile — not supported yet</option></select>
    <label htmlFor="brochure-theme">Theme</label><select id="brochure-theme" defaultValue="default"><option value="default">Default</option><option value="dark">Dark — not supported yet</option><option value="desert">Desert — not supported yet</option></select>
   </fieldset>
   <p className="brochure-note">This settings panel uses temporary app-local controls. The page beside it uses the shared design system.</p>
  </aside>
  <main className="brochure-content" id="brochure-content">
   <DesignProvider registry={registry} design={selected} data-testid="brochure-design-scope">
    <PageContainer width="wide"><Grid composition="single"><GridItem>
     <Heading level={2} variant="banner">Make room for what matters.</Heading>
     <Text variant="eyebrow">The same structure. A different voice.</Text>
     <Heading level={1} variant="title">Good ideas deserve a place to grow.</Heading>
     <Text variant="subtitle">A real product configuration, rendered through reusable components.</Text>
     <Text>Bring your ideas together, understand the options and decide what comes next. Change the design system in the side menu: the words and components stay the same while the product’s selected typography and spacing change.</Text>
     <Grid composition="two">
      <GridItem><Heading level={2}>A considered sequence</Heading><List kind="ordered"><ListItem>Choose a product design.</ListItem><ListItem>Compile its supported settings.<List kind="ordered"><ListItem>Keep the shared contracts.</ListItem><ListItem>Check the selected native fonts.</ListItem></List></ListItem><ListItem>Render it in an app.</ListItem></List></GridItem>
      <GridItem><Heading level={2}>What stays shared</Heading><List><ListItem>Semantic typography roles.</ListItem><ListItem>A 24-track layout.<List><ListItem>Logical spacing.</ListItem><ListItem>Responsive composition.</ListItem></List></ListItem><ListItem>Stable component APIs.</ListItem></List></GridItem>
     </Grid>
     <Quote>Personality should invite you into the story. Readability should let you stay.</Quote>
     <Code block label="Design configuration example">{'<DesignProvider registry={productDesigns} design={selected}>\n  <Heading level={1}>Shared rendering</Heading>\n</DesignProvider>'}</Code>
     <Text variant="caption">Compiled configuration belongs to the product; rendering belongs to the shared package.</Text>
     {([1,2,3,4,5,6] as HeadingLevel[]).map(level=><Heading level={level} key={level}>Heading {level} — A considered next step</Heading>)}
     <Text>Clear writing can use <strong>bold emphasis</strong>, <em>italic emphasis</em>, <s>strikethrough</s>, <u>underlining</u> and <Code>inline code</Code> without changing the reading voice.</Text>
     <Text variant="helper">Project name · INV-017 · 1,024.50 · I l 1 O 0</Text>
    </GridItem></Grid></PageContainer>
   </DesignProvider>
   <footer className="brochure-legal"><a href={fontLicensesUrl}>Font licences and notices</a></footer>
  </main>
 </div>;
}
