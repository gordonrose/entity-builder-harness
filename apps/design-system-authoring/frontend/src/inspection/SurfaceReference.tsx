import {useEffect,useId,useMemo,useState,type RefObject} from 'react';
import {Surface,Heading,Text} from '@kanbien/design-system';
import {colourRoles,type ColourRole,type HexColour} from '@kanbien/design-system/colour';
import {buildSurfaceReference,type ReferenceInput,type ReferenceRow} from './surface-reference';

function settingLabel(setting:string){
 const names:Record<string,string>={
  'surfaces.radius':'Corner radius','surfaces.nestedRadius + Surface nested':'Nested corners',
  'surfaces.pageBackground.kind':'Background treatment','surfaces.pageBackground.colour / strength':'Decoration colour and strength','surfaces.pageBackground.angle':'Gradient direction','surfaces.pageBackground.pattern / size':'Pattern and tile size','PageBackground reading surfaces':'Protected reading content',
  'layoutPrimitives.spaceUnit':'Base spacing unit','layoutPrimitives.scaling':'Spacing scale',
  'Box / Flex / Grid spacing props':'Padding, margins and gaps','Shared Surface content stack':'Spacing between content',
  'Divider variant':'Divider type','Divider weight':'Line weight','Selected line style':'Line style',
  'Selected line colourMode / colour / shade':'Line colour','surfaces.divider.effect / depth':'Bevel and shadow',
  'Divider label':'Optional label','Surface variant / native element':'Container type',
  'shadows.colourMode / colour':'Shadow colour','shadows.objectMix':'Object colour contribution',
  'surfaces.panel.padding / gap':'Panel padding and gaps','Attached geometry / scrolling':'Panel edges and scrolling',
  'surfaces.panel.mobile.mode':'Mobile presentation','surfaces.panel.mobile.height':'Mobile height','surfaces.panel.mobile.widthPercent':'Mobile side width',
  'surfaces.resizeBar.thickness':'Resize line thickness','surfaces.resizeBar.colour / hoverColour':'Resize line colours',
  'surfaces.resizeBar.appearance / length / radius':'Resize handle appearance','surfaces.resizeBar.track':'Resize track colour',
  'surfaces.resizeBar.gap':'Gap from resizable surface','surfaces.cursorAppearance':'Custom cursor recipes',
  'surfaces.modal.width':'Modal width','surfaces.modal.height / mobile':'Height and mobile presentation','surfaces.modal.padding / gap / gutter':'Modal spacing','surfaces.modal.tone / shadow':'Surface and elevation','surfaces.modal.dividers':'Header and footer dividers','surfaces.modal.backdropOpacity / backdropColour':'Backdrop','Dialog accessibility and lifecycle':'Modal behaviour',
  'ResizeBar value / min / max / step':'Resize range','ResizeBar orientation / edge':'Resize direction',
  'Pointer and accessibility geometry':'Interaction area','ScrollArea variant':'Scrollbar type',
  'Scroll allocation':'Scroll area height','Native scrolling / focus':'Scrolling and keyboard access',
 };
 if(names[setting])return names[setting];
 if(setting.startsWith('surfaces.divider.spacing.'))return 'Space before and after';
 if(setting.startsWith('surfaces.divider'))return 'Line thickness';
 if(setting.startsWith('surfaces.cursors.'))return setting.slice('surfaces.cursors.'.length).replaceAll('-',' ');
 if(setting.startsWith('surfaces.scrollbars.'))return setting.endsWith('.width')?'Scrollbar weight':setting.endsWith('.appearance')?'Scrollbar shape':'Scrollbar colours';
 return setting.replace(/^surfaces\./,'').replace(/^layoutPrimitives\./,'').replace(/^shadows\./,'shadow ').replaceAll('.',' ').replace(/([a-z])([A-Z])/g,'$1 $2').replace(' / Surface tone','').replace(/^./,s=>s.toUpperCase());
}
function conciseValue(row:ReferenceRow,input:ReferenceInput){
 if(row.setting==='surfaces.cursorAppearance')return Object.keys(input.surfaces.cursorAppearance??{}).length+' custom cursor types';
 if(row.setting==='Box / Flex / Grid spacing props')return `Padding: ${input.surfaces.card.padding} · gap: ${input.surfaces.card.gap}`;
 return row.current.replace(/ → --ds-space-\d+ → /g,' · ');
}

