import {createContext, useContext, useMemo, useRef, useState, type ComponentProps, type CSSProperties, type Dispatch, type ReactElement, type ReactNode, type SetStateAction} from 'react';
import {DesignProvider, Surface, Button, ActionTarget, ActionsScope, FieldsScope, Checkbox, Flex, TextInput, TextArea, SimpleSelect, SimpleSelectThumbnail, Slider, MultiSelectSimple, MultiSelectPanel, defaultTextAreaSettings, FieldGrid, FieldBox, Heading, validateFields, useDesignSettings, type FieldPolicy} from '@kanbien/design-system';
import {ColourScope} from '@kanbien/design-system/colour/react';
import {browserSession, loadSessionColours, sessionColourDefinition, validateSessionColours} from '../colour-session';
import {usePreviewDesign} from '../colour/usePreviewDesign';
import {AuthoringPageLayout} from '../authoring/AuthoringPageLayout';
import {usePreviewTheme} from '../authoring/PreviewTheme';
import {MenuSection,Link} from '@kanbien/design-system';
import {PreviewDocumentScrollbar} from '../inspection/PreviewDocumentScrollbar';
import {usePreviewFields} from '../inspection/usePreviewFields';
import {usePreviewActions} from '../inspection/usePreviewActions';
import {FieldGlobalSettings,controlStateLabels,fieldGlobalSections,type FieldGlobalSection} from '../inspection/FieldGlobalSettings';
import {FieldElementSettings} from '../inspection/FieldElementSettings';
import {CheckboxSettings} from '../inspection/CheckboxSettings';
import {SliderSettings} from '../inspection/SliderSettings';
import {TextFieldSettings} from '../inspection/TextFieldSettings';
import {catalogueInputTime,useCataloguePerformance} from '../inspection/FrontendPerformance';
import type {TextFieldScope} from '../inspection/text-field-declarations';
import {LayoutViewport} from '../inspection/LayoutViewport';
import {ViewportSettings,type ViewportState} from '../inspection/ViewportSettings';
import {LayoutPrimitivesScope,SurfacesScope,resolveSurfaceColours,surfaceToneRoles} from '@kanbien/design-system';
import {usePreviewLayoutPrimitives} from '../inspection/usePreviewLayoutPrimitives';
import {usePreviewSurfaces} from '../inspection/usePreviewSurfaces';
import {resolveRuntimeColours} from '@kanbien/design-system/colour';
import {loadSessionTypography,resolveTypographyFonts} from '../typography-session';
import {previewSaveScope} from '../saved-design-events';
import {typographyExperimentStyles} from '../typography/font-choices';
import './controls.css';

