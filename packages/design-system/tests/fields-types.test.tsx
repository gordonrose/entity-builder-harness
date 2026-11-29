import {createRef} from 'react';
import {MultiSelectSimple,MultiSelectPanel,type MultiSelectProps} from '../index.js';
const multiple:MultiSelectProps={label:'Plans',options:[{value:'studio',label:'Studio'}],value:['studio'],onValueChange:values=>values.join(',')};
<MultiSelectSimple {...multiple}/>;<MultiSelectPanel {...multiple}/>;
// @ts-expect-error multi-select values are arrays, not a single select string
<MultiSelectSimple label="Plans" options={[]} value="studio"/>;
import {TextInput,TextArea,Checkbox,RadioGroup,Select,SimpleSelect,SimpleSelectThumbnail,FieldsScope,defaultFieldPolicy,defaultTextAreaSettings,defaultDropdownSettings,type FieldPolicy,type SelectThumbnailSettings} from '../index.js';
import {ControlSizingScope,type ControlSizeSelection} from '../index.js';
const controlSize:ControlSizeSelection='inherit';
<ControlSizingScope size="small"><TextInput label="Sized" controlSize={controlSize} size={30}/><TextArea label="Sized notes" controlSize="large"/><Checkbox label="Sized choice" controlSize="medium"/><RadioGroup name="sized" label="Sized radio" options={[]} controlSize="inherit"/><Select label="Sized native" options={[]} controlSize="small"/><SimpleSelect label="Sized custom" options={[]} controlSize="small"/><SimpleSelectThumbnail label="Sized image" options={[]} controlSize="small"/><MultiSelectSimple label="Sized multi" options={[]} controlSize="small"/><MultiSelectPanel label="Sized panel" options={[]} controlSize="small"/></ControlSizingScope>;
// @ts-expect-error shared control sizes are foundation choices, not CSS lengths
<TextInput label="Invalid scale" controlSize="2rem"/>;
// @ts-expect-error a scope has no CSS escape or painted wrapper
<ControlSizingScope style={{height:100}}><TextInput label="Unsafe"/></ControlSizingScope>;
const thumbnail:SelectThumbnailSettings={lines:3,shape:'circle'};
<FieldsScope policy={{...defaultFieldPolicy,dropdown:{...defaultDropdownSettings,thumbnail}}}><SimpleSelectThumbnail label="Workspace" options={[{value:'studio',label:'Studio',thumbnail:'/studio.jpg'}]} onValueChange={value=>value.toUpperCase()}/></FieldsScope>;
// @ts-expect-error thumbnail options must supply an image source
<SimpleSelectThumbnail label="Workspace" options={[{value:'studio',label:'Studio'}]}/>;
// @ts-expect-error thumbnail geometry is design policy, not an instance CSS escape
<SimpleSelectThumbnail label="Workspace" options={[]} style={{width:100}}/>;
// @ts-expect-error heights are governed line multiples, not arbitrary numbers
const invalidThumbnail:SelectThumbnailSettings={lines:4,shape:'square'};
void invalidThumbnail;
<FieldsScope policy={{...defaultFieldPolicy,elements:{textarea:{textarea:{...defaultTextAreaSettings,grow:true}},select:{dropdown:{...defaultDropdownSettings,search:true}}}}}>
 <TextArea label="Notes"/><SimpleSelect label="Plan" name="plan" options={[{label:'Studio',value:'studio'}]} onValueChange={value=>value.toUpperCase()}/>
