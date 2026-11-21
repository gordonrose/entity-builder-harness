import {useEffect, useMemo, useRef, useState, type CSSProperties,type ReactNode} from 'react';
import {ApplicationShell, DesignProvider, Surface, Button, IconButton, ActionsScope, FieldsScope, TextInput, TextArea, SimpleSelect, SimpleSelectThumbnail, MultiSelectSimple, MultiSelectPanel, defaultTextAreaSettings, FieldGrid, FieldBox, Heading, validateFields, defineDesignRegistry, useDesignSettings, validateShellLayout, type FieldPolicy} from '@kanbien/design-system';
import {ColourScope} from '@kanbien/design-system/colour/react';
import {browserSession, loadSessionColours, sessionColourDefinition, validateSessionColours} from '../colour-session';
import {usePreviewDesign} from '../colour/usePreviewDesign';
import {PreviewNavigation} from '../inspection/PreviewNavigation';
import {PreviewDocumentScrollbar} from '../inspection/PreviewDocumentScrollbar';
import {usePreviewFields} from '../inspection/usePreviewFields';
import {usePreviewActions} from '../inspection/usePreviewActions';
import {FieldGlobalSettings,controlStateLabels,fieldGlobalSections,type FieldGlobalSection} from '../inspection/FieldGlobalSettings';
import {FieldElementSettings} from '../inspection/FieldElementSettings';
import {LayoutViewport} from '../inspection/LayoutViewport';
import {ViewportSettings,type ViewportState} from '../inspection/ViewportSettings';
import {LayoutPrimitivesScope,SurfacesScope,resolveSurfaceColours,surfaceToneRoles} from '@kanbien/design-system';
import {usePreviewLayoutPrimitives} from '../inspection/usePreviewLayoutPrimitives';
import {usePreviewSurfaces} from '../inspection/usePreviewSurfaces';
import {resolveRuntimeColours} from '@kanbien/design-system/colour';
import {loadSessionTypography,resolveTypographyFonts} from '../typography-session';
import {previewSaveScope} from '../saved-design-events';
import {typographyExperimentStyles} from '../typography/font-choices';
import type {ColourTheme} from '@kanbien/design-system/colour';
import './showcase.css';
import './controls.css';

// Preview chrome uses the same closed shell contract as Layout Foundations.
const elementSections=[['textField','Text Field'],['textArea','Text Area'],['simpleSelect','Simple Select'],['simpleSelectThumbnail','Simple Select — Thumbnail'],['multiSelectSimple','Multi-select: Simple'],['multiSelectPanel','Multi-select: Panel']] as const;
type FormSection=FieldGlobalSection|typeof elementSections[number][0];
const selectOptions=[{value:'starter',label:'Starter',description:'A small beginning'},{value:'studio',label:'Studio',description:'For individual projects'},{value:'team',label:'Team',description:'Work together'},{value:'enterprise',label:'Enterprise',description:'Currently unavailable',disabled:true},{value:'education',label:'Education'},{value:'community',label:'Community'}];
const controlsShell=validateShellLayout({
  schema:'kanbien.shell-layout/v4',
  bars:{'title-bar':null,'sub-navigation':null,'bottom-navigation':null,footer:null},
  sides:{
    'toolbar-start':null,'toolbar-end':null,
    'navigation-start':{side:'start',mode:'reflow',width:'sixth'},
    'navigation-end':null,
    'primary-panel':{side:'end',mode:'reflow',width:'quarter'},
    'secondary-panel':null,'tertiary-panel':null,
  },
  panelOrder:['primary-panel','secondary-panel','tertiary-panel'],
  mainMinimum:'24rem',sideMinimum:'6rem',
});