const elementSections=[['textField','Text Field'],['textArea','Text Area'],['checkbox','Checkbox'],['simpleSelect','Simple Select'],['simpleSelectThumbnail','Simple Select — Thumbnail'],['multiSelectSimple','Multi-select: Simple'],['multiSelectPanel','Multi-select: Panel'],['slider','Slider']] as const;
type FormSection=FieldGlobalSection|typeof elementSections[number][0];
const selectOptions=[{value:'starter',label:'Starter',description:'A small beginning'},{value:'studio',label:'Studio',description:'For individual projects'},{value:'team',label:'Team',description:'Work together'},{value:'enterprise',label:'Enterprise',description:'Currently unavailable',disabled:true},{value:'education',label:'Education'},{value:'community',label:'Community'}];
type CheckboxSelection='unchecked'|'checked'|'mixed';
const CheckboxSamplesContext=createContext<readonly [CheckboxSelection[],Dispatch<SetStateAction<CheckboxSelection[]>>]|null>(null);
const MultiSelectSamplesContext=createContext<readonly [readonly string[][],Dispatch<SetStateAction<readonly string[][]>>]|null>(null);
const sliderLevels=[{value:1,label:'Poor'},{value:2,label:'Fair'},{value:3,label:'Good'},{value:4,label:'Very good'},{value:5,label:'Excellent'}];
const sliderStates=[['rest','Default'],['invalid','Error'],['disabled','Disabled']] as const;
const checkboxSelections=[{value:'unchecked',label:'Unchecked'},{value:'checked',label:'Checked'},{value:'mixed',label:'Mixed — partially selected'}];
function FormSamplesState({children}:{children:ReactNode}){
  const selection=useState<CheckboxSelection[]>(Array(24).fill('unchecked'));
  const multiple=useState<readonly string[][]>(Array.from({length:24},()=>[]));
  return <CheckboxSamplesContext.Provider value={selection}><MultiSelectSamplesContext.Provider value={multiple}>{children}</MultiSelectSamplesContext.Provider></CheckboxSamplesContext.Provider>;
}
function CheckboxSample({index,...props}:Omit<ComponentProps<typeof Checkbox>,'checked'|'indeterminate'|'onChange'>&{index:number}){
  const [values,setValues]=useContext(CheckboxSamplesContext)!;
  return <Checkbox {...props} checked={values[index]==='checked'} indeterminate={values[index]==='mixed'} onChange={event=>{
    const checked=event.currentTarget.checked;
    setValues(previous=>previous.map((value,i)=>i===index?(checked?'checked':'unchecked'):value));
  }}/>;
}
function CheckboxSampleSelection(){
  const [values,setValues]=useContext(CheckboxSamplesContext)!;
  return <SimpleSelect label="Sample selection" value={values[0]??'unchecked'} options={checkboxSelections} onValueChange={value=>setValues(previous=>previous.map(()=>value as CheckboxSelection))}/>;
}
function MultiSelectSample({index,panel,...props}:Omit<ComponentProps<typeof MultiSelectSimple>,'value'|'defaultValue'|'onValueChange'>&{index:number;panel:boolean}){
  const [values,setValues]=useContext(MultiSelectSamplesContext)!;
  const Control=panel?MultiSelectPanel:MultiSelectSimple;
  return <Control {...props} value={values[index]??[]} onValueChange={selected=>setValues(previous=>previous.map((value,i)=>i===index?[...selected]:value))}/>;
}
function ControlsColourScope({showClickFocus,...props}:ComponentProps<typeof ColourScope>&{showClickFocus:boolean}){
  const [keyboardFocus,setKeyboardFocus]=useState(true);
  return <ColourScope {...props} data-controls-focus={showClickFocus||keyboardFocus?'visible':'hidden'} onPointerDownCapture={()=>setKeyboardFocus(false)} onKeyDownCapture={event=>{if(event.key==='Tab')setKeyboardFocus(true);}} onBlurCapture={event=>{if(event.relatedTarget===null)setKeyboardFocus(true);}}/>;
}
export function ControlsPage() {
  return <FormSamplesState><ControlsWorkbench/></FormSamplesState>;
}
function ControlsWorkbench() {
  const performance=useCataloguePerformance();
  const requestedSection=new URLSearchParams(window.location.search).get('section');
  const initialSection=[...elementSections,...fieldGlobalSections].some(([key])=>key===requestedSection)?requestedSection as FormSection:undefined;
  const [panelOpen,setPanelOpen]=useState(initialSection!==undefined);
  const [textFieldInspection,setTextFieldInspection]=useState<TextFieldScope>();
  const [section,setSection]=useState<FormSection>(initialSection??'textField');
  const globalSection=fieldGlobalSections.some(([key])=>key===section);
  const isCheckbox=section==='checkbox';
  const isSlider=section==='slider';
  const galleryStates=isSlider?sliderStates:isCheckbox?[['rest','Unchecked'],['checked','Checked'],['mixed','Mixed — partially selected'],['hover','Hover'],['focus','Focus'],['invalid','Error'],['disabled','Disabled']] as const:controlStateLabels;
  const isMulti=section==='multiSelectSimple'||section==='multiSelectPanel';
  const isSelect=section==='simpleSelect'||section==='simpleSelectThumbnail'||isMulti;
  const fieldKind=isCheckbox?'checkbox':isSlider?'slider':section==='textArea'?'textarea':isSelect?'select':'text';
  const sectionTitle=[...elementSections,...fieldGlobalSections].find(([key])=>key===section)![1];
  const openSection=(value:FormSection,startedAt?:number|null)=>{if(startedAt!==undefined&&(!panelOpen||value!==section))performance?.start('settings.open',startedAt,'controls:'+value);setSection(value);setPanelOpen(true);const url=new URL(window.location.href);url.searchParams.set('section',value);window.history.replaceState(null,'',url.pathname+url.search+url.hash);};
  const sectionLink=(value:FormSection,title:string)=><Link key={value} className="ds-menu-link" href={'/forms?section='+value} aria-current={section===value?'page':undefined} onClick={event=>{if(event.button===0&&!event.metaKey&&!event.ctrlKey&&!event.shiftKey&&!event.altKey){event.preventDefault();openSection(value,catalogueInputTime(event));}}}>{title}</Link>;
  const [showClickFocus,setShowClickFocus]=useState(false);
  const settingsTrigger=useRef<HTMLElement>(null);
  const inspectFieldBox=(container:ReactElement,title:string,appearance?:TextFieldScope['state'])=>section!=='textField'?container:<ActionTarget key={container.key} asChild label={'Edit Text Field'+(title?' — '+title:'')} aria-controls={viewport.enabled?undefined:'controls-settings'} aria-expanded={panelOpen} onActivate={trigger=>{settingsTrigger.current=trigger;if(appearance)setTextFieldInspection({group:appearance==='rest'?'Background and borders':'Interaction states',state:appearance});openSection('textField');}}>{container}</ActionTarget>;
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
  const policy=fields.policy;
  const previewPolicy=useMemo<FieldPolicy>(()=>({...policy,elements:{...policy.elements,textarea:{...policy.elements?.textarea,textarea:policy.elements?.textarea?.textarea??policy.textarea??defaultTextAreaSettings}}}),[policy]);
  const edit=(value:FieldPolicy)=>{fields.save(validateFields(value));};
  const [sampleCount,setSampleCount]=useState(1),[outlines,setOutlines]=useState(false),[override,setOverride]=useState(false);
  const [state,setState]=useState('default'),[label,setLabel]=useState('Text'),[placeholder,setPlaceholder]=useState('A considered beginning');
  const [helper,setHelper]=useState('Choose a clear and recognisable name.'),[error,setError]=useState('Enter a name before continuing.');
  const [values,setValues]=useState<string[]>(Array(24).fill(''));
  const [selectedValues,setSelectedValues]=useState<string[]>(Array(24).fill(''));
  const [sliderValues,setSliderValues]=useState<number[]>(Array.from({length:24},(_,i)=>i%2?40:3));
  const [direction,setDirection]=useState<'ltr'|'rtl'>('ltr');
  const {theme}=usePreviewTheme();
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
  const specimen=(i:number,appearance=state,gallery=false)=>{
    const common={label:(label.trim()||'Text')+(!gallery&&i?' '+(i+1):''),helperText:helper.trim()?helper:undefined,error:appearance==='error'||appearance==='invalid'?(error.trim()||'Check this value before continuing.'):undefined,disabled:appearance==='disabled',readOnly:appearance==='readOnly'};
    const key=gallery?'controls-state-'+appearance:section==='textArea'?'controls-textarea'+(i?'-'+i:''):isSelect?'controls-select'+(i?'-'+i:''):i?'controls-input-'+i:'controls-input';
    if(isSlider){
      const {readOnly,...range}=common,smooth=i%2===1;
      const sample=smooth?{min:0,max:100,formatValue:(v:number)=>Math.round(v)+'%'}:{min:1,max:5,step:1,marks:sliderLevels};
      return <Slider {...range} {...sample} id={key} name={'slider-'+i} value={gallery?(smooth?40:3):sliderValues[i]??(smooth?40:3)} onValueChange={value=>{if(!gallery)setSliderValues(previous=>previous.map((v,j)=>j===i?value:v));}}/>;
    }
    if(isCheckbox){
      const {readOnly,...choice}=common;
      return gallery?<Checkbox {...choice} id={'checkbox-state-'+appearance} name={'checkbox-'+i} checked={appearance==='checked'} indeterminate={appearance==='mixed'} onChange={()=>{}}/>:<CheckboxSample {...choice} index={i} id={'checkbox-sample-'+i} name={'checkbox-'+i}/>;
    }
    const selectionProps={...common,id:key,name:'selection-'+i,value:gallery?'studio':selectedValues[i]??'',onValueChange:(value:string)=>setSelectedValues(selectedValues.map((v,j)=>j===i?value:v)),placeholder:placeholder||'Choose an option'};
    if(isMulti){const Control=section==='multiSelectPanel'?MultiSelectPanel:MultiSelectSimple;return gallery?<Control {...common} id={key} name={'selection-'+i} value={['studio']} onValueChange={()=>{}} placeholder={placeholder||'Choose options'} options={selectOptions}/>:<MultiSelectSample {...common} index={i} panel={section==='multiSelectPanel'} id={key} name={'selection-'+i} placeholder={placeholder||'Choose options'} options={selectOptions}/>;}
    if(section==='simpleSelectThumbnail')return <SimpleSelectThumbnail {...selectionProps} options={thumbnailOptions}/>;
    if(section==='simpleSelect')return <SimpleSelect {...selectionProps} options={selectOptions}/>;
    const editable={...common,id:key,name:'text-'+i,placeholder,value:gallery?undefined:values[i],onChange:(e:React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement>)=>{if(!gallery)setValues(values.map((v,j)=>j===i?e.target.value:v));}};
    return section==='textArea'?<TextArea {...editable}/>:<TextInput {...editable}/>;
  };
  const inspect=(content:ReactNode)=>!viewport.enabled&&!isMulti?content:<LayoutViewport width={viewport.width} height={viewport.height} fit={isMulti?'width':'contain'} responsive={isMulti&&!viewport.enabled}>
    <DesignProvider registry={registry} design={design} settingsTypography={!applySessionType}>
      <div style={typeStyles as CSSProperties}><ControlsColourScope definition={colours} theme={theme??colours.selection.theme} settings="local" dir={direction} className="controls-viewport-scope" showClickFocus={showClickFocus}>
        <LayoutPrimitivesScope policy={spacing.policy}><SurfacesScope policy={surfaces.policy}><ActionsScope policy={actions.policy} settings="local">
          <main className="controls-viewport-page ds-scrollbar--major" aria-label="Forms preview page"><PreviewDocumentScrollbar/>{content}</main>
        </ActionsScope></SurfacesScope></LayoutPrimitivesScope>
      </ControlsColourScope></div>
    </DesignProvider>
  </LayoutViewport>;
  const savedShells=settings?.settings.shells??registry.designs.find(d=>d.id===design)?.shells??{};
  const scope=(content:ReactNode)=><DesignProvider registry={registry} design={design} settingsTypography={!applySessionType} data-ds-calibration={applySessionType?typography!.pairing:undefined}><div style={typeStyles as CSSProperties}><ControlsColourScope definition={colours} theme={theme??colours.selection.theme} settings="local" dir={direction} className="controls-workbench" showClickFocus={showClickFocus}><ActionsScope policy={actions.policy} settings="local">{content}</ActionsScope></ControlsColourScope></div></DesignProvider>;
  return <AuthoringPageLayout id="controls" title="Forms" direction={direction} settingsTitle={sectionTitle+' settings'} settingsVersion={section} measurementEligible={!viewport.enabled&&!isMulti} settingsOpen={panelOpen} onSettingsOpenChange={setPanelOpen} settingsTriggerRef={settingsTrigger}
   menu={<><MenuSection title="Global form settings">{fieldGlobalSections.map(([key,title])=>sectionLink(key,title))}</MenuSection><MenuSection title="Form elements">{elementSections.map(([key,title])=>sectionLink(key,title))}</MenuSection></>}
   settings={<FieldsScope policy={previewPolicy} settings="local"><details className="controls-inspection"><summary>Design and inspection</summary>
              <label>Reading direction<select aria-label="Reading direction" value={direction} onChange={e=>setDirection(e.target.value as 'ltr'|'rtl')}><option value="ltr">LTR</option><option value="rtl">RTL</option></select></label>
              <label>Specimen state<select aria-label="Specimen state" value={state} onChange={e=>setState(e.target.value)}><option value="default">Default</option><option value="error">Error</option><option value="disabled">Unavailable</option>{!isCheckbox&&!isSlider&&<option value="readOnly">Read only</option>}</select></label>
              <details><summary>Viewport</summary><ViewportSettings viewport={viewport} change={setViewport}/></details>
              <label>Sample fields<input aria-label="Sample fields" type="number" min="1" max="24" value={sampleCount} onChange={e=>{const n=e.target.valueAsNumber;if(Number.isInteger(n)&&n>=1&&n<=24)setSampleCount(n);}}/></label>
              <Checkbox label="Show field box outlines" checked={outlines} onChange={e=>setOutlines(e.target.checked)}/>
              <Checkbox label="Last sample uses full-width override" checked={override} onChange={e=>setOverride(e.target.checked)}/>
              <Checkbox label="Show focus rings on click" helperText="Keyboard focus remains visible when this is off." checked={showClickFocus} onChange={event=>setShowClickFocus(event.target.checked)}/>
              <p>Samples, outlines, text and state are inspection only. Narrow containers stack fields at full width.</p>
            </details>
            <div id="controls-properties-panel">
              {section!=='textField'&&<p>Element class <code>{isSlider?'ds-slider__input':'ds-field__control'}</code><br/>Container class <code>ds-field-box</code></p>}
              {section==='textField'&&<TextFieldSettings key={fields.identity} policy={policy} change={edit} roles={roles} receiver={receiver} {...(textFieldInspection?{inspection:textFieldInspection}:{})}/>}
              {section!=='textField'&&<>
                {isSlider?<SliderSettings policy={policy} change={edit}/>:isCheckbox?<CheckboxSettings policy={policy} change={edit} roles={roles} receiver={receiver}/>:globalSection?<FieldGlobalSettings section={section as FieldGlobalSection} policy={policy} change={edit} roles={roles} receiver={receiver}/>:<FieldElementSettings kind={section as 'textArea'|'simpleSelect'|'simpleSelectThumbnail'|'multiSelectSimple'|'multiSelectPanel'} policy={policy} change={edit} roles={roles}/>}
              </>}
              {!globalSection&&section!=='textField'&&<section aria-label={sectionTitle+' content'}>
                <p>Change the sample wording here. Appearance inherits Global form settings unless overridden for this component. Sample text is not saved to the design system.</p>
                {isCheckbox?<Flex direction="column" wrap="nowrap" gap="contentGap">
                  <TextInput label="Label text" value={label} onChange={e=>setLabel(e.target.value)}/>
                  <CheckboxSampleSelection/>
                  <TextArea label="Helper text" value={helper} onChange={e=>setHelper(e.target.value)}/>
                  <TextArea label="Error text" value={error} onChange={e=>setError(e.target.value)}/>
                </Flex>:<>
                <label>Label text<input aria-label="Label text" value={label} onChange={e=>setLabel(e.target.value)}/></label>
                {!isSlider&&<label>Placeholder text<input aria-label="Placeholder text" value={placeholder} onChange={e=>setPlaceholder(e.target.value)}/></label>}
                {!isSelect&&!isSlider&&<label>Entered text<textarea aria-label="Entered text" value={values[0]} onChange={e=>setValues(values.map((v,i)=>i===0?e.target.value:v))}/></label>}
                <label>Helper text<textarea aria-label="Helper text" value={helper} onChange={e=>setHelper(e.target.value)}/></label>
                <label>Error text<textarea aria-label="Error text" value={error} onChange={e=>setError(e.target.value)}/></label>
                </>}
                <p>Labels, instructions and errors wrap; they are never truncated. Use Design and inspection to try native states.</p>
              </section>}
            </div></FieldsScope>}>
    {scope(<main id="controls-content" className="controls-main" tabIndex={-1} data-ds-shells={JSON.stringify(savedShells)}>
            <Heading level={1}>Forms</Heading>
            {inspect(<><Surface as="section" className="controls-card" aria-labelledby="text-field-heading">
              <Heading level={2} id="text-field-heading">{sectionTitle}</Heading>
              {globalSection&&<p>Text field example · these rules apply to all form controls.</p>}
              <FieldsScope policy={previewPolicy} settings="local" className="controls-field-scope">
                <FieldGrid outlines={outlines} aria-label={globalSection?'Text field samples':sectionTitle+' samples'}>
                  {Array.from({length:sampleCount},(_,i)=>inspectFieldBox(<FieldBox key={i} kind={fieldKind} {...(override&&i===sampleCount-1?{span:24}:{} )}>
                    {specimen(i)}
                  </FieldBox>,'Sample '+(i+1)))}
                </FieldGrid>
              </FieldsScope>
              <Button variant="secondary" className="controls-edit" aria-expanded={panelOpen} aria-controls={viewport.enabled||isMulti?undefined:'controls-settings'} onClick={event=>{settingsTrigger.current=event.currentTarget;openSection(section,catalogueInputTime(event));}}>Edit</Button>
            </Surface>
            <Surface as="section" className="controls-states" aria-label={(globalSection?'Text field':sectionTitle)+' states'}>
              <details onToggle={e=>setShowStates(e.currentTarget.open)}><summary>All states — {globalSection?'text field':sectionTitle.toLowerCase()}</summary>
                <p>{isSlider?'Appearance samples of the same shared slider. Error and disabled use native semantics.':section==='textField'?'Select a sample heading or its surrounding space to open settings. Fields remain interactive; the named appearance is shown without changing keyboard focus. Disabled samples keep their native disabled behaviour.':'Appearance samples of the same shared field. Hover, focus-indicator and active/editing samples show their paint without moving keyboard focus. Disabled and error use native semantics.'}</p>
                {showStates&&<FieldsScope policy={previewPolicy} settings="local"><FieldGrid aria-label={(globalSection?'Text field':sectionTitle)+' state gallery'}>{galleryStates.map(([key,title])=>inspectFieldBox(<FieldBox key={key} kind={fieldKind} data-field-preview-state={key}>
                  <p className="controls-state-label">{title}</p>
                  {specimen(0,key,true)}
                </FieldBox>,title,key==='mixed'?'checked':key))}</FieldGrid></FieldsScope>}
              </details>
            </Surface></>)}
            {savedColours.notice&&<p role="status">{savedColours.notice}</p>}
          </main>)}
  </AuthoringPageLayout>;
}
import '@kanbien/design-catalogue/typography.css';