</FieldsScope>;
// @ts-expect-error the custom single select is not multi-select
<SimpleSelect label="Plan" options={[]} multiple/>;
// @ts-expect-error the custom single select has no raw CSS escape
<SimpleSelect label="Plan" options={[]} style={{color:'red'}}/>;
import {FieldGrid,FieldBox} from '../index.js';
<FieldBox ref={createRef<HTMLDivElement>()}><TextArea label="Explicit layout owner"/></FieldBox>;
// @ts-expect-error the layout owner is a div, not a textarea
<FieldBox ref={createRef<HTMLTextAreaElement>()}/>;
const bounded:FieldPolicy={...defaultFieldPolicy,layout:{span:24,gap:'controlGap',minSpan:6,maxSpan:12,maxColumns:2,boxed:true},borderStyle:'dashed',borderPlacement:'bottom',labelPlacement:'inside',floatingLabel:true,colours:{active:{border:'accent.background'}},colourSteps:{active:{border:-2}}};
const inset:FieldPolicy={...defaultFieldPolicy,insetEdge:true,labelPlacement:'replacement',sizes:{label:1.25,placeholder:.875,helper:.8,insetGap:.25,insetWidth:.125}};
const floating:FieldPolicy={...defaultFieldPolicy,floatingLabel:true,floatingLabelDuration:200,floatingLabelScale:.8,disappearingLabel:true};
void floating;
// @ts-expect-error floating duration is a bounded number of milliseconds, not raw CSS
const invalidFloating:FieldPolicy={...defaultFieldPolicy,floatingLabelDuration:'200ms'};
void invalidFloating;
void inset;
// @ts-expect-error the inset edge is a boolean, not raw CSS
const unsafeEdge:FieldPolicy={...defaultFieldPolicy,insetEdge:'2px solid'};
void unsafeEdge;
<FieldsScope policy={bounded}><FieldGrid><FieldBox minSpan={4} maxSpan={8}><TextInput label="Search" icon={<svg/>} iconPosition="end"/></FieldBox></FieldGrid></FieldsScope>;
// @ts-expect-error physical sides are not icon positions
<TextInput label="Name" iconPosition="right"/>;
// @ts-expect-error bounds retain the24-track vocabulary
<FieldBox minSpan={25}/>;
// @ts-expect-error hiding is a behaviour, not a label placement
const hiddenLabel:FieldPolicy={...defaultFieldPolicy,labelPlacement:'hidden'};
void hiddenLabel;
<FieldsScope policy={{...defaultFieldPolicy,layout:{span:12,gap:'contentGap'}}}><FieldGrid outlines><FieldBox><TextInput label="Name"/></FieldBox><FieldBox span={24}><TextArea label="Notes"/></FieldBox></FieldGrid></FieldsScope>;
// @ts-expect-error the field grid retains its governed24 tracks
<FieldGrid columns={2}/>;
// @ts-expect-error field box spans are closed integer track counts
<FieldBox span={25}/>;
// @ts-expect-error the field grid does not accept arbitrary styles
<FieldGrid style={{gap:'2px'}}/>;
// @ts-expect-error portable field layout does not store raw CSS spacing
const unsafeLayout:FieldPolicy={...defaultFieldPolicy,layout:{span:12,gap:'1px'}};
void unsafeLayout;
const input=createRef<HTMLInputElement>(),area=createRef<HTMLTextAreaElement>();
<TextInput label="Name" ref={input} name="name" required onChange={e=>e.currentTarget.value}/>;
<TextArea label="Notes" ref={area} rows={5}/>;
<FieldsScope policy={defaultFieldPolicy}><TextInput label="Email" type="email"/></FieldsScope>;
const parts:FieldPolicy={...defaultFieldPolicy,elements:{checkbox:{sizes:{choice:2,label:1.25,indicator:.5},colours:{checked:{indicator:'accent.foreground'},rest:{label:'text.link',helper:'text.secondary'}},motion:{indicator:{effect:'grow',duration:200,easing:'ease-out'}}}}};
<FieldsScope policy={parts}><Checkbox label="Updates"/></FieldsScope>;
// @ts-expect-error part colours must reference a design role
const rawPart:FieldPolicy={...defaultFieldPolicy,elements:{checkbox:{colours:{rest:{indicator:'#FFFFFF'}}}}};
// @ts-expect-error effects are closed presets, not arbitrary CSS
const rawMotion:FieldPolicy={...defaultFieldPolicy,motion:{label:{effect:'spin',duration:200,easing:'linear'}}};
void rawPart;void rawMotion;
const combined:FieldPolicy={...defaultFieldPolicy,indicators:{checkbox:'cross',radio:'ring',select:'triangle'},motion:{indicator:{effects:['smooth','lift','grow'],duration:200,easing:'ease-out',lift:.25,scale:1.1}}};
void combined;
const innerRing:FieldPolicy={...defaultFieldPolicy,elements:{radio:{radioRing:true,sizes:{innerRing:.8,innerRingStroke:.125},colours:{rest:{innerRing:'text.primary'}},motion:{innerRing:{effects:['smooth'],duration:100,easing:'ease-out'}}}}};
void innerRing;
const structural:FieldPolicy={...defaultFieldPolicy,elements:{radio:{anatomy:{choice:'raised',presentation:'card',indicatorPosition:'corner'}},select:{anatomy:{selectTrigger:'split',selectMenu:'rich'}}}};
void structural;
// @ts-expect-error anatomy is a closed vocabulary, not CSS or arbitrary component names
const unsafeAnatomy:FieldPolicy={...defaultFieldPolicy,anatomy:{choice:'injected'}};
void unsafeAnatomy;
// @ts-expect-error the optional radio ring is a boolean, not CSS
const badRing:FieldPolicy={...defaultFieldPolicy,radioRing:'block'};
void badRing;
// @ts-expect-error a native radio mark uses its closed shape vocabulary
const badSymbol:FieldPolicy={...defaultFieldPolicy,indicators:{radio:'tick'}};
// @ts-expect-error singular and combined effect forms cannot coexist
const conflictingMotion:FieldPolicy={...defaultFieldPolicy,motion:{indicator:{effect:'grow',effects:['lift'],duration:100,easing:'ease'}}};
void badSymbol;void conflictingMotion;
// @ts-expect-error visible label is required
<TextInput/>;
// @ts-expect-error visible label is required
<TextArea/>;
// @ts-expect-error no raw CSS escape
<TextInput label="Name" style={{color:'red'}}/>;
// @ts-expect-error this component is only a text control
<TextInput label="Upload" type="file"/>;
const bad:FieldPolicy={...defaultFieldPolicy,colours:{rest:{
 // @ts-expect-error use semantic colour roles, not raw HEX
 text:'#FFFFFF',
}}};
void bad;
<Checkbox label="Updates" ref={input} checked onChange={e=>e.currentTarget.checked}/>;
<RadioGroup label="Mode" name="mode" options={[{value:'solo',label:'Solo'}]} onValueChange={value=>value.toUpperCase()}/>;
<Select label="Mode" options={[{value:'solo',label:'Solo'}]} ref={createRef<HTMLSelectElement>()} onChange={e=>e.currentTarget.value}/>;
// @ts-expect-error checkbox does not implement read-only
<Checkbox label="Updates" readOnly/>;
// @ts-expect-error radio group needs a native name
<RadioGroup label="Mode" options={[]}/>;
// @ts-expect-error the public select is single-selection only
<Select label="Mode" options={[]} multiple/>;
// @ts-expect-error native select has no read-only state
<Select label="Mode" options={[]} readOnly/>;
// @ts-expect-error select options are data, not arbitrary children
<Select label="Mode" options={[]}>Other</Select>;
// @ts-expect-error selection controls retain native semantics
<Checkbox label="Updates" type="radio"/>;

<Checkbox label="Select all" ref={input} indeterminate checked={false} onChange={event=>event.currentTarget.checked}/>;
// @ts-expect-error mixed selection is a native boolean, not an ARIA string
<Checkbox label="Select all" indeterminate="mixed"/>;
// @ts-expect-error native mixed semantics are managed by the shared control
<Checkbox label="Select all" aria-checked="mixed"/>;
const mixedCheckbox:FieldPolicy={...defaultFieldPolicy,elements:{checkbox:{indicators:{checkboxMixed:'dash'}}}};
void mixedCheckbox;