interface Readings {values:Record<string,string>;tokens:Record<string,string>;viewport:string;document:'page'|'preview'}
const empty:Readings={values:{},tokens:{},viewport:'Waiting for specimen',document:'page'};
export function SurfaceReference({input,root,revision,roles}:{input:ReferenceInput;root:RefObject<HTMLElement|null>;revision:string;roles:Readonly<Record<string,string>>}){
 const id=useId(),model=useMemo(()=>buildSurfaceReference(input,roles as Readonly<Record<ColourRole,HexColour>>),[input,roles]),[readings,setReadings]=useState<Readings>(empty);
 useEffect(()=>{
  const host=root.current;if(!host)return;const outerView=host.ownerDocument.defaultView!;let pending=0,stopped=false,attempts=0;
  const read=()=>{
   if(stopped)return;const frame=host.querySelector<HTMLIFrameElement>('iframe[title="Layout viewport preview"]'),doc=frame?.contentDocument??host.ownerDocument,scope=frame?doc.querySelector('#layout-viewport-root'):host;
   const sample=scope?.querySelector<HTMLElement>('.surface-card-demo, .ds-panel-header');
   if(!sample){if(attempts++<30)pending=outerView.requestAnimationFrame(read);return;}
   const view=doc.defaultView!,values:Record<string,string>={},tokens:Record<string,string>={};
   for(const row of model.rows){const node=row.selector?scope?.querySelector<HTMLElement>(row.selector):null;if(!node||!row.property||!node.getClientRects().length)continue;if(row.property==='@neighbours'){const r=node.getBoundingClientRect(),before=node.previousElementSibling?.getBoundingClientRect(),after=node.nextElementSibling?.getBoundingClientRect();values[row.setting]=`${before?Math.round((r.top-before.bottom)*100)/100+'px':'no neighbour'} before; ${after?Math.round((after.top-r.bottom)*100)/100+'px':'no neighbour'} after`;}else{const value=view.getComputedStyle(node).getPropertyValue(row.property).trim();values[row.setting]=row.property==='cursor'&&value.includes('data:image/svg+xml')?'Generated SVG cursor; native fallback '+(value.match(/,\s*([\w-]+)$/)?.[1]??'available'):value;}}
   const probe=doc.createElement('span');probe.setAttribute('aria-hidden','true');probe.style.cssText='position:absolute;visibility:hidden;display:block;block-size:0;pointer-events:none;';sample.append(probe);
   for(const token of model.tokens){probe.style.inlineSize=`var(${token.token})`;tokens[token.token]=view.getComputedStyle(probe).inlineSize;}probe.remove();
   const next:Readings={values,tokens,viewport:`${view.innerWidth} × ${view.innerHeight} CSS px`,document:frame?'preview':'page'};
   setReadings(old=>JSON.stringify(old)===JSON.stringify(next)?old:next);
  };
  const schedule=()=>{outerView.cancelAnimationFrame(pending);attempts=0;pending=outerView.requestAnimationFrame(()=>{pending=outerView.requestAnimationFrame(read);});};
  host.addEventListener('load',schedule,true);outerView.addEventListener('resize',schedule);schedule();
  return ()=>{stopped=true;outerView.cancelAnimationFrame(pending);host.removeEventListener('load',schedule,true);outerView.removeEventListener('resize',schedule);};
 },[model,root,revision]);
 return <Surface as="section" tone="raised" className="surface-reference" aria-labelledby={id+'-title'} data-reference-section={input.section}>
  <Heading level={2} id={id+'-title'}>CSS reference — {model.title}</Heading>
  <Text>What you can change, the values allowed, and what this demo uses now. Open a setting’s technical details for its CSS and measured result.</Text>
  <ol className="surface-reference-settings" aria-label="Design settings and CSS mapping">
   {model.rows.map(row=>{const label=settingLabel(row.setting);return <li key={row.setting} data-reference-setting={row.setting}>
    <div className="surface-reference-setting-summary"><h3>{label}</h3><span className="surface-reference-value">{roles[row.current]&&<span className="surface-reference-value-swatch" aria-hidden="true" style={{backgroundColor:roles[row.current]}}/>}<span data-reference-current>{conciseValue(row,input)}</span></span></div>
    <p className="surface-reference-allowed"><strong>Allowed:</strong> {row.allowed}</p>
    <details className="surface-reference-technical"><summary aria-label={'Technical details for '+label}>Technical details</summary><p>{row.use}</p>
     <dl><div><dt>Setting / ownership</dt><dd><code>{row.setting}</code><br/>{row.scope??'Saved design setting'}</dd></div><div><dt>CSS / token mapping</dt><dd><code>{row.css}</code></dd></div><div><dt>Full draft value</dt><dd><code>{row.current}</code></dd></div>
      {row.property&&<div><dt>Measured in the demo</dt><dd data-reference-rendered><code>{readings.values[row.setting]||'Not rendered; open/show this specimen to inspect.'}</code></dd></div>}
     </dl>
    </details>
   </li>;})}
  </ol>
  {input.section==='spacing'&&<>
   <Heading level={3}>Spacing scale in this design</Heading>
   <p><code>step value = multiplier × {input.spacing.spaceUnit}rem × {input.spacing.scaling}</code>. A step number is an index, not a pixel count: step 5 currently uses multiplier {model.tokens[5]!.multiplier}, not 5.</p>
   <table className="surface-reference-scale"><caption>Emitted spacing tokens and measured CSS pixel values</caption><thead><tr><th scope="col">Step</th><th scope="col">Multiplier</th><th scope="col">Token / rem</th><th scope="col">Rendered CSS px</th></tr></thead><tbody>{model.tokens.map(t=><tr key={t.step} data-reference-step={t.step}><th scope="row">{t.step}</th><td>{t.multiplier}</td><td><code>{t.token}</code><br/><code>{t.rem}</code></td><td data-reference-token-px>{readings.tokens[t.token]??'Measuring…'}</td></tr>)}</tbody></table>
   <details><summary>Which spacing props use this scale?</summary><p>{model.spacingProps.map((name,i)=><span key={name}>{i>0?', ':''}<code>{name}</code></span>)}</p><p>Scalar steps apply at every width. Responsive objects require initial and may override at xs/sm/md/lg/xl/xxl. Padding/margin use logical axes; gap is between children. Divider before/after spacing compensates the Surface stack gap rather than doubling it.</p></details>
  </>}
  <details className="surface-reference-example"><summary>Code example</summary><p>Illustrative JSX/configuration, using the public design-system API inside the app’s existing providers. It does not add a new form or alter saved settings.</p><pre><code>{model.example}</code></pre></details>
  {input.section!=='spacing'&&<details><summary>Allowed palette roles and current theme values</summary><ul className="surface-reference-roles">{colourRoles.map(role=><li key={role}><span aria-hidden="true" style={{backgroundColor:roles[role]}}/><code>{role}</code><code>{roles[role]}</code></li>)}</ul><p>Save role identifiers, not the displayed resolved HEX. A registered role is not a guarantee that every freely chosen combination meets contrast.</p></details>}
  <details className="surface-reference-context"><summary>About these values and saving</summary><p>{model.explanation}</p><p>Measured in the {readings.document==='preview'?'simulated viewport document':'normal page'}: <strong data-testid="reference-viewport">{readings.viewport}</strong>. Measurements are unscaled CSS pixels, not physical display pixels. Only design-system-governed properties are listed.</p><p>Use Save in the secondary navigation to save changes to the selected design system, then Publish to make that saved version available to consumers. Instance props, open state, labels and inspection sizes remain app-owned; shared providers do not automatically restyle legacy elements.</p></details>
 </Surface>;
}
