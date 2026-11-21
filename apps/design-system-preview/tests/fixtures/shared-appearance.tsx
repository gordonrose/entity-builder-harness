import {useState} from 'react';
import {createRoot} from 'react-dom/client';
import {DesignProvider,DesignSettingsScope,ShadowScope,LayoutPrimitivesScope,SurfacesScope,FieldsScope,ActionsScope,Surface,SidePanel,Heading,Text,Quote,Code,Button,TextInput,SimpleSelect,SimpleSelectThumbnail,MultiSelectSimple,MultiSelectPanel,defaultFieldPolicy,defaultDropdownSettings,type SelectThumbnailSettings,type DesignSettings} from '@kanbien/design-system';
import {ColourScope} from '@kanbien/design-system/colour/react';
import settings from '../../../../products/design-system-catalogue/design/design-one.settings.json';
import '@kanbien/design-system/styles.css';
const baseline=settings as unknown as DesignSettings;
const registry={schema:'kanbien.runtime-design-registry/v1' as const,productId:'independent-consumer',defaultDesign:'sample',designs:[{id:'sample',label:'Sample'}]};
const picture='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="120" height="60"><rect width="120" height="60" fill="teal"/></svg>');
const thumbnailChoices=[{value:'studio',label:'Studio',description:'A shared workspace',thumbnail:picture},{value:'unavailable',label:'Unavailable',thumbnail:picture,disabled:true},{value:'team',label:'Team',thumbnail:'/missing-thumbnail.png'}];
function ThumbnailExample(){
 const [thumbnail,setThumbnail]=useState<SelectThumbnailSettings>({lines:1,shape:'square'});
 const [rowLines,setRowLines]=useState<1|2|3>(1);
 return <Surface><Heading level={2}>Independent thumbnail select</Heading>
  <label>Row lines<select value={rowLines} onChange={e=>setRowLines(Number(e.target.value) as 1|2|3)}>{[1,2,3].map(n=><option key={n}>{n}</option>)}</select></label>
  <label>Thumbnail lines<select value={thumbnail.lines} onChange={e=>setThumbnail({...thumbnail,lines:Number(e.target.value) as SelectThumbnailSettings['lines']})}>{[1,2,3].map(n=><option key={n}>{n}</option>)}</select></label>
  <label>Thumbnail shape<select value={thumbnail.shape} onChange={e=>setThumbnail({...thumbnail,shape:e.target.value as SelectThumbnailSettings['shape']})}><option>square</option><option>circle</option></select></label>
  <FieldsScope settings="local" policy={{...defaultFieldPolicy,labelPlacement:'replacement',floatingLabel:true,sizes:{controlText:1.25},dropdown:{...defaultDropdownSettings,thumbnail,rowLines}}}>
   <form id="thumbnail-form"><SimpleSelectThumbnail id="independent-thumbnail" label="Thumbnail workspace" name="workspace" options={thumbnailChoices}/></form>
   <SimpleSelect id="independent-plain" label="Plain workspace" options={thumbnailChoices.map(({thumbnail,...option})=>option)}/>
  </FieldsScope>
 </Surface>;
}
function Example(){
 const [theme,setTheme]=useState<'light'|'dark'|'desert'>('light'),[direction,setDirection]=useState<'ltr'|'rtl'>('ltr');
 return <DesignSettingsScope settings={baseline}><DesignProvider registry={registry}><ColourScope definition={baseline.colours!} theme={theme}><ShadowScope><LayoutPrimitivesScope><SurfacesScope><FieldsScope><main dir={direction}>
  <Heading level={1}>Independent appearance</Heading>
  <label>Theme<select value={theme} onChange={e=>setTheme(e.target.value as typeof theme)}>{['light','dark','desert'].map(v=><option key={v}>{v}</option>)}</select></label>
  <Button onClick={()=>setDirection(direction==='ltr'?'rtl':'ltr')}>Switch direction</Button>
  <Surface id="independent-card"><Heading level={2}>Shared card</Heading><Text>Content uses the selected design.</Text><TextInput label="Name" defaultValue="Retained content"/><Quote>A shared quotation.</Quote><Code block label="Shared code">{'const shared = true;'}</Code><ActionsScope settings="local" policy={{...baseline.actions,shadows:{rest:'contact',hover:'raised',pressed:'inset'}}}><Button>Shared action</Button></ActionsScope></Surface>
  {new URLSearchParams(location.search).has('thumbnail')&&<ThumbnailExample/>}
  {new URLSearchParams(location.search).has('multi')&&<Surface><Heading level={2}>Independent multi-select</Heading><FieldsScope settings="local" policy={{...defaultFieldPolicy,dropdown:{...defaultDropdownSettings,search:true,multiSelect:{selectedFirst:true,separateSelected:true}}}}><form id="multi-form" onSubmit={event=>event.preventDefault()}><MultiSelectSimple id="independent-multi" label="Workspaces" name="workspaces" options={thumbnailChoices.map(({thumbnail,...option})=>option)} required/><MultiSelectPanel id="independent-multi-panel" label="Panel workspaces" name="panelWorkspaces" options={thumbnailChoices.map(({thumbnail,...option})=>option)} defaultValue={['studio']}/><Button type="submit">Submit choices</Button><Button type="reset">Reset choices</Button></form></FieldsScope></Surface>}
  <SidePanel open title="Shared properties" onOpenChange={()=>{}}><Text>Shared panel content.</Text></SidePanel>
 </main></FieldsScope></SurfacesScope></LayoutPrimitivesScope></ShadowScope></ColourScope></DesignProvider></DesignSettingsScope>;
}
createRoot(document.getElementById('root')!).render(<Example/>);