export function ControlsPage() {
  const requestedSection=new URLSearchParams(window.location.search).get('section');
  const initialSection=[...elementSections,...fieldGlobalSections].some(([key])=>key===requestedSection)?requestedSection as FormSection:undefined;
  const [panelOpen,setPanelOpen]=useState(initialSection!==undefined);
  const [section,setSection]=useState<FormSection>(initialSection??'textField');
  const globalSection=fieldGlobalSections.some(([key])=>key===section);
  const isMulti=section==='multiSelectSimple'||section==='multiSelectPanel';
  const isSelect=section==='simpleSelect'||section==='simpleSelectThumbnail'||isMulti;
  const sectionTitle=[...elementSections,...fieldGlobalSections].find(([key])=>key===section)![1];
  const openSection=(value:FormSection)=>{setSection(value);setPanelOpen(true);const url=new URL(window.location.href);url.searchParams.set('section',value);window.history.replaceState(null,'',url.pathname+url.search+url.hash);};
  const sectionLink=(value:FormSection,title:string)=><a key={value} className="ds-menu-link" href={'/forms?section='+value} aria-current={section===value?'page':undefined} onClick={event=>{if(event.button===0&&!event.metaKey&&!event.ctrlKey&&!event.shiftKey&&!event.altKey){event.preventDefault();openSection(value);}}}>{title}</a>;
  const [showClickFocus,setShowClickFocus]=useState(false);
  const [keyboardFocus,setKeyboardFocus]=useState(true);
  const editButton=useRef<HTMLButtonElement>(null);
  const closeButton=useRef<HTMLButtonElement>(null);
  useEffect(()=>{if(panelOpen)closeButton.current?.focus();},[panelOpen]);
  const closePanel=()=>{setPanelOpen(false);editButton.current?.focus();};
  const {registry,design,selectDesign,template}=usePreviewDesign();
  const fields=usePreviewFields(),actions=usePreviewActions(registry.productId,design);
  const spacing=usePreviewLayoutPrimitives(),surfaces=usePreviewSurfaces();
  const settings=useDesignSettings();
  const saveScope=previewSaveScope(settings);
  const savedColours=useMemo(()=>loadSessionColours(browserSession(),registry.productId,design,saveScope),[registry.productId,design,saveScope]);
  const colours=useMemo(()=>
    (savedColours.value?sessionColourDefinition(savedColours.value):null)
    ??settings?.settings.colours
    ??template?.colours
    ??sessionColourDefinition(validateSessionColours({
      schema:'kanbien.preview-colours/v1',productId:registry.productId,designId:design,
      primary:'#EB7E00',secondary:'#D4EAFF',accent:'#002E51',theme:'light',
      treatments:{light:{},dark:{},desert:{}},
    },registry.productId,design)),
  [settings,savedColours.value,registry.productId,design,template]);
  const [draft,setDraft]=useState<{identity:string;policy:FieldPolicy}|null>(null);
  const policy=draft?.identity===fields.identity?draft.policy:fields.policy;
  const previewPolicy:FieldPolicy={...policy,elements:{...policy.elements,textarea:{...policy.elements?.textarea,textarea:policy.elements?.textarea?.textarea??policy.textarea??defaultTextAreaSettings}}};
  const edit=(value:FieldPolicy)=>setDraft({identity:fields.identity,policy:validateFields(value)});
  useEffect(()=>setDraft(null),[fields.identity]);
  const [sampleCount,setSampleCount]=useState(1),[outlines,setOutlines]=useState(false),[override,setOverride]=useState(false);
  const [state,setState]=useState('default'),[label,setLabel]=useState('Text'),[placeholder,setPlaceholder]=useState('A considered beginning');
  const [helper,setHelper]=useState('Choose a clear and recognisable name.'),[error,setError]=useState('Enter a name before continuing.');
  const [values,setValues]=useState<string[]>(Array(24).fill(''));
  const [selectedValues,setSelectedValues]=useState<string[]>(Array(24).fill(''));
  const [multipleValues,setMultipleValues]=useState<readonly string[][]>(Array.from({length:24},()=>[]));
  const [direction,setDirection]=useState<'ltr'|'rtl'>('ltr'),[theme,setTheme]=useState<ColourTheme|undefined>(undefined);
  const [viewport,setViewport]=useState<ViewportState>({enabled:false,width:1280,height:800});
  const [showStates,setShowStates]=useState(false);
  const roles=useMemo(()=>resolveRuntimeColours(colours,theme??colours.selection.theme).roles,[colours,theme]);
  const thumbnailOptions=useMemo(()=>selectOptions.map((option,index)=>({...option,thumbnail:'data:image/svg+xml,'+encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect width="96" height="96" fill="'+roles['surface.section']+'"/><circle cx="'+(24+index*8)+'" cy="30" r="20" fill="'+roles['accent.background']+'"/><path d="M0 96V72L'+(20+index*10)+' 38 96 76V96Z" fill="'+roles['action.primary.background']+'"/></svg>'
  )})),[roles]);
  const receiver=useMemo(()=>resolveSurfaceColours(surfaces.policy.card,surfaceToneRoles[surfaces.policy.card.tone],roles).paint.hex,[surfaces.policy.card,roles]);
  const typography=useMemo(()=>loadSessionTypography(browserSession(),registry.productId,design,saveScope).value,[registry.productId,design,saveScope]);
  const applySessionType=!!typography;
  const typeStyles=useMemo(()=>typographyExperimentStyles(applySessionType?resolveTypographyFonts(typography!):{}),[applySessionType,typography]);
  const save=()=>{if(fields.save(previewPolicy))setDraft(null);};
  const specimen=(i:number,appearance=state,gallery=false)=>{
    const common={label:(label.trim()||'Text')+(!gallery&&i?' '+(i+1):''),helperText:helper.trim()?helper:undefined,error:appearance==='error'||appearance==='invalid'?(error.trim()||'Check this value before continuing.'):undefined,disabled:appearance==='disabled',readOnly:appearance==='readOnly'};
    const key=gallery?'controls-state-'+appearance:section==='textArea'?'controls-textarea'+(i?'-'+i:''):isSelect?'controls-select'+(i?'-'+i:''):i?'controls-input-'+i:'controls-input';
    const selectionProps={...common,id:key,name:'selection-'+i,value:gallery?'studio':selectedValues[i]??'',onValueChange:(value:string)=>setSelectedValues(selectedValues.map((v,j)=>j===i?value:v)),placeholder:placeholder||'Choose an option'};
    if(isMulti){const Control=section==='multiSelectPanel'?MultiSelectPanel:MultiSelectSimple;return <Control {...common} id={key} name={'selection-'+i} value={gallery?['studio']:multipleValues[i]??[]} onValueChange={value=>{if(!gallery)setMultipleValues(multipleValues.map((v,j)=>j===i?[...value]:v));}} placeholder={placeholder||'Choose options'} options={selectOptions}/>;}
    if(section==='simpleSelectThumbnail')return <SimpleSelectThumbnail {...selectionProps} options={thumbnailOptions}/>;
    if(section==='simpleSelect')return <SimpleSelect {...selectionProps} options={selectOptions}/>;
    const editable={...common,id:key,name:'text-'+i,placeholder,value:gallery?undefined:values[i],onChange:(e:React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement>)=>{if(!gallery)setValues(values.map((v,j)=>j===i?e.target.value:v));}};
    return section==='textArea'?<TextArea {...editable}/>:<TextInput {...editable}/>;
  };
  const inspect=(content:ReactNode)=>!viewport.enabled?content:<LayoutViewport width={viewport.width} height={viewport.height}>
    <DesignProvider registry={registry} design={design} settingsTypography={!applySessionType}>
      <div style={typeStyles as CSSProperties}><ColourScope definition={colours} theme={theme??colours.selection.theme} settings="local" dir={direction} className="controls-viewport-scope" data-controls-focus={showClickFocus||keyboardFocus?'visible':'hidden'}>
        <LayoutPrimitivesScope policy={spacing.policy}><SurfacesScope policy={surfaces.policy}><ActionsScope policy={actions.policy} settings="local">
          <main className="controls-viewport-page ds-scrollbar--major" aria-label="Forms preview page"><PreviewDocumentScrollbar/>{content}</main>
        </ActionsScope></SurfacesScope></LayoutPrimitivesScope>
      </ColourScope></div>
    </DesignProvider>
  </LayoutViewport>;
  const savedShells=settings?.settings.shells??registry.designs.find(d=>d.id===design)?.shells??{};
  const scoped=useMemo(()=>defineDesignRegistry({
    ...registry,schema:'kanbien.runtime-design-registry/v3',
    designs:registry.designs.map(d=>({...d,regions:d.regions??{},shells:{...d.shells,'controls-demo':validateShellLayout({
      ...controlsShell,sides:{...controlsShell.sides,'primary-panel':panelOpen?controlsShell.sides['primary-panel']:null},
    })}})),
  }),[registry,panelOpen]);
  return <ColourScope definition={colours} theme={theme??colours.selection.theme} settings="local" dir={direction} className="showcase-workbench showcase-workbench--closed controls-workbench"
    data-controls-focus={showClickFocus||keyboardFocus?'visible':'hidden'}
    onPointerDownCapture={()=>setKeyboardFocus(false)}
    onKeyDownCapture={event=>{if(event.key==='Tab')setKeyboardFocus(true);}}
    onBlurCapture={event=>{if(event.relatedTarget===null)setKeyboardFocus(true);}}>
    <ActionsScope policy={actions.policy} settings="local" className="controls-action-scope">
    <PreviewDocumentScrollbar/>
    <a className="showcase-skip" href="#controls-content">Skip to forms</a>
    <header className="showcase-header">
      <strong>Design catalogue · Forms</strong>
      <PreviewNavigation/>
    </header>
    <main className="showcase-main controls-layout ds-scrollbar--major" aria-label="Forms" data-ds-shells={JSON.stringify(savedShells)}>
      <DesignProvider registry={scoped} design={design} settingsTypography={!applySessionType} data-ds-calibration={applySessionType?typography!.pairing:undefined} className="controls-layout-scope">
        <div style={typeStyles as CSSProperties} className="controls-type-scope">
        <ApplicationShell shell="controls-demo" slots={{
          'navigation-start':{label:'Forms menu',content:<>
            <Surface as="nav" variant="menu" tone="raised" className="preview-menu ds-type ds-type--paragraph" aria-label="Form settings and elements">
              <div className="preview-menu-group">
                <Heading level={4}>Global form settings</Heading>
                {fieldGlobalSections.map(([key,title])=>sectionLink(key,title))}
              </div>
              <div className="preview-menu-group">
                <Heading level={4}>Form elements</Heading>
                {elementSections.map(([key,title])=>sectionLink(key,title))}
              </div>
            </Surface>
            <details className="controls-inspection"><summary>Design and inspection</summary>
              <label>Design system<select aria-label="Design system" value={design} onChange={e=>selectDesign(e.target.value)}>{registry.designs.map(d=><option key={d.id} value={d.id}>{d.label}</option>)}</select></label>
              <label>Theme<select aria-label="Theme" value={theme??colours.selection.theme} onChange={e=>setTheme(e.target.value as ColourTheme)}><option value="light">Default</option><option value="dark">Dark</option><option value="desert">Desert</option></select></label>
              <label>Reading direction<select aria-label="Reading direction" value={direction} onChange={e=>setDirection(e.target.value as 'ltr'|'rtl')}><option value="ltr">LTR</option><option value="rtl">RTL</option></select></label>
              <label>Specimen state<select aria-label="Specimen state" value={state} onChange={e=>setState(e.target.value)}><option value="default">Default</option><option value="error">Error</option><option value="disabled">Unavailable</option><option value="readOnly">Read only</option></select></label>
              <details><summary>Viewport</summary><ViewportSettings viewport={viewport} change={setViewport}/></details>
              <label>Sample fields<input aria-label="Sample fields" type="number" min="1" max="24" value={sampleCount} onChange={e=>{const n=e.target.valueAsNumber;if(Number.isInteger(n)&&n>=1&&n<=24)setSampleCount(n);}}/></label>
              <label className="controls-check"><input type="checkbox" checked={outlines} onChange={e=>setOutlines(e.target.checked)}/>Show field box outlines</label>
              <label className="controls-check"><input type="checkbox" checked={override} onChange={e=>setOverride(e.target.checked)}/>Last sample uses full-width override</label>
              <label className="controls-focus-toggle"><input type="checkbox" checked={showClickFocus} onChange={event=>setShowClickFocus(event.target.checked)} aria-description="Keyboard focus remains visible when this is off."/>Show focus rings on click</label>
              <p>Samples, outlines, text and state are inspection only. Narrow containers stack fields at full width.</p>
            </details>
          </>},
          main:{label:'Input workspace',content:<div id="controls-content" className="controls-main" tabIndex={-1}>
            <Heading level={1}>Forms</Heading>
            {inspect(<><Surface as="section" className="controls-card" aria-labelledby="text-field-heading">
              <Heading level={2} id="text-field-heading">{sectionTitle}</Heading>
              {globalSection&&<p>Text field example · these rules apply to all form controls.</p>}
              <FieldsScope policy={previewPolicy} settings="local" className="controls-field-scope">
                <FieldGrid outlines={outlines} aria-label={globalSection?'Text field samples':sectionTitle+' samples'}>
                  {Array.from({length:sampleCount},(_,i)=><FieldBox key={i} kind={section==='textArea'?'textarea':isSelect?'select':'text'} {...(override&&i===sampleCount-1?{span:24}:{} )}>
                    {specimen(i)}
                  </FieldBox>)}
                </FieldGrid>
              </FieldsScope>
              <Button ref={editButton} variant="secondary" className="controls-edit" aria-expanded={panelOpen} aria-controls={viewport.enabled?undefined:'controls-properties-panel'} onClick={()=>openSection(section)}>Edit</Button>
            </Surface>
            <Surface as="section" className="controls-states" aria-label={(globalSection?'Text field':sectionTitle)+' states'}>
              <details onToggle={e=>setShowStates(e.currentTarget.open)}><summary>All states — {globalSection?'text field':sectionTitle.toLowerCase()}</summary>
                <p>Appearance samples of the same shared field. Hover, focus-indicator and active/editing samples show their paint without moving keyboard focus. Disabled and error use native semantics.</p>
                {showStates&&<FieldsScope policy={previewPolicy} settings="local"><FieldGrid aria-label={(globalSection?'Text field':sectionTitle)+' state gallery'}>{controlStateLabels.map(([key,title])=><FieldBox key={key} kind={section==='textArea'?'textarea':isSelect?'select':'text'} data-field-preview-state={key}>
                  <p className="controls-state-label">{title}</p>
                  {specimen(0,key,true)}
                </FieldBox>)}</FieldGrid></FieldsScope>}
              </details>
            </Surface></>)}
            {savedColours.notice&&<p role="status">{savedColours.notice}</p>}
          </div>},
          'primary-panel':{label:'Properties panel',content:<div id="controls-properties-panel">
            <div className="controls-panel-header"><h2>{sectionTitle}</h2><IconButton ref={closeButton} variant="secondary" aria-label="Close properties panel" onClick={closePanel}>×</IconButton></div>
            <p>Element class <code>ds-field__control</code><br/>Container class <code>ds-field-box</code></p>
            {section!=='textField'&&<>
              <div className="controls-save-actions"><Button variant="secondary" onClick={save}>Save to design</Button><Button variant="quiet" onClick={()=>setDraft(null)}>Reset draft</Button></div>
              <p role="status" aria-label="Field save status">{fields.notice}</p>
              {globalSection?<FieldGlobalSettings section={section as FieldGlobalSection} policy={policy} change={edit} roles={roles} receiver={receiver}/>:<FieldElementSettings kind={section as 'textArea'|'simpleSelect'|'simpleSelectThumbnail'|'multiSelectSimple'|'multiSelectPanel'} policy={policy} change={edit} roles={roles}/>}
            </>}
            {!globalSection&&<section aria-label={sectionTitle+' content'}>
              <p>Change the sample wording here. Shared appearance is set from the Global form settings menu. Sample text is not saved to the design system.</p>
              <label>Label text<input aria-label="Label text" value={label} onChange={e=>setLabel(e.target.value)}/></label>
              <label>Placeholder text<input aria-label="Placeholder text" value={placeholder} onChange={e=>setPlaceholder(e.target.value)}/></label>
              {!isSelect&&<label>Entered text<textarea aria-label="Entered text" value={values[0]} onChange={e=>setValues(values.map((v,i)=>i===0?e.target.value:v))}/></label>}
              <label>Helper text<textarea aria-label="Helper text" value={helper} onChange={e=>setHelper(e.target.value)}/></label>
              <label>Error text<textarea aria-label="Error text" value={error} onChange={e=>setError(e.target.value)}/></label>
              <p>Labels, instructions and errors wrap; they are never truncated. Use Design and inspection to try native states.</p>
            </section>}
          </div>},
        }}/>
        </div>
      </DesignProvider>
    </main>
    </ActionsScope>
  </ColourScope>;
}
