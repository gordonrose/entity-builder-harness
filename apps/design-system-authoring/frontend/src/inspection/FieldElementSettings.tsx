import {useState} from 'react';
import {Button,Checkbox,Heading,Link,SimpleSelect,Text} from '@kanbien/design-system';
import {defaultTextAreaSettings,defaultDropdownSettings,defaultDropdownPopupWidth,dropdownPopupWidthModes,dropdownPopupWidthRange,defaultSelectThumbnailSettings,dropdownStates,dropdownOptionPaint,resolveFieldAppearance,type FieldPolicy,type TextAreaSettings,type DropdownSettings,type DropdownState,type SelectThumbnailSettings} from '@kanbien/design-system';
import {adjustColourTone,resolveContrastTone,type ColourRole,type HexColour} from '@kanbien/design-system/colour';
import {RoleTonePicker} from './SurfaceColourSettings';
import {SelectionPanelSettings} from './SelectionPanelSettings';
import {FoundationNumberField} from './FoundationNumberField';

export function FieldElementSettings({kind,policy,change,roles}:{kind:'textArea'|'simpleSelect'|'simpleSelectThumbnail'|'multiSelectSimple'|'multiSelectPanel';policy:FieldPolicy;change:(value:FieldPolicy)=>void;roles:Readonly<Record<ColourRole,HexColour>>}){
 const isMulti=kind==='multiSelectSimple'||kind==='multiSelectPanel';
 const [optionState,setOptionState]=useState<DropdownState>('hover');
 const area=resolveFieldAppearance(policy,'textarea').textarea??defaultTextAreaSettings;
 const selectPolicy=resolveFieldAppearance(policy,'select'),dropdown=selectPolicy.dropdown??defaultDropdownSettings;
 const popupWidth=dropdown.popupWidth??defaultDropdownPopupWidth;
 const thumbnail=dropdown.thumbnail??defaultSelectThumbnailSettings;
 const thumbnailBorder=thumbnail.border??defaultSelectThumbnailSettings.border!;
 const setArea=(textarea:TextAreaSettings)=>change({...policy,elements:{...policy.elements,textarea:{...policy.elements?.textarea,textarea}}});
 const writeDropdown=(dropdown:DropdownSettings)=>change({...policy,elements:{...policy.elements,select:{...policy.elements?.select,dropdown}}});
 const setDropdown=(patch:Partial<DropdownSettings>)=>writeDropdown({...dropdown,...patch});
 const axis=(key:'height'|'width')=>{
  const value=area[key],height=key==='height',limit=value.unit==='viewport'?100:value.unit==='grid'?24:height?200:300;
  const update=(name:'min'|'initial'|'max',n:number)=>{
   if(!Number.isFinite(n)||n<1||n>limit||value.unit==='grid'&&!Number.isInteger(n))return;
   const next={...value,[name]:n};
   if(name==='min'){next.initial=Math.max(n,next.initial);next.max=Math.max(n,next.max);}
   if(name==='max'){next.initial=Math.min(n,next.initial);next.min=Math.min(n,next.min);}
   if(name==='initial'){next.min=Math.min(n,next.min);next.max=Math.max(n,next.max);}
   setArea({...area,[key]:next});
  };
  return <details open><summary>{height?'Height':'Width'}</summary>
   <label>{height?'Height unit':'Width unit'}<select value={value.unit} onChange={e=>{const unit=e.target.value,limit=unit==='viewport'?100:height?200:300;setArea({...area,[key]:unit==='grid'?{unit,min:1,initial:24,max:24}:{unit,min:Math.min(limit,value.min),initial:Math.min(limit,value.initial),max:Math.min(limit,value.max)}} as TextAreaSettings);}}>
    {!height&&<option value="grid">Grid spans — fill allocated width</option>}
    <option value={height?'lines':'characters'}>{height?'Lines':'Character columns'}</option><option value="viewport">{height?'% viewport height':'% viewport width'}</option>
   </select></label>
   {(['min','initial','max'] as const).map(name=><label key={name}>{({min:'Minimum',initial:'Default',max:'Maximum'})[name]} {key}<input aria-label={({min:'Minimum',initial:'Default',max:'Maximum'})[name]+' '+key} type="number" min="1" max={limit} value={value[name]} onChange={e=>update(name,e.target.valueAsNumber)}/></label>)}
  </details>;
 };
 const global=selectPolicy.colours?.[optionState],offset=selectPolicy.colourSteps?.[optionState];
 const option=dropdownOptionPaint(dropdown,optionState,{...(global?.surface?{surface:global.surface}:{}),...(global?.text?{text:global.text}:{}),...(offset?.surface!==undefined?{surfaceSteps:offset.surface}:{}),...(offset?.text!==undefined?{textSteps:offset.text}:{})});
 const optionSurface=adjustColourTone(roles[option.surface],option.surfaceSteps).hex;
 const report=resolveContrastTone(roles[option.text],option.textSteps,[optionSurface],4.5);
 const optionPaint=(patch:Partial<typeof option>)=>setDropdown({options:{...dropdown.options,[optionState]:{...option,...patch}}});
 return <section aria-label={kind==='textArea'?'Text area settings':isMulti?'Multi-select settings':'Simple select settings'}>
  <p>Shared borders, labels, text sizes, grid spans and state colours still come from Global form settings. Changes preview live; Save to design makes these settings reusable.</p>
  {kind==='textArea'?<>
   {axis('height')}{axis('width')}
   <label>Drag corner to resize<select value={area.resize??(area.grow?'none':'vertical')} onChange={e=>setArea({...area,resize:e.target.value as NonNullable<TextAreaSettings['resize']>})}><option value="none">Off</option><option value="vertical">Height</option><option value="horizontal">Width</option><option value="both">Width and height</option></select></label>
   <p>Drag the text area's corner within its size limits and allocated width. With auto-grow on, typing recalculates height; turn it off to keep a manually chosen height.</p>
   <Checkbox label="Grow height with text" checked={area.grow} onChange={e=>setArea({...area,grow:e.target.checked})}/>
   <p>Grid spans set the text area's own field allocation: 24 is full width, 12 is half. The text area fills that allocation; narrow containers stack it at full width. Character columns use ch; viewport units follow the inspection viewport, within the globally allocated field box. Lines follow the actual line height. Auto-grow starts at the default height, shrinks back as text is removed, and scrolls at the maximum.</p>
  </>:<>
   {kind==='multiSelectPanel'&&<SelectionPanelSettings value={dropdown.selectionPanel} roles={roles} change={selectionPanel=>{const {selectionPanel:previous,...rest}=dropdown;void previous;writeDropdown(selectionPanel?{...rest,selectionPanel}:rest);}}/>}
   {kind==='multiSelectPanel'&&<details open><summary>Selected options</summary>
    <Checkbox label="Push selected items to the top" checked={dropdown.multiSelect?.selectedFirst??false} onChange={e=>setDropdown({multiSelect:{selectedFirst:e.target.checked,separateSelected:dropdown.multiSelect?.separateSelected??false}})}/>
    <Checkbox label="Give selected items their own area" checked={dropdown.multiSelect?.separateSelected??false} onChange={e=>setDropdown({multiSelect:{selectedFirst:dropdown.multiSelect?.selectedFirst??false,separateSelected:e.target.checked}})}/>
    <p>A separate selected area stays above the available options. Each option appears only once. Selections update immediately; closing the picker keeps them. These settings affect the panel variant only.</p>
   </details>}
   {isMulti&&<>
    <Heading level={3}>Checkbox appearance</Heading>
    <Text>Box size, corners, mark, label, helper text and focus inherit Checkbox. Colours adapt to the option row background; this does not overwrite the saved Checkbox settings.</Text>
    <Link href="/forms?section=checkbox">Open Checkbox settings</Link>
    <Heading level={3}>Option rows</Heading>
    <Text>Search, row height and dropdown appearance are inherited from Simple Select. {kind==='multiSelectPanel'?'The modal sheet follows Selection panel settings, including mobile presentation.':'Desktop uses a dropdown; mobile uses the shared fullscreen overlay.'} Clicking row padding, text or the checkbox changes that option once and keeps the picker open.</Text>
   </>}
   <details open><summary>Row height</summary>
    <label>Minimum row height<select value={dropdown.rowLines??1} onChange={e=>setDropdown({rowLines:Number(e.target.value) as NonNullable<DropdownSettings['rowLines']>})}>{([1,2,3] as const).map(lines=><option key={lines} value={lines}>{lines} {lines===1?'line':'lines'}</option>)}</select></label>
    <p>Reserves text-line height in the selected field and option rows, even without a thumbnail. Padding is added around it. Longer text or a larger thumbnail can still make the row taller. Shared with both Simple Select variants.</p>
   </details>
   {kind==='simpleSelectThumbnail'&&<details open><summary>Thumbnail</summary>
    <label>Thumbnail height<select value={thumbnail.lines} onChange={e=>setDropdown({thumbnail:{...thumbnail,lines:Number(e.target.value) as SelectThumbnailSettings['lines']}})}>{([1,2,3] as const).map(lines=><option key={lines} value={lines}>{lines} {lines===1?'line':'lines'}</option>)}</select></label>
    <label>Thumbnail shape<select value={thumbnail.shape} onChange={e=>setDropdown({thumbnail:{...thumbnail,shape:e.target.value as SelectThumbnailSettings['shape']}})}><option value="square">Square</option><option value="circle">Circle</option></select></label>
    <details><summary>Thumbnail border</summary>
     <label>Thumbnail border width<output>{thumbnailBorder.width} px</output><input aria-label="Thumbnail border width" type="range" min="0" max="4" step=".5" value={thumbnailBorder.width} onChange={e=>setDropdown({thumbnail:{...thumbnail,border:{...thumbnailBorder,width:Number(e.target.value)}}})}/></label>
     <label>Thumbnail border style<select value={thumbnailBorder.style} onChange={e=>setDropdown({thumbnail:{...thumbnail,border:{...thumbnailBorder,style:e.target.value as typeof thumbnailBorder.style}}})}>{['solid','dashed','dotted','double'].map(style=><option key={style}>{style}</option>)}</select></label>
     <RoleTonePicker part="Thumbnail border" roles={roles} selected={thumbnailBorder.colour} steps={thumbnailBorder.steps} onChange={(colour,steps)=>setDropdown({thumbnail:{...thumbnail,border:{...thumbnailBorder,colour,steps}}})}/>
     <p>Zero width removes the border. It sits inside the thumbnail's square allocation and does not change its aspect ratio. This is decorative; the text label identifies the option.</p>
    </details>
    <p>Height follows the control text's line height. Width matches height (1:1), with images cropped to fit. Both the selected value and options reserve this space. Images are sample content, not saved design settings.</p>
    <p>All settings below are shared with Simple Select. Changing either control's dropdown settings updates both.</p>
   </details>}
   <details open><summary>Arrow and search</summary>
    <label>Arrow shape<select value={dropdown.arrow} onChange={e=>setDropdown({arrow:e.target.value as DropdownSettings['arrow']})}><option value="chevron">Chevron</option><option value="triangle">Triangle</option></select></label>
    <label>Arrow behaviour<select value={dropdown.arrowBehaviour} onChange={e=>setDropdown({arrowBehaviour:e.target.value as DropdownSettings['arrowBehaviour']})}><option value="down">Always down</option><option value="rotate">Down to up when open</option></select></label>
    <Checkbox label="Search options" checked={dropdown.search} onChange={e=>setDropdown({search:e.target.checked})}/>
   </details>
   {dropdown.search&&<details><summary>Search header surface</summary>
    <RoleTonePicker part="Search header surface" roles={roles} selected={(dropdown.searchHeader??dropdown).surface} steps={(dropdown.searchHeader??dropdown).surfaceSteps} onChange={(surface,surfaceSteps)=>setDropdown({searchHeader:{surface,surfaceSteps}})}/>
    <p>An attached header above the scrolling options. Follows the dropdown surface unless overridden; text contrast is protected in each theme. The separator uses the shared divider tokens.</p>
    {dropdown.searchHeader&&<Button variant="quiet" onClick={()=>{const {searchHeader,...rest}=dropdown;writeDropdown(rest);}}>Use dropdown surface</Button>}
   </details>}
   {kind!=='multiSelectPanel'&&<details open><summary>Dropdown width</summary>
    <SimpleSelect label="Popup width" value={popupWidth.mode} options={dropdownPopupWidthModes.map(value=>({value,label:value==='trigger'?'Match button':'Grow to fit content'}))} onValueChange={mode=>setDropdown({popupWidth:{...popupWidth,mode:mode as typeof popupWidth.mode}})}/>
    <FoundationNumberField label="Maximum popup width (rem)" value={popupWidth.max} minimum={dropdownPopupWidthRange.minimum} maximum={dropdownPopupWidthRange.maximum} disabled={popupWidth.mode==='trigger'} change={max=>setDropdown({popupWidth:{...popupWidth,max}})}/>
    <Text variant="helper">The popup can grow beyond its button without resizing it. Text wraps at the maximum. A wider button stays the minimum; available viewport space takes precedence. Mobile and selection panels keep their own sizing.</Text>
    {dropdown.popupWidth&&<Button variant="quiet" onClick={()=>{const {popupWidth,...rest}=dropdown;void popupWidth;writeDropdown(rest);}}>Use shared popup width</Button>}
   </details>}
   <details><summary>{kind==='multiSelectPanel'?'Options surface':'Dropdown surface and size'}</summary>
    <RoleTonePicker part="Dropdown surface" roles={roles} selected={dropdown.surface} steps={dropdown.surfaceSteps} onChange={(surface,surfaceSteps)=>setDropdown({surface,surfaceSteps})}/>
    {kind!=='multiSelectPanel'&&<><label>Minimum dropdown height (rem)<input type="number" min="2" max="40" step=".5" value={dropdown.minHeight} onChange={e=>{const n=e.target.valueAsNumber;if(n>=2&&n<=40)setDropdown({minHeight:n,maxHeight:Math.max(n,dropdown.maxHeight)});}}/></label>
    <label>Maximum dropdown height (rem)<input type="number" min="2" max="40" step=".5" value={dropdown.maxHeight} onChange={e=>{const n=e.target.valueAsNumber;if(n>=2&&n<=40)setDropdown({maxHeight:n,minHeight:Math.min(n,dropdown.minHeight)});}}/></label></>}
    {kind==='multiSelectPanel'?<Text>Selection panel settings control the sheet's height and placement. These settings control the options surface inside it.</Text>:<p>The popup shares the design's menu padding, radius, border style and shadow. A usable option plus optional search row sets a safety floor for maximum height. Available viewport space has final precedence; the popup opens above when needed and scrolls natively.</p>}
   </details>
   <details><summary>Option separators</summary>
    <Checkbox label="Separate options" checked={dropdown.separator.enabled} onChange={e=>setDropdown({separator:{...dropdown.separator,enabled:e.target.checked}})}/>
    {dropdown.separator.enabled&&<>
     <RoleTonePicker part="Option separator" roles={roles} selected={dropdown.separator.colour} steps={dropdown.separator.steps} onChange={(colour,steps)=>setDropdown({separator:{...dropdown.separator,colour,steps}})}/>
     <label>Separator style<select value={dropdown.separator.style} onChange={e=>setDropdown({separator:{...dropdown.separator,style:e.target.value as DropdownSettings['separator']['style']}})}>{['solid','dashed','dotted'].map(s=><option key={s}>{s}</option>)}</select></label>
     <label>Separator width<output>{dropdown.separator.width} px</output><input type="range" min="1" max="3" step=".5" value={dropdown.separator.width} onChange={e=>setDropdown({separator:{...dropdown.separator,width:Number(e.target.value)}})}/></label>
    </>}
   </details>
   <details><summary>Option states and behaviour</summary>
    <label>Hover behaviour<select value={dropdown.hoverEffect} onChange={e=>setDropdown({hoverEffect:e.target.value as DropdownSettings['hoverEffect']})}><option value="fill">Highlight surface</option><option value="underline">Underline</option><option value="none">No extra effect</option></select></label>
    <label>Click behaviour<select value={dropdown.clickEffect} onChange={e=>setDropdown({clickEffect:e.target.value as DropdownSettings['clickEffect']})}><option value="fill">Highlight surface</option><option value="inset">Inset edge</option><option value="none">No extra effect</option></select></label>
    <label>Disabled behaviour<select value={dropdown.disabledEffect} onChange={e=>setDropdown({disabledEffect:e.target.value as DropdownSettings['disabledEffect']})}><option value="muted">Distinct disabled colours</option><option value="strike">Disabled colours and strike-through</option></select></label>
    <label>State transition<output>{dropdown.duration} ms</output><input type="range" min="0" max="500" step="10" value={dropdown.duration} onChange={e=>setDropdown({duration:Number(e.target.value)})}/></label>
    <label>Option appearance state<select value={optionState} onChange={e=>setOptionState(e.target.value as DropdownState)}>{dropdownStates.map(state=><option key={state} value={state}>{state==='checked'?'Selected':state}</option>)}</select></label>
    <RoleTonePicker part="Option surface" roles={roles} selected={option.surface} steps={option.surfaceSteps} onChange={(surface,surfaceSteps)=>optionPaint({surface,surfaceSteps})}/>
    {!isMulti&&<RoleTonePicker part="Option text" roles={roles} selected={option.text} steps={option.textSteps} contrast={report} contrastAgainst="option surface" onChange={(text,textSteps)=>optionPaint({text,textSteps})}/>}
    {isMulti&&<Text variant="helper">Option labels and descriptions inherit Checkbox settings. Option text colours configured for Simple Select remain saved for those controls; they do not override Checkbox text.</Text>}
    {isMulti?<Text>Disabled options cannot be selected. Arrow keys move between available checkboxes; Space toggles the focused option. Escape or Done closes the picker and retains selections. The checkbox supplies the focus ring; row backgrounds show hover and selection. Reduced motion disables transitions.</Text>:<p>Disabled options cannot be selected. Hover and keyboard navigation identify an option; click or Enter commits it. Escape cancels without changing the selection. Reading text remains contrast-protected after theme changes. Reduced motion disables transitions.</p>}
   </details>
  </>}
 </section>;
}
