import {useState} from 'react';
import {createRoot} from 'react-dom/client';
import {DesignProvider,DesignSettingsScope,ShadowScope,LayoutPrimitivesScope,SurfacesScope,FieldsScope,ActionsScope,Surface,SidePanel,Heading,Text,Quote,Code,Button,TextInput,SimpleSelect,SimpleSelectThumbnail,MultiSelectSimple,MultiSelectPanel,defaultFieldPolicy,defaultDropdownSettings,type SelectThumbnailSettings,type DesignSettings} from '@kanbien/design-system';
import {ColourScope} from '@kanbien/design-system/colour/react';
import settings from '../../../../../products/design-system-catalogue/design/design-one.settings.json';
import '@kanbien/design-system/styles.css';
import {ControlSizingScope,IconButton,TextArea,Checkbox,RadioGroup,Select,defaultControlSizingPolicy,defaultTextAreaSettings,type ControlSize,type ControlSizeSelection} from '@kanbien/design-system';
import {TopNav,SecondaryNav,defaultNavigationPolicy,defaultSurfacesPolicy,defaultNavigationSurfaces,type SecondaryNavAllocation} from '@kanbien/design-system';
import {Box,SpaceAllocation} from '@kanbien/design-system';
const baseline=settings as unknown as DesignSettings;
const registry={schema:'kanbien.runtime-design-registry/v1' as const,productId:'independent-consumer',defaultDesign:'sample',designs:[{id:'sample',label:'Sample'}]};
const picture='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="120" height="60"><rect width="120" height="60" fill="teal"/></svg>');
const thumbnailChoices=[{value:'studio',label:'Studio',description:'A shared workspace',thumbnail:picture},{value:'unavailable',label:'Unavailable',thumbnail:picture,disabled:true},{value:'team',label:'Team',thumbnail:'/missing-thumbnail.png'}];
function NavigationSizingExample(){
 const [top,setTop]=useState<ControlSizeSelection>('inherit'),[secondary,setSecondary]=useState<ControlSizeSelection>('inherit'),[custom,setCustom]=useState(false);
 const [strong,setStrong]=useState(false),[actionState,setActionState]=useState(0);
 const controlSizing=custom?{...defaultControlSizingPolicy,defaultSize:'large' as const,presets:{...defaultControlSizingPolicy.presets,large:{...defaultControlSizingPolicy.presets.large,height:3.5,fontSize:1.2}}}:defaultControlSizingPolicy;
 const settings:DesignSettings={...baseline,controlSizing,actions:strong?{...baseline.actions!,hoverEffects:{colour:true,underline:0,outline:0,shadow:8,movement:-4},pressedEffects:{colour:true,underline:0,outline:0,shadow:8,movement:4},unavailableDetails:{border:'solid',width:4}}:baseline.actions!,navigation:{...defaultNavigationPolicy,top:{controlSize:top},secondary:{...defaultNavigationPolicy.secondary,controlSize:secondary}}};
 const allocation:SecondaryNavAllocation={schema:'kanbien.space-allocation/v1',axis:'inline',slots:[
  {id:'menu',kind:'content',preferred:1,minimum:1,priority:1,control:'square'},
  {id:'theme',kind:'content',preferred:6,minimum:6,priority:1},{id:'spare',kind:'empty',preferred:8,minimum:0,priority:0},
  {id:'design',kind:'content',preferred:6,minimum:6,priority:1},{id:'save',kind:'content',preferred:1,minimum:1,priority:1,control:'square'},
  {id:'publish',kind:'content',preferred:2,minimum:2,priority:2,control:'fill'},
 ]};
 const options=[{value:'one',label:'One'},{value:'two',label:'Two'}];
 const surfaces={...defaultSurfacesPolicy,navigation:{...defaultNavigationSurfaces,primary:{...defaultNavigationSurfaces.primary,layout:{edge:'top' as const,movement:'flow' as const,reservation:'current' as const}}}};
 return <DesignSettingsScope settings={settings}><DesignProvider registry={registry}><LayoutPrimitivesScope><SurfacesScope policy={surfaces}><ActionsScope><FieldsScope settings="local" policy={{...defaultFieldPolicy,insetEdge:true}}>
  <Heading level={1}>Navigation sizing</Heading>
  {(['inherit','small','medium','large'] as const).map(size=><span key={size}><Button onClick={()=>setTop(size)}>Top {size}</Button><Button onClick={()=>setSecondary(size)}>Secondary {size}</Button></span>)}
  <Button onClick={()=>setCustom(!custom)}>Custom navigation foundation</Button>
  <Button onClick={()=>setStrong(!strong)}>Strong navigation effects</Button>
  <Button onClick={()=>setActionState((actionState+1)%3)}>Next navigation action state</Button>
  <TopNav id="sizing-top" label="Sizing top navigation" brand={{label:'Example workspace',href:'#home'}} items={Array.from({length:6},(_,i)=>({id:String(i),label:'Destination '+(i+1),href:'#destination-'+i}))} currentId="0" end={<Button id="nav-settings">Settings</Button>}/>
  <SecondaryNav label="Sizing secondary navigation" allocation={allocation} slots={{
   menu:<IconButton id="nav-menu" aria-label="Menu">≡</IconButton>,theme:<SimpleSelect id="nav-theme" label="Theme" presentation="inline" options={options}/>,
   design:<SimpleSelect id="nav-design" label="Design" presentation="inline" options={options}/>,save:<IconButton id="nav-save" aria-label="Save">+</IconButton>,publish:<Button id="nav-publish" disabled={actionState===1} loading={actionState===2}>Publish</Button>,
  }}/>
  <Box blockSize="50dvh"><SpaceAllocation label="Vertical allocation" policy={{schema:'kanbien.space-allocation/v1',axis:'block',unit:'control',gap:'controlGap',slots:[{id:'space',kind:'empty',preferred:22,minimum:0,priority:0},{id:'first',kind:'content',preferred:1,minimum:1,priority:1,control:'square'},{id:'last',kind:'content',preferred:1,minimum:1,priority:1,control:'square'}]}} slots={{first:<IconButton aria-label="Vertical first">A</IconButton>,last:<IconButton aria-label="Vertical last">B</IconButton>}}/></Box>
 </FieldsScope></ActionsScope></SurfacesScope></LayoutPrimitivesScope></DesignProvider></DesignSettingsScope>;
}
function ControlSizingExample(){
 const [size,setSize]=useState<ControlSize>('small'),[own,setOwn]=useState<ControlSizeSelection|undefined>(),[custom,setCustom]=useState(false);
 const options=[{value:'one',label:'One'},{value:'two',label:'Two'},{value:'off',label:'Unavailable',disabled:true}];
 const policy=custom?{...defaultControlSizingPolicy,presets:{...defaultControlSizingPolicy.presets,large:{...defaultControlSizingPolicy.presets.large,height:3.5,fontSize:1.2}}}:defaultControlSizingPolicy;
 return <DesignSettingsScope settings={null}><ControlSizingScope size={size} policy={policy}><ActionsScope><FieldsScope settings="local" policy={{...defaultFieldPolicy,insetEdge:true,textarea:{...defaultTextAreaSettings,grow:true}}}>
  <Heading level={1}>Shared control sizing</Heading>
  <Button onClick={()=>setSize('small')}>Use small</Button><Button onClick={()=>setSize('medium')}>Use medium</Button><Button onClick={()=>setSize('large')}>Use large</Button>
  <Button onClick={()=>setOwn(own===undefined?'large':undefined)}>Toggle own size</Button><Button onClick={()=>setCustom(!custom)}>Toggle custom foundation</Button>
  <form id="sizing-form" onSubmit={e=>e.preventDefault()}>
   <Button id="sized-button">Shared button</Button><IconButton id="sized-icon" aria-label="Shared icon"><svg viewBox="0 0 24 24"><path d="M2 12h20"/></svg></IconButton>
   <TextInput id="sized-text" label="Shared text" name="text" defaultValue="Retained text"/><TextArea id="sized-area" label="Shared notes" defaultValue={'One\nTwo\nThree\nFour\nFive'}/>
   <Checkbox id="sized-check" label="Shared check" name="checked"/><RadioGroup id="sized-radio" name="radio" label="Shared radios" options={options}/>
   <Select id="sized-native" label="Shared native" options={options}/><SimpleSelect id="sized-simple" label="Shared simple" presentation="inline" options={options}/>
   <SimpleSelectThumbnail id="sized-thumbnail" label="Shared thumbnail" options={options.map(o=>({...o,thumbnail:picture}))}/>
   <MultiSelectSimple id="sized-multi" label="Shared multi" name="multi" options={options}/><MultiSelectPanel id="sized-panel" label="Shared panel" name="panel" options={options}/>
   <TextInput id="own-input" label="Own input" controlSize={own} defaultValue="Keep own text"/>
   <FieldsScope settings="local" policy={{...defaultFieldPolicy,textarea:{...defaultTextAreaSettings,width:{unit:'characters',min:10,initial:20,max:30}}}}><TextArea id="character-area" label="Character width"/></FieldsScope>
   <Button id="own-button" size="medium">Explicit medium</Button><ControlSizingScope size="medium"><TextInput id="nested-input" label="Nested medium"/></ControlSizingScope>
   <FieldsScope settings="local" policy={{...defaultFieldPolicy,sizes:{minHeight:4,paddingBlock:.5}}}><TextInput id="numeric-input" label="Numeric override"/></FieldsScope>
  </form>
 </FieldsScope></ActionsScope></ControlSizingScope></DesignSettingsScope>;
}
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
createRoot(document.getElementById('root')!).render(new URLSearchParams(location.search).has('navigationSizing')?<NavigationSizingExample/>:new URLSearchParams(location.search).has('controlSizing')?<ControlSizingExample/>:<Example/>);
