import {useMemo,useState,type ReactNode} from 'react';
import {ActionsScope,Button,Box,Flex,Grid,GridItem,Container,Section,DesignProvider,Heading,Text,LayoutPrimitivesScope,layoutBreakpoints,layoutPropNames,spaceMultipliers,type LayoutPrimitivesPolicy,type LayoutColumns,type SpaceStep} from '@kanbien/design-system';
import {ColourScope} from '@kanbien/design-system/colour/react';
import {resolveRuntimeColours,type ColourTheme} from '@kanbien/design-system/colour';
import {usePreviewDesign} from '../colour/usePreviewDesign';
import {usePreviewColours as useLayoutLabColour} from './usePreviewColours';
export {usePreviewColours as useLayoutLabColour} from './usePreviewColours';
import {usePreviewLayoutPrimitives} from './usePreviewLayoutPrimitives';
import {LayoutViewport} from './LayoutViewport';
import {ViewportSettings} from './ViewportSettings';
import './layout-primitives-lab.css';

export const layoutLabKinds=['box','flex','grid','section','container','breakpoints'] as const;
export function useLayoutPrimitivesLab(){
 const saved=usePreviewLayoutPrimitives();
 const [draftState,setDraftState]=useState(()=>({identity:saved.identity,policy:saved.policy}));
 const draft=draftState.identity===saved.identity?draftState.policy:saved.policy;
 const setDraft=(policy:LayoutPrimitivesPolicy)=>setDraftState({identity:saved.identity,policy});
 const [kind,setKind]=useState<typeof layoutLabKinds[number]>('grid');
 const [gap,setGap]=useState<SpaceStep>(4),[padding,setPadding]=useState<SpaceStep>(4);
 const [columns,setColumns]=useState<LayoutColumns>(3),[overlay,setOverlay]=useState(false);
 const [gridGuide,setGridGuide]=useState(false),[viewport,setViewport]=useState({enabled:false,width:1280,height:800});
 const [paddingLeft,setPaddingLeft]=useState(24),[paddingRight,setPaddingRight]=useState(24);
 const [direction,setDirection]=useState<'ltr'|'rtl'>('ltr'),[themeOverride,setTheme]=useState<ColourTheme|null>(null);
 const colourDefinition=useLayoutLabColour(),theme=themeOverride??colourDefinition.selection.theme;
 return {saved,draft,setDraft,kind,setKind,gap,setGap,padding,setPadding,columns,setColumns,overlay,setOverlay,gridGuide,setGridGuide,viewport,setViewport,paddingLeft,setPaddingLeft,paddingRight,setPaddingRight,direction,setDirection,theme,setTheme};
}
type Lab=ReturnType<typeof useLayoutPrimitivesLab>;
export function LayoutPrimitivesSettings({lab}:{lab:Lab}){
 const {registry,design,selectDesign}=usePreviewDesign();
 return <div className="foundation-settings"><ActionsScope>
  <label>Design system<select value={design} onChange={e=>selectDesign(e.target.value)}>{registry.designs.map(d=><option key={d.id} value={d.id}>{d.label}</option>)}</select></label>
  <label>Primitive<select value={lab.kind} onChange={e=>{const value=layoutLabKinds.find(k=>k===e.target.value);if(value)lab.setKind(value);}}>{layoutLabKinds.map(k=><option key={k} value={k}>{k[0]!.toUpperCase()+k.slice(1)}</option>)}</select></label>
  <label>Theme<select value={lab.theme} onChange={e=>lab.setTheme(e.target.value as ColourTheme)}><option value="light">Default</option><option value="dark">Dark</option><option value="desert">Desert</option></select></label>
  <label>Reading direction<select value={lab.direction} onChange={e=>lab.setDirection(e.target.value as 'ltr'|'rtl')}><option value="ltr">LTR</option><option value="rtl">RTL</option></select></label>
  <details open><summary>Specimen layout</summary>
   <label>Padding step <output>{lab.padding}</output><input aria-label="Padding step" type="range" min="0" max="9" step="1" value={lab.padding} onChange={e=>lab.setPadding(Number(e.target.value) as SpaceStep)}/></label>
   <label>Gap step <output>{lab.gap}</output><input aria-label="Gap step" type="range" min="0" max="9" step="1" value={lab.gap} onChange={e=>lab.setGap(Number(e.target.value) as SpaceStep)}/></label>
   <label>Desktop columns<select value={lab.columns} onChange={e=>lab.setColumns(Number(e.target.value) as LayoutColumns)}>{[1,2,3,4,6,8,12,24].map(n=><option key={n}>{n}</option>)}</select></label>
   <p>Box uses grid display; Flex uses wrapping rows. Each shows at least two complete desktop rows. Below md the specimens stack, with two columns from xs for Box and Grid.</p>
   <label className="foundation-check"><input type="checkbox" checked={lab.overlay} onChange={e=>lab.setOverlay(e.target.checked)}/>Show layout boxes</label>
   <label className="foundation-check"><input type="checkbox" checked={lab.gridGuide} onChange={e=>lab.setGridGuide(e.target.checked)}/>Show 24-column grid</label>
   <p>The guide marks 24 equal reference tracks across the specimen; its lines do not add gutters or change layout.</p>
  </details>
  <details><summary>Viewport and surrounding padding</summary>
   <ViewportSettings viewport={lab.viewport} change={lab.setViewport} gutters={{left:lab.paddingLeft,right:lab.paddingRight,changeLeft:lab.setPaddingLeft,changeRight:lab.setPaddingRight}}/>
  </details>
  <details><summary>Shared spacing and scaling</summary>
   <p>These settings define the spacing scale for reusable layout primitives. They do not change text zoom or component-specific overrides.</p>
   <label>Spacing unit <output>{lab.draft.spaceUnit}rem</output><input aria-label="Spacing unit" type="range" min=".125" max=".5" step=".025" value={lab.draft.spaceUnit} onChange={e=>lab.setDraft({...lab.draft,spaceUnit:Number(e.target.value)})}/></label>
   <label>Spacing scaling <output>{lab.draft.scaling}×</output><input aria-label="Spacing scaling" type="range" min=".85" max="1.25" step=".05" value={lab.draft.scaling} onChange={e=>lab.setDraft({...lab.draft,scaling:Number(e.target.value)})}/></label>
   <div className="foundation-edit-actions"><Button size="small" onClick={()=>lab.saved.save(lab.draft)}>Save to design</Button><Button size="small" variant="secondary" onClick={()=>lab.setDraft(lab.saved.policy)}>Reset draft</Button></div>
   <p role="status">{lab.saved.notice}</p>
  </details>
  <p>Preview changes are local until saved. Primitive, columns, overlays, viewport, gutters, theme and direction are inspection choices and never export.</p>
 </ActionsScope></div>;
}
const propGroups=[
 ['Spacing','padding · paddingInline/Block · paddingInlineStart/End · paddingBlockStart/End · margin and its corresponding logical variants · gap · columnGap · rowGap'],
 ['Sizing','inlineSize · minInlineSize · maxInlineSize · blockSize · minBlockSize · maxBlockSize'],
 ['Position','display · position · insetInlineStart/End · insetBlockStart/End'],
 ['Flex','direction · wrap · align · justify · grow · shrink · basis'],
 ['Grid','columns · span'],
];
export function LayoutPrimitivesSpecimen({lab}:{lab:Lab}){
 const {registry,design}=usePreviewDesign(),definition=useLayoutLabColour();
 const roles=useMemo(()=>resolveRuntimeColours(definition,lab.theme).roles,[definition,lab.theme]);
 const count=Math.max(6,lab.columns*2),numbers=Array.from({length:count},(_,i)=>i+1);
 const item=(n:number)=><Box key={n} padding={lab.padding} className={'foundation-item '+['ds-colour-raised','ds-colour-secondary','ds-colour-accent-subtle'][(n-1)%3]}><Heading level={2}>Region {String(n).padStart(2,'0')}</Heading><Text>Content keeps its natural height. Spacing is shared, placement is logical, and the DOM reading order stays unchanged.</Text></Box>;
 let example:ReactNode;
 if(lab.kind==='flex')example=<Flex direction="column" gap={lab.gap}>{Array.from({length:Math.ceil(count/lab.columns)},(_,row)=><Flex key={row} data-testid={row===0?'foundation-flex':undefined} direction={{initial:'column',md:'row'}} gap={lab.gap} align="stretch">{numbers.slice(row*lab.columns,(row+1)*lab.columns).map(n=><Box key={n} grow={1} shrink={1} basis="0%" className="foundation-flex-item">{item(n)}</Box>)}</Flex>)}</Flex>;
 else if(lab.kind==='grid')example=<Grid data-testid="foundation-grid" gap={lab.gap}>{numbers.map(n=><GridItem key={n} span={{initial:24,xs:12,md:(24/lab.columns) as LayoutColumns}}>{item(n)}</GridItem>)}</Grid>;
 else if(lab.kind==='container')example=<Container maxInlineSize="reading" data-testid="foundation-container"><Box padding={lab.padding} className="foundation-item ds-colour-raised"><Heading level={2}>A bounded reading measure</Heading><Text>Container limits content width without adding an independent page gutter. It remains full-width when less space is available.</Text></Box></Container>;
 else if(lab.kind==='section')example=<Section paddingBlock={lab.padding} paddingInline={4} className="ds-colour-section" data-testid="foundation-section"><Heading level={2}>A section with shared rhythm</Heading><Text>Block padding separates major content. This is not a fixed-height region.</Text>{item(1)}</Section>;
 else if(lab.kind==='box')example=<Box display="grid" columns={{initial:1,xs:2,md:lab.columns}} gap={lab.gap} data-testid="foundation-box">{numbers.map(n=><Box key={n} padding={lab.padding} className="foundation-item ds-colour-section"><Heading level={2}>Region {String(n).padStart(2,'0')}</Heading><Text>Box uses explicit grid display and columns; a plain Box alone does not create a column layout.</Text><Box paddingInlineStart={6} paddingBlock={3} className="ds-colour-raised"><Text>Logical start padding follows LTR or RTL.</Text></Box></Box>)}</Box>;
 else example=<div className="foundation-table-wrap"><table><caption>Shared viewport breakpoints</caption><thead><tr><th scope="col">Name</th><th scope="col">Minimum width</th><th scope="col">At a 16px root</th></tr></thead><tbody>{Object.entries(layoutBreakpoints).map(([name,rem])=><tr key={name}><th scope="row">{name}</th><td>{rem}rem</td><td>{rem*16}px</td></tr>)}</tbody></table><Text>Overrides apply at or above the threshold and inherit the last specified value. Existing grid compositions and application shells additionally respond to their own containing region.</Text></div>;
 const specimen=<LayoutPrimitivesScope policy={lab.draft} className="foundation-live-scope">
  <DesignProvider registry={registry} design={design} className="foundation-design-scope">
   <ColourScope definition={definition} settings="local" theme={lab.theme} dir={lab.direction} className="foundation-stage" data-show-boxes={lab.overlay}>
    <div className="foundation-content" style={{paddingLeft:lab.paddingLeft,paddingRight:lab.paddingRight}}><Container maxInlineSize="full"><Section paddingBlock={5} paddingInline={0}>
     <Heading level={1}>Layout foundations</Heading><Text>Shared structure, explicit props, responsive values.</Text>
     <ul className="foundation-palette" aria-label="Applied design colours">{(['surface.page','surface.section','surface.raised','action.primary.background','accent.background'] as const).map(role=><li key={role}><span aria-hidden="true" className="foundation-palette-swatch" style={{backgroundColor:roles[role]}}/><span>{role}<code>{roles[role]}</code></span></li>)}</ul>
     <section aria-label="Live layout specimen" className="foundation-example">{example}{lab.gridGuide&&<div aria-hidden="true" className="foundation-grid-guide" data-testid="foundation-grid-guide">{Array.from({length:24},(_,i)=><span key={i}><b>{i+1}</b></span>)}</div>}</section>
     <details className="foundation-guide"><summary>Layout props and responsive behaviour</summary>
      <p>Scalar values apply everywhere. Responsive objects require an initial value and may override it at named breakpoints. The sample below stacks on narrow viewports and uses the selected columns from md.</p>
      <pre><code>{'<Grid gap={'+lab.gap+'}>\n  <GridItem span={{initial:24, xs:12, md:'+24/lab.columns+'}}>…</GridItem>\n</Grid>'}</code></pre>
      <dl>{propGroups.map(([title,props])=><div key={title}><dt>{title}</dt><dd>{props}</dd></div>)}</dl>
      <details><summary>All supported prop names</summary><p>{layoutPropNames.join(', ')}</p></details>
      <p>Lengths: auto, full, fit-content, reading, wide, bounded px/rem/%/dvh. Spacing: steps 0–9. Reverse visual order and arbitrary CSS are intentionally not exposed.</p>
     </details>
     <details className="foundation-guide"><summary>Resolved spacing scale</summary><table><caption>Live spacing values, before saving</caption><thead><tr><th scope="col">Step</th><th scope="col">Value</th></tr></thead><tbody>{spaceMultipliers.map((v,i)=><tr key={i}><th scope="row">{i}</th><td>{Number((v*lab.draft.spaceUnit*lab.draft.scaling).toFixed(4))}rem</td></tr>)}</tbody></table></details>
    </Section></Container></div>
   </ColourScope>
  </DesignProvider>
 </LayoutPrimitivesScope>;
 return lab.viewport.enabled?<LayoutViewport width={lab.viewport.width} height={lab.viewport.height}>{specimen}</LayoutViewport>:specimen;
}
