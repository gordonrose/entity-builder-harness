import {Button,PageBackground,Surface,Heading,Text,Grid,GridItem,pageBackgroundKinds,backgroundPatterns,pageBackgroundDefaults,resolveSurfaceColours,surfaceToneRoles,type PageBackgroundPolicy} from '@kanbien/design-system';
import type {ColourRole,HexColour} from '@kanbien/design-system/colour';
import {RoleTonePicker,SurfaceContrastSummary} from './SurfaceColourSettings';

export function PageBackgroundSettings({policy,change,roles}:{policy:PageBackgroundPolicy;change:(policy:PageBackgroundPolicy)=>void;roles:Readonly<Record<ColourRole,string>>}){
 return <>
  <label>Background treatment<select value={policy.kind} onChange={e=>change({...pageBackgroundDefaults[e.target.value as typeof pageBackgroundKinds[number]],...(policy.baseColour?{baseColour:policy.baseColour}:{}),...(policy.baseSteps?{baseSteps:policy.baseSteps}:{})})}>{pageBackgroundKinds.map(kind=><option key={kind} value={kind}>{kind==='solid'?'Solid colour':kind==='gradient'?'Subtle gradient':'Repeating pattern'}</option>)}</select></label>
  <details><summary>Base colour</summary><RoleTonePicker part="page base" roles={roles} selected={policy.baseColour??'surface.page'} steps={policy.baseSteps??0} onChange={(baseColour,baseSteps)=>change({...policy,baseColour,baseSteps})}/></details>
  <p>The base follows surface.page unless overridden here. These edits do not change the palette role itself.</p>
  {policy.kind==='solid'?<SurfaceContrastSummary resolved={resolveSurfaceColours({...(policy.baseColour?{colour:policy.baseColour}:{}),...(policy.baseSteps?{toneSteps:policy.baseSteps}:{})},surfaceToneRoles.page,roles as Readonly<Record<ColourRole,HexColour>>)}/>:<p role="note">Decorated background: no contrast pass is claimed for text directly over this pattern or gradient. The solid reading surfaces shown below protect their own text, links and focus.</p>}
  {policy.kind!=='solid'&&<>
   <details><summary>Decoration colour</summary><RoleTonePicker part="page decoration" roles={roles} selected={policy.colour} steps={policy.colourSteps??0} onChange={(colour,colourSteps)=>change({...policy,colour,colourSteps})}/></details>
   <label>Decoration strength<output>{policy.strength}%</output><input aria-label="Decoration strength" type="range" min="0" max="30" step="1" value={policy.strength} onChange={e=>change({...policy,strength:Number(e.target.value)})}/></label>
   {policy.kind==='gradient'?<label>Gradient angle<output>{policy.angle}°</output><input aria-label="Gradient angle" type="range" min="0" max="360" step="1" value={policy.angle} onChange={e=>change({...policy,angle:Number(e.target.value)})}/></label>:<>
    <label>Pattern style<select value={policy.pattern} onChange={e=>change({...policy,pattern:e.target.value as typeof backgroundPatterns[number]})}>{backgroundPatterns.map(pattern=><option key={pattern} value={pattern}>{pattern==='dots'?'Fine dots':pattern==='grid'?'Fine grid':'Diagonal lines'}</option>)}</select></label>
    <label>Pattern tile size<output>{policy.size}px</output><input aria-label="Pattern tile size" type="range" min="16" max="128" step="1" value={policy.size} onChange={e=>change({...policy,size:Number(e.target.value)})}/></label>
    <p>Built-in CSS patterns for this first preview. Uploaded images and portable image assets are a later step.</p>
   </>}
  </>}
  <p>Text stays on solid surfaces. Decoration never changes content opacity or captures clicks. Palette roles follow Default, Dark and Desert.</p>
 </>;
}

export function PageBackgroundSpecimen({guide,edit,cycleTheme}:{guide:boolean;edit:()=>void;cycleTheme:()=>void}){
 return <PageBackground className="surface-background-demo" data-show-boxes={guide}>
  <Surface tone="raised" variant="menu" className="surface-background-topbar"><div className="surface-background-topbar-content"><strong>Field notes</strong><Text variant="caption">A little room for possibility</Text></div></Surface>
  <Grid gap={5} className="surface-background-grid">
   <GridItem span={{initial:24,md:16}}><Surface as="article" tone="raised" className="surface-card-demo surface-background-reading"><Text variant="eyebrow">Space to think clearly</Text><Heading level={2}>A quieter place to begin.</Heading><Text>Bring your ideas together, find the useful details and give the next step a little breathing room.</Text><Text>The background adds atmosphere. The surface keeps the words clear. Your typography, colours, spacing and lighting still do the work.</Text><div className="surface-edit-actions"><Button variant="secondary" onClick={edit}>Adjust this background</Button><Button variant="secondary" onClick={cycleTheme}>Try another theme</Button></div></Surface></GridItem>
   <GridItem span={{initial:24,md:8}}><Surface as="section" tone="raised"><Text variant="eyebrow">Made to feel connected</Text><Heading level={3}>One system. Different moods.</Heading><Text>Try a soft wash of colour, a quiet pattern, or leave the page beautifully plain.</Text><Text variant="helper">Patterns live behind the cards, never behind their text.</Text></Surface></GridItem>
  </Grid>
 </PageBackground>;
}
