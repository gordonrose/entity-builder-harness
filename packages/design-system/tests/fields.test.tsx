test('shared form bounds and chrome remain optional, closed, frozen and inherited',()=>{
 const policy:FieldPolicy={...defaultFieldPolicy,layout:{span:24,gap:'contentGap',minSpan:6,maxSpan:12,maxColumns:2,boxed:true},borderStyle:'dashed',borderPlacement:'bottom',labelPlacement:'inside',floatingLabel:true,colourSteps:{rest:{text:2}},colours:{active:{border:'accent.background'}},elements:{text:{colourSteps:{rest:{border:-1}}}}};
 const result=validateFields(policy);assert.deepEqual(result,policy);assert.ok(Object.isFrozen(result.layout));assert.ok(Object.isFrozen(result.colourSteps?.rest));
 assert.equal(resolveFieldAppearance(result,'text').colourSteps?.rest?.text,2);assert.equal(resolveFieldAppearance(result,'text').colourSteps?.rest?.border,-1);
 for(const layout of [{minSpan:0},{maxSpan:25},{minSpan:13,maxSpan:12},{maxColumns:0},{maxColumns:2.5},{boxed:'yes'},{minSpan:undefined}])assert.throws(()=>validateFields({...policy,layout:{...policy.layout,...layout}}),/fields.policy/);
 for(const patch of [{borderStyle:'ridge'},{borderPlacement:'left'},{labelPlacement:'hidden'},{floatingLabel:undefined},{colourSteps:{active:{text:26}}},{colourSteps:{rest:{surface:NaN}}},{colourSteps:{unknown:{text:1}}},{colourSteps:{rest:{unknown:1}}}])assert.throws(()=>validateFields({...policy,...patch}),/fields.policy/);
 const html=renderToStaticMarkup(<FieldsScope policy={policy}><FieldGrid><FieldBox minSpan={4} maxSpan={8}><TextInput label="A label that can wrap" icon={<svg><path d="M1 1h2"/></svg>} iconPosition="end"/></FieldBox><FieldBox><TextArea label="Description"/></FieldBox></FieldGrid></FieldsScope>);
 assert.match(html,/data-field-boxed="true"/);assert.match(html,/data-field-min-span="4"/);assert.match(html,/data-field-max-span="8"/);assert.match(html,/data-field-icon="end"/);assert.match(html,/aria-hidden="true"/);assert.match(html,/ds-field__body/);assert.match(html,/data-ds-label-placement="inside"/);
 assert.throws(()=>renderToStaticMarkup(<FieldBox minSpan={13} maxSpan={12}/>),/fields.props/);
 assert.throws(()=>renderToStaticMarkup(<TextInput label="Name" iconPosition={'left' as any}/>),/fields.props/);
});
test('field state colour requests survive theme-resolved contrast correction',()=>{
 const policy:FieldPolicy={...defaultFieldPolicy,colours:{rest:{surface:'surface.raised',text:'surface.raised',placeholder:'surface.raised',border:'surface.raised'},active:{text:'accent.background'}},colourSteps:{rest:{text:2},active:{text:-2}}};
 const bytes=JSON.stringify(policy);
 for(const [surface,ink]of [['#FFFFFF','#111111'],['#111111','#FFFFFF'],['#F2E6C9','#30261B']] as const){
  const roles=Object.fromEntries(colourRoles.map(role=>[role,ink])) as unknown as Record<ColourRole,HexColour>;roles['surface.raised']=surface;roles['surface.page']=surface;roles['surface.section']=surface;
  for(const state of fieldStates){const r=resolveFieldColours(policy,roles,state,surface);for(const part of ['text','placeholder','label','helper','error'] as const){assert.ok(r[part].meetsContrast,state+' '+part);assert.ok(r[part].ratio>=4.5);}assert.ok(r.border.ratio>=3);assert.ok(r.focusRing.ratio>=3);assert.deepEqual(r,resolveFieldColours(policy,roles,state,surface));}
 }
 const mixed=Object.fromEntries(colourRoles.map(role=>[role,'#FFFFFF'])) as unknown as Record<ColourRole,HexColour>;mixed['surface.raised']='#111111';
 const focus=resolveFieldColours({...policy,labelPlacement:'inside'},mixed,'focus','#FFFFFF');assert.ok(focus.focusRing.meetsContrast);assert.ok(focus.focusRing.ratio>=3);
 assert.match(fieldLayoutStyles(),/grid-column-end:span var\(--ds-item-span,24\)/);
 assert.equal(JSON.stringify(policy),bytes);
});
import test from 'node:test';
import assert from 'node:assert/strict';
import {renderToStaticMarkup} from 'react-dom/server';
import {TextInput} from '../07.components/Fields/TextInput.js';
import {TextArea} from '../07.components/Fields/TextArea.js';
import {Checkbox} from '../07.components/Fields/Checkbox.js';
import {RadioGroup} from '../07.components/Fields/RadioGroup.js';
import {Select} from '../07.components/Fields/Select.js';
import {Slider} from '../07.components/Fields/Slider.js';
import {sliderStyles} from '@kanbien/design-system-contracts/construction-styles';
import {readFileSync} from 'node:fs';
import {FieldsScope} from '../04.providers/FieldsScope.js';
import {FieldGrid,FieldBox} from '../06.patterns/fields/FieldLayout.js';
import {defaultFieldLayout,validateFieldLayout,fieldLayoutStyles,fieldLabelColumnWidths,defaultFieldLabelColumnWidth,fieldLabelColumnVariables} from '../field-layout.js';
import {FieldRow} from '../06.patterns/fields/FieldRow.js';
import {defaultFieldPolicy,validateFields,fieldVariables,compileFields,fieldColourRequest,resolveFieldAppearance,resolveFieldColours,fieldStates,fieldColourParts,fieldSizeRanges,fieldMotionParts,fieldAnatomies,type FieldPolicy} from '../fields.js';
import {colourRoles,type ColourRole,type HexColour} from '../01.tokens/colour-roles.js';
import {defaultTextAreaSettings,defaultDropdownSettings,defaultDropdownPopupWidth,dropdownPopupWidthModes,dropdownPopupWidthRange,validateTextAreaSettings,validateDropdownSettings,dropdownOptionPaint,dropdownOptionState,defaultSliderSettings,validateSliderSettings} from '../field-elements.js';
import {SimpleSelect,SimpleSelectThumbnail} from '../07.components/Fields/SimpleSelect.js';
import {MultiSelectSimple,MultiSelectPanel} from '../07.components/Fields/MultiSelect.js';
import {resolveSelectionPanel,validateSelectionPanelOverrides} from '../field-elements.js';
import {defaultSidePanelPolicy} from '../surfaces.js';
import {ControlSizingScope} from '../04.providers/ControlSizingScope.js';
import {Button,IconButton,Link} from '../07.components/Actions/Actions.js';
import {defaultControlSizingPolicy,controlSizes,resolveControlSizing} from '@kanbien/design-system-contracts/foundations';
import {applyFieldControlSizing,fieldControlSizingVariables} from '../fields.js';

test('shared control size scopes cover every control family and preserve unconfigured markup',()=>{
 const choices=[{value:'one',label:'One'},{value:'two',label:'Two'}];
 const controls=[<Button key="button">Action</Button>,<IconButton key="icon" aria-label="Add">+</IconButton>,<Link key="link" href="/next">Next</Link>,
  <TextInput key="text" id="text" label="Text"/>,<TextArea key="area" id="area" label="Area"/>,<Checkbox key="check" id="check" label="Check"/>,
  <RadioGroup key="radio" id="radio" name="radio" label="Radio" options={choices}/>,<Select key="native" id="native" label="Native" options={choices}/>,
  <SimpleSelect key="simple" id="simple" label="Simple" options={choices}/>,<SimpleSelectThumbnail key="thumbnail" id="thumbnail" label="Thumbnail" options={choices.map(o=>({...o,thumbnail:'/sample.png'}))}/>,
  <MultiSelectSimple key="multi" id="multi" label="Multi" options={choices}/>,<MultiSelectPanel key="panel" id="panel" label="Panel" options={choices}/>];
 for(const control of controls){
  const old=renderToStaticMarkup(control);assert.doesNotMatch(old,/data-ds-control-size|--ds-control-font-size|controlSize=/);
  for(const size of controlSizes){
   const html=renderToStaticMarkup(<ControlSizingScope size={size}>{control}</ControlSizingScope>),m=defaultControlSizingPolicy.presets[size];
   assert.match(html,new RegExp('data-ds-control-size="'+size+'"'));
   assert.match(html,new RegExp('--ds-control-font-size:'+m.fontSize+'rem'));
   assert.match(html,new RegExp('--ds-control-height:'+m.height+'rem'));
   assert.doesNotMatch(html,/controlSize=|data-ds-control-size="inherit"/);
  }
  assert.equal(renderToStaticMarkup(control),old);
 }
 const nested=renderToStaticMarkup(<ControlSizingScope size="small"><ControlSizingScope><TextInput id="nested" label="Nested"/></ControlSizingScope></ControlSizingScope>);
 assert.match(nested,/data-ds-control-size="small"/);assert.doesNotMatch(nested,/data-ds-control-size="medium"/);
 for(const [control,size]of [[<Button size="large">Legacy explicit</Button>,'large'],[<TextInput label="Own" controlSize="large"/>,'large'],[<Checkbox label="Own check" controlSize="medium"/>,'medium'],[<SimpleSelect label="Own select" controlSize="large" options={choices}/>,'large'],[<MultiSelectPanel label="Own panel" controlSize="large" options={choices}/>,'large']] as const){
  const html=renderToStaticMarkup(<ControlSizingScope size="small">{control}</ControlSizingScope>),sizes=[...html.matchAll(/data-ds-control-size="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(sizes[0],size);
  if(control.type===MultiSelectPanel)assert.match(html,/data-ds-control-size="large" data-ds-field-kind="checkbox"/);
 }
 assert.match(renderToStaticMarkup(<Button size="small" controlSize="large">Common choice wins</Button>),/data-ds-control-size="large"/);
 for(const control of [<Button controlSize={'unknown' as never}>Bad</Button>,<TextInput label="Bad" controlSize={null as never}/>,<RadioGroup name="bad" label="Bad" options={choices} controlSize={'2rem' as never}/>,<SimpleSelect label="Bad" options={choices} controlSize={'tiny' as never}/>,<MultiSelectSimple label="Bad" options={choices} controlSize={false as never}/>])assert.throws(()=>renderToStaticMarkup(control),/surfaces.policy/);
 assert.throws(()=>renderToStaticMarkup(<ControlSizingScope policy={null as never}><Button>Bad policy</Button></ControlSizingScope>),/surfaces.policy/);
 assert.throws(()=>renderToStaticMarkup(<ControlSizingScope {...{style:{color:'red'}} as any}><Button>Bad scope</Button></ControlSizingScope>),/design.settings/);
 for(const control of [<Button {...{style:{height:1}} as any}>Bad</Button>,<TextInput label="Bad" {...{style:{height:1}} as any}/>,<SimpleSelect label="Bad" options={choices} {...{style:{height:1}} as any}/>])assert.throws(()=>renderToStaticMarkup(<ControlSizingScope>{control}</ControlSizingScope>));
});
test('shared field size mapping counts shell chrome inside height and retains authored numeric overrides',()=>{
 const small=resolveControlSizing('small'),base=resolveFieldAppearance(defaultFieldPolicy,'select');
 const scoped=applyFieldControlSizing(base,small);
 assert.deepEqual(scoped.sizes,{minHeight:2.25,choice:1,chevron:1.09375});
 const inset=fieldControlSizingVariables({...scoped,insetEdge:true},small,'select',true);
 assert.equal(inset['--ds-field-size-minHeight'],'1.625rem');
 assert.equal(inset['--ds-field-size-paddingBlock'],'0.15625rem');
 assert.equal(inset['--ds-control-height'],'2.25rem');
 assert.equal(Object.hasOwn(defaultFieldPolicy,'sizes'),false);
 const authored=applyFieldControlSizing(resolveFieldAppearance({...defaultFieldPolicy,paddingInline:'1.25rem',sizes:{minHeight:4,paddingBlock:.75,choice:2,controlText:1.25,chevron:1.5}},'text'),small);
 assert.equal(authored.sizes?.minHeight,4);assert.equal(authored.sizes?.choice,2);assert.equal(authored.sizes?.controlText,1.25);
 const variables=fieldControlSizingVariables(authored,small,'text');
 assert.equal(variables['--ds-control-height'],'4rem');assert.equal(variables['--ds-field-size-paddingBlock'],'0.75rem');assert.equal(variables['--ds-field-padding-inline'],'1.25rem');
 const html=renderToStaticMarkup(<ControlSizingScope size="small"><FieldsScope policy={{...defaultFieldPolicy,elements:{checkbox:{sizes:{choice:2}}}}}><Checkbox id="override-check" label="Override"/></FieldsScope></ControlSizingScope>);
 assert.match(html,/--ds-field-size-choice:2rem/);assert.match(html,/data-ds-control-size="small"/);
});
test('selection panel overrides preserve inherited settings and reject unsupported layouts',()=>{
 const legacy=validateDropdownSettings(defaultDropdownSettings);assert.equal(legacy.selectionPanel,undefined);
 const base={...defaultSidePanelPolicy,width:'quarter' as const,side:'start' as const};
 const inherited=resolveSelectionPanel(base);assert.equal(inherited.width,'quarter');assert.equal(inherited.side,'start');assert.equal(inherited.mode,'overlay');
 const selectionPanel=validateSelectionPanelOverrides({width:'half',heightLimits:{minimum:'content',maximum:'viewport'},mobile:{mode:'side-overlay'},showHeader:false});
 const settings=validateDropdownSettings({...legacy,selectionPanel});
 assert.deepEqual(validateDropdownSettings(JSON.parse(JSON.stringify(settings))),settings);
 const resolved=resolveSelectionPanel(base,settings.selectionPanel);assert.equal(resolved.width,'half');assert.equal(resolved.side,'start');assert.equal(resolved.showHeader,false);assert.equal(resolved.mobile?.mode,'side-overlay');assert.equal(base.width,'quarter');
 for(const raw of [{mode:'docked'},{height:'viewport'},{mobile:{mode:'top-push'}},{mobile:{mode:'side-overlay',height:'content'}},{width:'not-a-width'},{showHeader:'yes'},{unknown:true},null])assert.throws(()=>validateSelectionPanelOverrides(raw));
 assert.equal(resolveSelectionPanel({...base,width:'three-quarters' as const},selectionPanel).width,'half');
 assert.equal(resolveSelectionPanel({...base,width:'three-quarters' as const},{}).width,'three-quarters');
});
import {dropdownVariables,dropdownOptionColours} from '@kanbien/design-system-contracts/design/dropdown-variables';
import {fieldOptionLimit} from '@kanbien/design-system-contracts/design/fields';
test('multi-select settings are closed and portable while native values remain app data',()=>{
 const choices=[{value:'studio',label:'Studio',description:'A workspace'},{value:'team',label:'Team'},{value:'off',label:'Unavailable',disabled:true}];
 assert.equal(validateDropdownSettings(defaultDropdownSettings).multiSelect,undefined);
 for(const selectedFirst of [false,true])for(const separateSelected of [false,true]){
  const dropdown=validateDropdownSettings({...defaultDropdownSettings,multiSelect:{selectedFirst,separateSelected}});
  assert.ok(Object.isFrozen(dropdown.multiSelect));
  const policy=validateFields({...defaultFieldPolicy,elements:{select:{dropdown}}});assert.deepEqual(validateFields(JSON.parse(JSON.stringify(policy))),policy);
  for(const Control of [MultiSelectSimple,MultiSelectPanel]){
   const html=renderToStaticMarkup(<FieldsScope policy={policy}><Control id="plans" label="Plans" name="plans" options={choices} defaultValue={['studio','team']} helperText="Choose any." error="Review these choices."/></FieldsScope>);
   assert.match(html,/<select[^>]*multiple=""[^>]*name="plans"/);assert.match(html,/type="checkbox"/);assert.match(html,/aria-invalid="true"/);assert.match(html,/aria-describedby="plans-help plans-error"/);assert.match(html,/value="studio" selected=""/);assert.match(html,/value="team" selected=""/);
  }
 }
 for(const multiSelect of [undefined,null,{}, {selectedFirst:'yes',separateSelected:false},{selectedFirst:true,separateSelected:undefined},{selectedFirst:false,separateSelected:false,extra:1}])assert.throws(()=>validateDropdownSettings({...defaultDropdownSettings,multiSelect}),/fields.policy/);
 for(const patch of [{value:['unknown']},{value:['studio','studio']},{value:'studio'},{value:['studio'],defaultValue:[]},{style:{}},{onValueChange:'invalid'}])assert.throws(()=>renderToStaticMarkup(<MultiSelectSimple label="Plans" options={choices} {...patch as any}/>),/fields.props/);
});
test('select row height is shared, optional, bounded and portable without thumbnails',()=>{
 assert.equal(Object.hasOwn(validateDropdownSettings(defaultDropdownSettings),'rowLines'),false);
 for(const rowLines of [1,2,3] as const){
  const dropdown=validateDropdownSettings({...defaultDropdownSettings,rowLines});
  const policy=validateFields({...defaultFieldPolicy,elements:{select:{dropdown}}});
  assert.deepEqual(validateFields(JSON.parse(JSON.stringify(policy))),policy);
  assert.ok(Object.isFrozen(dropdown));
  const html=renderToStaticMarkup(<FieldsScope policy={policy}><SimpleSelect label="Plan" options={[{value:'one',label:'One'}]}/></FieldsScope>);
  assert.match(html,new RegExp('--ds-dropdown-row-lines:'+rowLines));
  assert.doesNotMatch(html,/class="ds-simple-select__thumbnail"/);
 }
 for(const rowLines of [undefined,null,0,4,1.5,NaN,Infinity,'2'])assert.throws(()=>validateDropdownSettings({...defaultDropdownSettings,rowLines}),/fields.policy/);
});
test('thumbnail select shares select policy and validates portable geometry without saving content',()=>{
 const choices=[{value:'studio',label:'Studio',description:'A shared workspace',thumbnail:'/studio.jpg'},{value:'team',label:'Team',thumbnail:'https://example.test/team.png',disabled:true}];
 assert.equal(validateDropdownSettings(defaultDropdownSettings).thumbnail,undefined);
 for(const lines of [1,2,3] as const)for(const shape of ['square','circle'] as const){
  const source={lines,shape},dropdown=validateDropdownSettings({...defaultDropdownSettings,thumbnail:source});
  const policy=validateFields({...defaultFieldPolicy,labelPlacement:'replacement',floatingLabel:true,elements:{select:{dropdown}}});
  assert.deepEqual(validateFields(JSON.parse(JSON.stringify(policy))),policy);assert.ok(Object.isFrozen(dropdown.thumbnail));assert.notEqual(source,dropdown.thumbnail);
  assert.equal(fieldVariables(policy,'select')['--ds-dropdown-thumbnail-lines'],String(lines));
  assert.equal(fieldVariables(policy,'select')['--ds-dropdown-thumbnail-radius'],shape==='circle'?'50%':'0px');
  const html=renderToStaticMarkup(<FieldsScope policy={policy}><SimpleSelectThumbnail id="media" label="Workspace" name="workspace" options={choices} defaultValue="studio" error="Choose a workspace."/></FieldsScope>);
  assert.match(html,/data-ds-field-kind="select"/);assert.match(html,/data-ds-animated-label="true"/);assert.match(html,/data-thumbnail="true"/);assert.match(html,/src="\/studio.jpg" alt="" draggable="false"/);assert.match(html,/aria-invalid="true"/);assert.match(html,/name="workspace"/);assert.match(html,/value="studio" selected=""/);assert.match(html,/aria-disabled="true"/);
  assert.doesNotMatch(JSON.stringify(policy),/studio.jpg|example.test/);
  assert.doesNotMatch(renderToStaticMarkup(<FieldsScope policy={policy}><SimpleSelect label="Plain" options={[{value:'one',label:'One'}]}/></FieldsScope>),/class="ds-simple-select__thumbnail"/);
 }
 for(const thumbnail of [undefined,null,{}, {lines:0,shape:'square'},{lines:4,shape:'square'},{lines:1.5,shape:'circle'},{lines:NaN,shape:'square'},{lines:1,shape:'oval'},{lines:1,shape:'square',width:40}])assert.throws(()=>validateDropdownSettings({...defaultDropdownSettings,thumbnail}),/fields.policy/);
 for(const thumbnail of [undefined,'',' javascript:alert(1)','javascript:alert(1)','file:///tmp/image.png','data:text/html,unsafe',12])assert.throws(()=>renderToStaticMarkup(<SimpleSelectThumbnail label="Workspace" options={[{...choices[0]!,thumbnail} as any]}/>),/fields.props/);
 assert.throws(()=>renderToStaticMarkup(<SimpleSelect label="Plain" options={choices}/>),/fields.props/);
 const border={width:2,style:'double' as const,colour:'accent.background' as const,steps:-2};
 assert.deepEqual(validateDropdownSettings({...defaultDropdownSettings,thumbnail:{lines:2,shape:'circle',border}}).thumbnail?.border,border);
 for(const patch of [{width:-1},{width:5},{width:NaN},{style:'ridge'},{colour:'#123456'},{steps:26},{steps:.5},{extra:true}])assert.throws(()=>validateDropdownSettings({...defaultDropdownSettings,thumbnail:{lines:1,shape:'square',border:{...border,...patch}}}),/fields.policy/);
});
test('slider settings are a closed, frozen, portable slider-kind element setting',()=>{
 const slider=validateSliderSettings({marks:{shape:'segment',position:'below'},stepLabels:{show:'all',position:'above',selected:'bubble',size:1.25},value:'thumb',track:{height:.5,roundness:0,fill:false},thumb:{shape:'bar',size:2}});
 assert.ok(Object.isFrozen(slider)&&Object.isFrozen(slider.marks)&&Object.isFrozen(slider.stepLabels)&&Object.isFrozen(slider.track)&&Object.isFrozen(slider.thumb));
 assert.deepEqual(validateSliderSettings(JSON.parse(JSON.stringify(defaultSliderSettings))),defaultSliderSettings);
 const policy=validateFields({...defaultFieldPolicy,elements:{slider:{slider}}});
 assert.deepEqual(validateFields(JSON.parse(JSON.stringify(policy))),policy);
 assert.deepEqual(resolveFieldAppearance(policy,'slider').slider,slider);assert.equal(resolveFieldAppearance(policy,'text').slider,undefined);
 for(const patch of [{marks:{shape:'star',position:'track'}},{marks:{shape:'dot',position:'left'}},{stepLabels:{...slider.stepLabels,show:'some'}},{stepLabels:{...slider.stepLabels,selected:'italic'}},{stepLabels:{...slider.stepLabels,size:2}},{value:'tooltip'},{track:{...slider.track,height:0}},{track:{...slider.track,roundness:1.5}},{track:{...slider.track,fill:'yes'}},{thumb:{shape:'circle',size:NaN}},{thumb:{shape:'circle'}},{marks:undefined},{extra:true}])
  assert.throws(()=>validateSliderSettings({...defaultSliderSettings,...patch}),/fields.policy/);
});
test('slider renders one native range input whose look follows the saved slider settings',()=>{
 const levels=[{value:1,label:'Low'},{value:2,label:'Medium'},{value:3,label:'High'}];
 const html=renderToStaticMarkup(<Slider label="Volume" min={1} max={3} step={1} defaultValue={3} marks={levels} helperText="Pick a level."/>);
 assert.equal((html.match(/<input/g)??[]).length,1);assert.match(html,/type="range"/);assert.match(html,/min="1"/);assert.match(html,/max="3"/);assert.match(html,/step="1"/);
 assert.match(html,/<label class="ds-field__label" for="(field-[^"]+)"/);assert.match(html,/aria-valuetext="High"/);assert.match(html,/aria-describedby="field-[^"]+-help"/);
 assert.match(html,/data-ds-field-kind="slider"/);assert.match(html,/--ds-slider-thumb-size:1.25rem/);assert.match(html,/--ds-slider-progress:1/);
 assert.match(html,/data-ds-slider-marks="dot"/);assert.equal((html.match(/class="ds-slider__mark"/g)??[]).length,3);
 assert.equal((html.match(/class="ds-slider__step-label"/g)??[]).length,2,'default shows the two end labels');assert.match(html,/data-edge="end" data-selected="true"[^>]*>High</);
 assert.match(html,/class="ds-field__label-row"[\s\S]*class="ds-slider__value" aria-hidden="true">High</);
 const slider={...defaultSliderSettings,marks:{shape:'segment' as const,position:'track' as const},stepLabels:{...defaultSliderSettings.stepLabels,show:'all' as const,selected:'bubble' as const},value:'thumb' as const,thumb:{shape:'bar' as const,size:2}};
 const styled=renderToStaticMarkup(<FieldsScope policy={{...defaultFieldPolicy,labelPlacement:'inside',elements:{slider:{slider}}}}><Slider label="Volume" min={1} max={3} step={1} value={2} marks={levels}/></FieldsScope>);
 assert.equal((styled.match(/class="ds-slider__segment"/g)??[]).length,2);assert.doesNotMatch(styled,/ds-slider__mark"/);assert.match(styled,/data-ds-slider-thumb="bar"/);assert.match(styled,/--ds-slider-thumb-size:2rem/);
 assert.match(styled,/class="ds-slider__bubble" aria-hidden="true">Medium</);assert.doesNotMatch(styled,/ds-slider__value/);assert.equal((styled.match(/class="ds-slider__step-label"/g)??[]).length,3);
 assert.doesNotMatch(styled,/data-ds-label-placement|ds-field__body/,'slider keeps a plain label row');
 const smooth=renderToStaticMarkup(<Slider label="Warmth" formatValue={v=>v+'°'} defaultValue={20}/>);
 assert.match(smooth,/step="any"/);assert.doesNotMatch(smooth,/ds-slider__mark"/);assert.match(smooth,/aria-valuetext="20°"/);assert.match(smooth,/>0°</);assert.match(smooth,/>100°</);
 assert.doesNotMatch(renderToStaticMarkup(<Slider label="Fine" min={0} max={10} step={0.1}/>),/ds-slider__mark"/,'more steps than the mark limit look smooth');
 assert.match(renderToStaticMarkup(<Slider label="Plain" defaultValue={40}/>),/value="40"(?![^>]*aria-valuetext)/);
 for(const props of [{min:5,max:5},{min:0,max:10,step:0},{step:-1},{step:NaN},{value:1,defaultValue:2},{value:101},{defaultValue:-1},{marks:[{value:1,label:' '}]},{marks:[{value:1,label:'A'},{value:1,label:'B'}]},{marks:[{value:200,label:'Far'}]},{marks:[{value:1,label:'A',extra:true}]},{style:{}},{'aria-label':'x'}])
  assert.throws(()=>renderToStaticMarkup(<Slider label="Bad" {...props as any}/>),/fields.props/);
 const vars=fieldVariables({...defaultFieldPolicy,elements:{slider:{slider:{...defaultSliderSettings,track:{height:.5,roundness:.5,fill:true}}}}},'slider');
 assert.equal(vars['--ds-slider-track-height'],'0.5rem');assert.equal(vars['--ds-slider-track-radius'],'0.125rem');assert.equal(Object.hasOwn(fieldVariables(defaultFieldPolicy,'text'),'--ds-slider-track-height'),false);
 assert.equal(readFileSync(new URL('../06.patterns/fields/slider.css',import.meta.url),'utf8'),sliderStyles());
});
test('textarea dimensions validate ordered units, freeze settings and remain portable',()=>{
 const textarea=validateTextAreaSettings({...defaultTextAreaSettings,grow:true,width:{unit:'characters',min:20,initial:60,max:100}});
 const policy=validateFields({...defaultFieldPolicy,elements:{textarea:{textarea}}});
 assert.deepEqual(validateFields(JSON.parse(JSON.stringify(policy))),policy);assert.ok(Object.isFrozen(textarea.height));
 const vars=fieldVariables(policy,'textarea');assert.equal(vars['--ds-textarea-width-initial'],'60ch');assert.match(vars['--ds-textarea-height-max']!,/12lh/);assert.equal(vars['--ds-textarea-resize'],'none');
 assert.equal(Object.hasOwn(fieldVariables(defaultFieldPolicy,'textarea'),'--ds-textarea-height-max'),false);
 for(const resize of ['none','vertical','horizontal','both'] as const){
  const resized=validateTextAreaSettings({...textarea,resize});
  assert.equal(fieldVariables({...defaultFieldPolicy,textarea:resized},'textarea')['--ds-textarea-resize'],resize);
  assert.deepEqual(validateTextAreaSettings(JSON.parse(JSON.stringify(resized))),resized);
 }
 for(const resize of [undefined,null,'diagonal'])assert.throws(()=>validateTextAreaSettings({...textarea,resize}),/fields.policy/);
 const gridPolicy={...defaultFieldPolicy,layout:{span:12 as const,gap:'contentGap' as const,maxSpan:12 as const},elements:{textarea:{textarea:defaultTextAreaSettings}}};
 const grid=renderToStaticMarkup(<FieldsScope policy={gridPolicy}><FieldGrid><FieldBox kind="textarea"><TextArea label="Full width"/></FieldBox></FieldGrid></FieldsScope>);
 assert.match(grid,/data-span="24"/);assert.equal(fieldVariables(gridPolicy,'textarea')['--ds-textarea-width-initial'],'100%');
 assert.throws(()=>validateTextAreaSettings({...textarea,width:{unit:'grid',min:1,initial:12.5,max:24}}),/fields.policy/);
 assert.throws(()=>validateTextAreaSettings({...textarea,width:{unit:'grid',min:1,initial:24,max:25}}),/fields.policy/);
 const viewport=validateTextAreaSettings({...textarea,height:{unit:'viewport',min:10,initial:20,max:60},width:{unit:'viewport',min:20,initial:40,max:80}});
 assert.equal(fieldVariables({...defaultFieldPolicy,textarea:viewport},'textarea')['--ds-textarea-height-initial'],'20dvh');
 for(const invalid of [{grow:'yes'},{grow:undefined},{extra:1},{height:{unit:'px',min:1,initial:2,max:3}},{height:{unit:'lines',min:5,initial:2,max:8}},{width:{unit:'viewport',min:1,initial:80,max:101}},{height:{unit:'lines',min:1,initial:NaN,max:3}},{width:{unit:'characters',min:1,initial:2,max:Infinity}}])assert.throws(()=>validateTextAreaSettings({...textarea,...invalid}),/fields.policy/);
 const html=renderToStaticMarkup(<FieldsScope policy={policy}><TextArea label="Notes" name="notes" error="Write a note."/></FieldsScope>);assert.match(html,/<textarea/);assert.match(html,/aria-invalid="true"/);assert.match(html,/ds-scrollbar--minor/);
});
test('dropdown appearance is closed, detached, inherited and round trips without selections',()=>{
 const {popupWidth:defaultWidth,...legacy}=defaultDropdownSettings;
 assert.deepEqual(defaultWidth,{mode:'content',max:24});assert.ok(Object.isFrozen(defaultWidth));
 assert.ok(Object.isFrozen(dropdownPopupWidthModes));assert.ok(Object.isFrozen(dropdownPopupWidthRange));
 const inherited=validateDropdownSettings(legacy);assert.equal(Object.hasOwn(inherited,'popupWidth'),false);
 assert.equal(dropdownVariables({...defaultFieldPolicy,dropdown:inherited},null)['--ds-dropdown-width-limit'],defaultDropdownPopupWidth.max+'rem');
 for(const mode of dropdownPopupWidthModes)for(const max of [dropdownPopupWidthRange.minimum,defaultDropdownPopupWidth.max,dropdownPopupWidthRange.maximum]){
  const source={mode,max},dropdown=validateDropdownSettings({...legacy,popupWidth:source});
  assert.deepEqual(dropdown.popupWidth,source);assert.notEqual(dropdown.popupWidth,source);assert.ok(Object.isFrozen(dropdown.popupWidth));
  const fields=validateFields({...defaultFieldPolicy,dropdown,elements:{select:{dropdown}}});
  assert.deepEqual(validateFields(JSON.parse(JSON.stringify(fields))),fields);
  const resolved=resolveFieldAppearance(fields,'select'),variables=dropdownVariables(resolved,null);
  assert.equal(variables['--ds-dropdown-width-limit'],mode==='content'?max+'rem':'0rem');
  assert.equal(variables['--ds-dropdown-width'],'max-content');
  const choices=[{value:'one',label:'One'}];
  for(const control of [<SimpleSelect label="Width example" options={choices}/>,<SimpleSelectThumbnail label="Width example" options={choices.map(o=>({...o,thumbnail:'/example.png'}))}/>,<MultiSelectSimple label="Width example" options={choices}/>,<MultiSelectPanel label="Width example" options={choices}/>]){
   const html=renderToStaticMarkup(<FieldsScope policy={fields}>{control}</FieldsScope>);
   assert.ok(html.includes('--ds-dropdown-width-limit:'+variables['--ds-dropdown-width-limit']));assert.ok(html.includes('--ds-dropdown-width:'+variables['--ds-dropdown-width']));
  }
 }
 for(const popupWidth of [undefined,null,{}, {mode:'other',max:24},{mode:'content'}, {mode:'content',max:'24'}, {mode:'content',max:NaN},{mode:'content',max:Infinity},{mode:'content',max:24.5},{mode:'content',max:dropdownPopupWidthRange.minimum-1},{mode:'trigger',max:dropdownPopupWidthRange.maximum+1},{mode:'content',max:24,extra:true}]){
  assert.throws(()=>validateDropdownSettings({...legacy,popupWidth}),/fields.policy/);
  assert.throws(()=>validateFields({...defaultFieldPolicy,elements:{select:{dropdown:{...legacy,popupWidth}}}}),/fields.policy/);
 }
 const dropdown=validateDropdownSettings({...defaultDropdownSettings,search:true,arrow:'triangle',searchHeader:{surface:'surface.section',surfaceSteps:-2},options:{hover:{surface:'accent.subtle',text:'accent.on-subtle',surfaceSteps:2,textSteps:-2}}});
 assert.ok(Object.isFrozen(dropdown.searchHeader));
 assert.equal(validateDropdownSettings(defaultDropdownSettings).searchHeader,undefined);
 for(const searchHeader of [undefined,null,{surface:'#ffffff',surfaceSteps:0},{surface:'surface.raised',surfaceSteps:1.5},{surface:'surface.raised',surfaceSteps:26},{surface:'surface.raised',surfaceSteps:0,extra:1}])assert.throws(()=>validateDropdownSettings({...dropdown,searchHeader}),/fields.policy/);
 assert.ok(Object.isFrozen(dropdown.separator));assert.ok(Object.isFrozen(dropdown.options?.hover));
 const policy=validateFields({...defaultFieldPolicy,elements:{select:{dropdown}}});assert.deepEqual(validateFields(JSON.parse(JSON.stringify(policy))),policy);
 assert.equal(resolveFieldAppearance(policy,'select').dropdown?.search,true);
 assert.equal(dropdownOptionPaint(dropdown,'hover',{surface:'surface.page'}).surface,'accent.subtle');
 assert.equal(dropdownOptionPaint(dropdown,'rest',{text:'text.secondary'}).text,'text.secondary');
 for(const invalid of [{arrow:'plus'},{arrowBehaviour:'spin'},{search:undefined},{minHeight:20,maxHeight:10},{maxHeight:Infinity},{surface:'#FFFFFF'},{surfaceSteps:1.5},{separator:{...dropdown.separator,width:0}},{duration:501},{hoverEffect:'flash'},{options:{rest:{surface:'surface.page',text:'text.primary',surfaceSteps:0,textSteps:99}}}])assert.throws(()=>validateDropdownSettings({...dropdown,...invalid}),/fields.policy/);
});
test('custom single select preserves native Select and exposes labelled form and listbox semantics',()=>{
 const choices=[{label:'One',value:'one'},{label:'Unavailable',value:'two',disabled:true}];
 const html=renderToStaticMarkup(<SimpleSelect id="plan" label="Plan" options={choices} defaultValue="one" required name="plan" helperText="Choose a plan."/>);
 assert.match(html,/role="combobox"/);assert.match(html,/id="plan-list"/);assert.doesNotMatch(html,/<button[^>]+aria-controls=/);assert.match(html,/role="listbox"/);assert.match(html,/popover="auto"/);assert.match(html,/aria-disabled="true"/);assert.match(html,/aria-describedby="plan-help"/);assert.match(html,/<select[^>]+aria-hidden="true"[^>]+name="plan"/);assert.match(html,/<option value="one" selected=""/);
 const native=renderToStaticMarkup(<Select label="Native" options={choices}/>);assert.match(native,/<select/);assert.doesNotMatch(native,/role="combobox"|popover/);
 const searchable=renderToStaticMarkup(<FieldsScope policy={{...defaultFieldPolicy,dropdown:{...defaultDropdownSettings,search:true}}}><SimpleSelect id="search-plan" label="Plan" options={choices}/></FieldsScope>);
 assert.match(searchable,/<button[^>]+role="combobox"[^>]+aria-haspopup="dialog"/);
 assert.match(searchable,/class="ds-dropdown-surface__header" data-ds-surface="dropdown-header"><input/);
 assert.match(searchable,/class="ds-dropdown-surface__body ds-scrollbar--minor"><div role="listbox"/);
 assert.doesNotMatch(searchable,/class="ds-field__control ds-simple-select__search"/);
 const floating=renderToStaticMarkup(<FieldsScope policy={{...defaultFieldPolicy,labelPlacement:'replacement',floatingLabel:true}}><SimpleSelect id="floating-plan" label="Plan" options={choices} defaultValue="one"/></FieldsScope>);
 assert.match(floating,/data-ds-animated-label="true"/);assert.match(floating,/data-ds-label-filled="true"/);assert.match(floating,/class="ds-field__label-space"/);
 assert.throws(()=>renderToStaticMarkup(<SimpleSelect label="Plan" options={choices} value="unknown"/>),/fields.props/);
 assert.throws(()=>renderToStaticMarkup(<SimpleSelect label="Plan" options={choices} value="one" defaultValue="one"/>),/fields.props/);
 assert.throws(()=>renderToStaticMarkup(<SimpleSelect label="Plan" options={choices} {...{style:{}} as any}/>),/fields.props/);
});
test('floating and disappearing labels retain validated portable settings and native names',()=>{
 const policy:FieldPolicy={...defaultFieldPolicy,labelPlacement:'inside',floatingLabel:true,floatingLabelDuration:240,floatingLabelScale:.8,disappearingLabel:true};
 const parsed=validateFields(policy);assert.deepEqual(parsed,policy);assert.deepEqual(validateFields(JSON.parse(JSON.stringify(parsed))),parsed);
 const vars=fieldVariables(parsed);assert.equal(vars['--ds-field-label-duration'],'240ms');assert.equal(vars['--ds-field-label-scale'],'0.8');
 assert.equal(fieldVariables(defaultFieldPolicy)['--ds-field-label-scale'],'0.85');
 const html=renderToStaticMarkup(<FieldsScope policy={parsed}><TextInput id="floating" label="Project name"/><TextArea id="notes" label="Notes"/></FieldsScope>);
 assert.match(html,/data-ds-label-overlay="true"/);assert.match(html,/data-ds-disappearing-label="true"/);assert.match(html,/<label class="ds-field__label" for="floating"/);assert.match(html,/placeholder=" "/);assert.doesNotMatch(html,/<label[^>]*aria-hidden/);assert.match(html,/class="ds-field__label-space" aria-hidden="true"/);
 assert.equal(resolveFieldAppearance({...parsed,elements:{text:{floatingLabel:false,disappearingLabel:false}}},'text').disappearingLabel,false);
 for(const patch of [{disappearingLabel:'yes'},{disappearingLabel:undefined},{floatingLabelDuration:-1},{floatingLabelDuration:501},{floatingLabelDuration:NaN},{floatingLabelScale:.74},{floatingLabelScale:1.01},{floatingLabelScale:Infinity}])assert.throws(()=>validateFields({...policy,...patch}),/fields.policy/);
});
test('inset edges, independent text sizes and replacement labels share the portable policy',()=>{
 const p:FieldPolicy={...defaultFieldPolicy,insetEdge:true,labelPlacement:'replacement',sizes:{controlText:1.25,label:1.5,placeholder:.875,helper:.8,insetGap:.25,insetWidth:.125},colours:{focus:{surface:'accent.subtle'}},colourSteps:{focus:{surface:-1}}};
 const v=validateFields(p);assert.deepEqual(v,p);assert.ok(Object.isFrozen(v.sizes));
 assert.deepEqual(validateFields(JSON.parse(JSON.stringify(v))),v);
 const vars=fieldVariables(v);assert.equal(vars['--ds-field-size-label'],'1.5em');assert.equal(vars['--ds-field-size-placeholder'],'0.7em');assert.equal(vars['--ds-field-size-insetGap'],'0.25rem');
 const html=renderToStaticMarkup(<FieldsScope policy={v}><TextInput id="name" label="Name"/><TextArea label="Description" placeholder="Longer notes"/><Select label="Access" options={[{label:'One',value:'one'}]}/></FieldsScope>);
 assert.match(html,/data-ds-inset-edge="true"/);assert.match(html,/data-ds-label-placement="replacement"/);assert.match(html,/<label class="ds-field__label" for="name"/);assert.match(html,/placeholder=" "/);
 const roles=Object.fromEntries(colourRoles.map(role=>[role,'#FFFFFF'])) as unknown as Record<ColourRole,HexColour>;roles['accent.subtle']='#D4EAFF';
 assert.deepEqual(resolveFieldColours(v,roles,'active').surface,resolveFieldColours(v,roles,'focus').surface);
 assert.equal(resolveFieldAppearance({...v,elements:{text:{insetEdge:false}}},'text').insetEdge,false);
 for(const patch of [{insetEdge:undefined},{insetEdge:'yes'},{sizes:{placeholder:.5}},{sizes:{placeholder:Infinity}},{sizes:{insetGap:.6}},{sizes:{insetWidth:0}}])assert.throws(()=>validateFields({...p,...patch}),/fields.policy/);
});
test('field layout preserves old settings and validates shared spans and gaps independently of a catalogue',()=>{
 assert.equal(defaultFieldLabelColumnWidth,'half');assert.ok(Object.isFrozen(fieldLabelColumnWidths));
 assert.equal(Object.hasOwn(validateFields(defaultFieldPolicy),'labelColumnWidth'),false);
 const expected={content:'fit-content(50%) minmax(0,1fr)',quarter:'minmax(0,6fr) minmax(0,18fr)',third:'minmax(0,8fr) minmax(0,16fr)',half:'minmax(0,12fr) minmax(0,12fr)'};
 assert.equal(fieldVariables(defaultFieldPolicy)['--ds-field-label-columns'],expected.half);
 for(const labelColumnWidth of fieldLabelColumnWidths){
  const policy=validateFields({...defaultFieldPolicy,labelPlacement:'beside',labelColumnWidth,elements:{select:{labelColumnWidth:'half'}}});
  assert.deepEqual(validateFields(JSON.parse(JSON.stringify(policy))),policy);assert.ok(Object.isFrozen(policy));
  assert.equal(fieldVariables(policy,'text')['--ds-field-label-columns'],expected[labelColumnWidth]);
  assert.equal(fieldVariables(policy,'select')['--ds-field-label-columns'],expected.half);
  assert.ok(Object.isFrozen(fieldLabelColumnVariables(labelColumnWidth)));
  const markup=renderToStaticMarkup(<FieldsScope policy={policy}><TextInput id="column-name" label="A longer field label"/><TextArea label="Notes"/><SimpleSelect label="Choices" options={[{value:'one',label:'One'}]}/><FieldRow label="Property"><SimpleSelect presentation="inline" label="Property value" options={[{value:'one',label:'One'}]}/></FieldRow></FieldsScope>);
  assert.ok(markup.includes('--ds-field-label-columns:'+expected[labelColumnWidth]));assert.match(markup,/class="ds-field-label-host"/);assert.match(markup,/class="ds-field-row__label">Property/);assert.match(markup,/for="column-name"/);
 }
 for(const labelColumnWidth of [undefined,null,'full','12rem',1,{},false]){
  assert.throws(()=>validateFields({...defaultFieldPolicy,labelColumnWidth}),/fields.policy/);
  assert.throws(()=>validateFields({...defaultFieldPolicy,elements:{text:{labelColumnWidth}}}),/fields.policy/);
 }
 const choice=renderToStaticMarkup(<FieldsScope policy={{...defaultFieldPolicy,labelPlacement:'beside'}}><Checkbox label="Keep choice layout"/><RadioGroup name="column-radio" label="Keep radio layout" options={[{value:'one',label:'One'}]}/></FieldsScope>);
 assert.doesNotMatch(choice,/ds-field-label-host/);
 for(const labelPlacement of ['above','inside','notched','replacement'] as const)assert.doesNotMatch(renderToStaticMarkup(<FieldsScope policy={{...defaultFieldPolicy,labelPlacement}}><TextInput label="Unchanged label"/></FieldsScope>),/ds-field-label-host/);
 assert.match(renderToStaticMarkup(<FieldsScope policy={{...defaultFieldPolicy,text:{labelPlacement:'beside'}}}><TextInput label="Construction fallback"/></FieldsScope>),/ds-field-label-host/);
 assert.throws(()=>renderToStaticMarkup(<FieldRow label="No styles" {...{style:{}} as any}>Value</FieldRow>),/fields.props/);
 assert.match(fieldLayoutStyles(),/@container ds-field-label \(max-width:24rem\)/);
 assert.equal(Object.hasOwn(validateFields(defaultFieldPolicy),'layout'),false);
 assert.deepEqual(defaultFieldLayout,{span:24,gap:'contentGap'});
 for(let span=1;span<=24;span++)assert.equal(validateFieldLayout({span,gap:'controlGap'}).span,span);
 const source={span:12,gap:'contentGap'},layout=validateFieldLayout(source);source.span=6;
 assert.equal(layout.span,12);assert.ok(Object.isFrozen(layout));assert.deepEqual(validateFieldLayout(layout),layout);
 for(const raw of [undefined,null,[],{},Object.create({span:12,gap:4}),{span:0,gap:4},{span:25,gap:4},{span:1.5,gap:4},{span:Infinity,gap:4},{span:'12',gap:4},{span:12},{span:12,gap:undefined},{span:12,gap:'12px'},{span:12,gap:10},{span:12,gap:NaN},{span:12,gap:4,extra:true}])assert.throws(()=>validateFields({...defaultFieldPolicy,layout:raw}),/fields.policy/);
 const html=renderToStaticMarkup(<FieldsScope policy={{...defaultFieldPolicy,layout}}><FieldGrid outlines aria-label="Example fields"><FieldBox><TextInput label="Name"/></FieldBox><FieldBox span={24}><TextArea label="Notes" error="Add details."/></FieldBox></FieldGrid></FieldsScope>);
 assert.match(html,/ds-field-grid/);assert.match(html,/role="group"/);assert.match(html,/data-field-outlines="true"/);assert.match(html,/data-span="12"/);assert.match(html,/data-span="24"/);assert.match(html,/aria-invalid="true"/);
 assert.match(fieldLayoutStyles(),/@container ds-grid \(min-width:40rem\)/);assert.match(fieldLayoutStyles(),/data-span="12"/);assert.equal(fieldLayoutStyles(),fieldLayoutStyles());
 assert.throws(()=>renderToStaticMarkup(<FieldBox span={25 as any}/>),/layout.span/);
 for(const props of [{style:{}},{columns:2},{composition:'two'},{outlines:'yes'}])assert.throws(()=>renderToStaticMarkup(<FieldGrid {...props as any}/>),/fields.props/);
});
test('field policy bounds, closed shapes and semantic colour references reject unsafe values',()=>{
 const p=validateFields({...defaultFieldPolicy,colours:{rest:{surface:'surface.page'},invalid:{border:'status.error.foreground'}}});
 assert.equal(p.colours?.rest?.surface,'surface.page');assert.ok(Object.isFrozen(p.colours?.rest));
 for(const change of [{extra:true},{radius:'calc(1rem)'},{radius:'3rem'},{borderWidth:'0rem'},{paddingInline:'.4rem'},{density:'tiny'},{focusWidth:0},{focusWidth:Infinity},{focusWidth:NaN},{focusWidth:5},{colours:undefined},{colours:null},{colours:{bad:{}}},{colours:{rest:{extra:'text.primary'}}},{colours:{rest:{text:'#FFFFFF'}}},{colours:{rest:{text:undefined}}}])assert.throws(()=>validateFields({...p,...change}),/fields.policy/);
 for(const raw of [null,[],{},Object.create({schema:'kanbien.fields/v1'})])assert.throws(()=>validateFields(raw),/fields.policy/);
});
test('complete deterministic field variables reset nested roles and preserve bounds',()=>{
 const p={...defaultFieldPolicy,radius:'1rem',density:'compact' as const,colours:{rest:{text:'accent.foreground' as const}}};
 const a=fieldVariables(p);assert.deepEqual(a,fieldVariables(p));assert.equal(a['--ds-field-rest-text'],'var(--ds-colour-accent-foreground)');
 assert.equal(a['--ds-field-min-height'],'2.5rem');assert.equal(fieldVariables(defaultFieldPolicy)['--ds-field-rest-text'],'initial');
 const fixed=['label-columns','radius','border-width','padding-inline','padding-block','min-height','focus-width','radio-ring-display','checkbox-radius','choice-hidden','choice-labelWeight','choice-labelGap','choice-labelMinimum','border-style','label-duration','label-scale','symbol-checkbox','symbol-checkboxMixed','symbol-radio','symbol-select'].map(name=>'--ds-field-'+name);
 const expected=[...fixed,'--ds-dropdown-thumbnail-lines','--ds-dropdown-thumbnail-radius',
  ...Object.keys(fieldAnatomies).map(name=>'--ds-field-anatomy-'+name),
  ...fieldStates.flatMap(state=>fieldColourParts.map(part=>'--ds-field-'+state+'-'+part)),
  ...Object.keys(fieldSizeRanges).map(name=>'--ds-field-size-'+name),
  ...fieldMotionParts.flatMap(part=>['transition','translate','scale','rotate','duration','easing'].map(name=>'--ds-field-motion-'+part+'-'+name))];
 assert.deepEqual(Object.keys(a).sort(),expected.sort());
 assert.match(compileFields(p),/--ds-field-radius:1rem;/);
 assert.match(renderToStaticMarkup(<FieldsScope policy={p}><FieldsScope><TextInput label="Name"/></FieldsScope></FieldsScope>),/--ds-field-rest-text:initial/);
});
test('anatomy stays closed and optional, inherits by key and renders actual structures',()=>{
 assert.equal(Object.hasOwn(validateFields(defaultFieldPolicy),'anatomy'),false);
 assert.equal(fieldVariables(defaultFieldPolicy)['--ds-field-anatomy-selectMenu'],'native');
 const policy:FieldPolicy={...defaultFieldPolicy,anatomy:{choice:'inset',presentation:'card'},elements:{checkbox:{anatomy:{choice:'stroke',indicatorPosition:'end'}}}};
 const resolved=resolveFieldAppearance(policy,'checkbox');assert.deepEqual(resolved.anatomy,{choice:'stroke',presentation:'card',indicatorPosition:'end'});assert.ok(Object.isFrozen(resolved.anatomy));
 const html=renderToStaticMarkup(<FieldsScope policy={policy}><Checkbox label="A clear choice" helperText="A helpful detail" defaultChecked/><Select label="Access" options={[{value:'one',label:'One',description:'First choice',group:'Available',icon:'lock'}]}/></FieldsScope>);
 assert.match(html,/data-ds-choice="stroke"/);assert.match(html,/data-ds-presentation="card"/);assert.match(html,/class="ds-choice-glyph"/);assert.match(html,/pathLength="1"/);assert.match(html,/<optgroup label="Available">/);assert.match(html,/data-description="First choice"/);
 for(const anatomy of [undefined,null,{choice:'arbitrary'},{presentation:'url(x)'},{extra:'card'},{choice:undefined},{selectMenu:'search'}])assert.throws(()=>validateFields({...policy,anatomy}),/fields.policy/);
 for(const option of [{description:undefined},{description:' '},{group:1},{icon:'upload.svg'}])assert.throws(()=>renderToStaticMarkup(<Select label="Access" options={[{value:'one',label:'One',...option} as any]}/>),/fields.props/);
});
test('radio inner ring is optional, inherits by kind and resets independently of its dot',()=>{
 const legacy=validateFields(defaultFieldPolicy);assert.equal(Object.hasOwn(legacy,'radioRing'),false);assert.equal(fieldVariables(legacy)['--ds-field-radio-ring-display'],'none');
 const p:FieldPolicy={...defaultFieldPolicy,radioRing:true,elements:{radio:{sizes:{innerRing:.8,innerRingStroke:.125},colours:{rest:{innerRing:'text.link'},checked:{innerRing:'accent.foreground'}}},checkbox:{radioRing:false}}};
 const vars=fieldVariables(p,'radio');assert.equal(vars['--ds-field-radio-ring-display'],'block');assert.equal(vars['--ds-field-size-innerRing'],'0.8');
 assert.equal(vars['--ds-field-size-innerRingStroke'],'0.125rem');assert.equal(vars['--ds-field-rest-innerRing'],'var(--ds-colour-text-link)');assert.match(decodeURIComponent(vars['--ds-field-symbol-radio']!),/r="9"/);
 assert.equal(fieldVariables({...p,elements:{radio:{radioRing:false}}},'radio')['--ds-field-radio-ring-display'],'none');
 for(const radioRing of [undefined,null,1,'true'])assert.throws(()=>validateFields({...p,radioRing}),/fields.policy/);
 assert.deepEqual(vars,fieldVariables(p,'radio'));
});
test('combined field effects preserve legacy policies, reject ambiguous lists and keep symbol masks deterministic',()=>{
 const policy:FieldPolicy={...defaultFieldPolicy,indicators:{checkbox:'cross',radio:'ring',select:'plus'},sizes:{indicatorStroke:.1875,chevron:1.5,chevronStroke:.25},motion:{indicator:{effects:['smooth','lift','grow','rotate'],duration:200,easing:'ease-out',lift:.25,scale:1.15,rotate:30}}};
 const p=validateFields(policy),vars=fieldVariables(p);
 assert.deepEqual(vars,fieldVariables(p));assert.equal(vars['--ds-field-motion-indicator-translate'],'-0.25rem');assert.equal(vars['--ds-field-motion-indicator-scale'],'1.15');assert.equal(vars['--ds-field-motion-indicator-rotate'],'30deg');
 assert.match(decodeURIComponent(vars['--ds-field-symbol-checkbox']!),/M5 5l14 14/);assert.match(decodeURIComponent(vars['--ds-field-symbol-radio']!),/r="8"/);assert.match(decodeURIComponent(vars['--ds-field-symbol-select']!),/M4 12h16/);
 assert.ok(Object.isFrozen(p.motion?.indicator?.effects));assert.deepEqual(validateFields({...policy,motion:{indicator:{effects:['grow','lift'],duration:100,easing:'linear'}}}).motion?.indicator?.effects,['lift','grow']);
 for(const motion of [{effects:['grow','grow']},{effects:['none']},{effects:['spin']},{effects:[undefined]},{effects:Array(1)},{effects:'grow'},{effects:undefined},{effects:['grow'],effect:'grow'},{lift:Infinity},{lift:.6},{scale:.9},{scale:1.26},{rotate:181},{rotate:NaN}])assert.throws(()=>validateFields({...policy,motion:{indicator:{effects:['lift'],duration:200,easing:'linear',...motion}}}),/fields.policy/);
 for(const indicators of [undefined,null,{checkbox:'dot'},{radio:'tick'},{select:'url(x)'},{extra:'tick'},{checkbox:undefined}])assert.throws(()=>validateFields({...policy,indicators}),/fields.policy/);
 const legacy:FieldPolicy={...defaultFieldPolicy,motion:{indicator:{effect:'grow',duration:200,easing:'ease-out'}}};assert.deepEqual(validateFields(legacy),legacy);assert.equal(fieldVariables(legacy)['--ds-field-motion-indicator-scale'],'1.04');
 assert.equal(fieldVariables({...policy,motion:{indicator:{effects:[],duration:200,easing:'linear'}}})['--ds-field-motion-indicator-duration'],'0ms');
 assert.equal(fieldVariables(legacy)['--ds-field-motion-indicator-transition'],'scale 200ms ease-out');assert.match(vars['--ds-field-motion-indicator-transition']!,/translate 200ms ease-out,scale 200ms ease-out,rotate 200ms ease-out/);
 assert.equal(fieldVariables({...policy,elements:{radio:{indicators:{radio:'diamond'}}}},'radio')['--ds-field-symbol-checkbox'],vars['--ds-field-symbol-checkbox']);
 const noScope=renderToStaticMarkup(<Select label="Only choice" options={[{label:'One',value:'one'}]}/>);assert.match(noScope,/class="ds-field__select"/);assert.match(noScope,/--ds-field-symbol-select:/);assert.doesNotMatch(noScope,/role="button"/);
});
test('part policies validate closed numeric bounds, motion and semantic colours for each field kind',()=>{
 const p:FieldPolicy={...defaultFieldPolicy,elements:{checkbox:{sizes:{choice:2,indicator:.5,label:1.25},motion:{indicator:{effect:'grow',duration:250,easing:'ease-out'}},colours:{checked:{indicator:'accent.foreground'},rest:{label:'text.link'}}}}};
 const valid=validateFields(p);assert.deepEqual(valid,p);assert.ok(Object.isFrozen(valid.elements?.checkbox?.motion?.indicator));
 for(const elements of [undefined,null,{button:{}},{checkbox:undefined},{checkbox:{sizes:undefined}},{checkbox:{sizes:{choice:0}}},{checkbox:{sizes:{choice:Infinity}}},{checkbox:{sizes:{indicator:.9}}},{checkbox:{sizes:{extra:1}}},{checkbox:{motion:{control:{effect:'spin',duration:100,easing:'linear'}}}},{checkbox:{motion:{control:{effect:'lift',duration:501,easing:'linear'}}}},{checkbox:{motion:{control:{effect:'lift',duration:100,easing:'steps(3)'}}}},{checkbox:{motion:{control:{effect:'lift',duration:NaN,easing:'linear'}}}},{checkbox:{motion:{control:{effect:'lift',duration:100,easing:'linear',extra:1}}}},{checkbox:{colours:{rest:{label:'#ffffff'}}}}])assert.throws(()=>validateFields({...p,elements}),/fields.policy/);
 for(const key of Object.keys(fieldSizeRanges))for(const bad of [-1,Infinity,NaN,'1rem',undefined])assert.throws(()=>validateFields({...p,sizes:{[key]:bad}}),/fields.policy/);
 assert.throws(()=>fieldVariables(p,'button' as any),/fields.policy/);
});
test('kind/part resolution preserves independent defaults, emits deterministic complete maps and isolates scopes',()=>{
 const policy:FieldPolicy={...defaultFieldPolicy,colours:{rest:{text:'text.primary',label:'text.link'}},sizes:{helper:1.125},motion:{label:{effect:'smooth',duration:100,easing:'ease'}},elements:{checkbox:{radius:'1rem',sizes:{choice:2},motion:{indicator:{effect:'grow',duration:240,easing:'ease-out'}},colours:{rest:{label:'accent.foreground'},checked:{indicator:'accent.foreground'}}}}};
 const vars=fieldVariables(policy,'checkbox');assert.deepEqual(vars,fieldVariables(policy,'checkbox'));
 assert.equal(vars['--ds-field-size-choice'],'2rem');assert.equal(vars['--ds-field-size-helper'],'1.125em');assert.equal(vars['--ds-field-rest-text'],'var(--ds-colour-text-primary)');assert.equal(vars['--ds-field-rest-label'],'var(--ds-colour-accent-foreground)');
 assert.equal(vars['--ds-field-motion-indicator-duration'],'240ms');assert.equal(vars['--ds-field-motion-indicator-scale'],'1.04');assert.equal(vars['--ds-field-motion-label-duration'],'100ms');
 assert.equal(fieldVariables(policy,'text')['--ds-field-radius'],'0.375rem');assert.equal(fieldVariables(defaultFieldPolicy)['--ds-field-motion-indicator-duration'],'0ms');
 assert.match(compileFields(policy,'checkbox'),/--ds-field-size-choice:2rem/);assert.equal(resolveFieldAppearance(policy,'checkbox').sizes?.helper,1.125);
 const html=renderToStaticMarkup(<FieldsScope policy={policy}><Checkbox label="Notify"/><RadioGroup label="Mode" name="mode" options={[{value:'one',label:'One'}]}/><FieldsScope><Checkbox label="Inner"/></FieldsScope></FieldsScope>);
 assert.match(html,/data-ds-field-kind="checkbox"[^>]* style="[^"]*--ds-field-size-choice:2rem/);
 assert.doesNotMatch(html,/<fieldset[^>]*data-ds-field-kind="radio"[^>]* style=/);
 assert.match(html,/--ds-field-size-choice:1.25rem/);
 assert.equal(policy.elements?.checkbox?.sizes?.choice,2);assert.ok(Object.isFrozen(resolveFieldAppearance(policy,'checkbox').sizes));
});
test('native fields associate visible labels, helper/error text and external descriptions',()=>{
 const html=renderToStaticMarkup(<TextInput id="name" label="Name" required helperText="Short name" error="Enter a name" aria-describedby="external" defaultValue="Example"/>);
 assert.match(html,/for="name"/);assert.match(html,/Name<span> \(required\)/);
 assert.match(html,/aria-describedby="external name-help name-error"/);assert.match(html,/aria-invalid="true"/);assert.match(html,/required=""/);
 assert.match(html,/id="name-help"/);assert.match(html,/id="name-error"/);
 const native=renderToStaticMarkup(<><TextInput label="Reference" readOnly defaultValue="001"/><TextArea label="Notes" disabled rows={3}/></>);
 assert.match(native,/readOnly=""/i);assert.match(native,/<textarea[^>]*disabled=""[^>]*rows="3"/);
 const ids=[...native.matchAll(/<label[^>]*for="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(ids).size,2);
});
test('missing labels, unsafe native escapes and unsupported input types are rejected',()=>{
 for(const props of [{label:' '},{label:'Name',style:{}},{label:'Name',type:'hidden'},{label:'Name',id:'bad id'},{label:'Name','aria-label':'Other'},{label:'Name',helperText:''},{label:'Name',error:''}]){
  assert.throws(()=>renderToStaticMarkup(<TextInput {...props as {label:string}}/>),/fields.props/);
 }
 assert.throws(()=>renderToStaticMarkup(<TextArea label="Notes" rows={0}/>),/fields.props/);
});
test('selection controls retain native labels, names, values and described errors',()=>{
 const checkbox=renderToStaticMarkup(<Checkbox id="notify" label="Send updates" name="notify" value="yes" required defaultChecked helperText="Optional messages" error="Confirm your choice" aria-describedby="outside"/>);
 assert.match(checkbox,/type="checkbox"/);assert.match(checkbox,/name="notify"/);assert.match(checkbox,/checked=""/);assert.match(checkbox,/for="notify"/);
 assert.match(checkbox,/aria-describedby="outside notify-help notify-error"/);assert.match(checkbox,/aria-invalid="true"/);
 const options=[{value:'one',label:'One'},{value:'two',label:'Two',disabled:true}];
 const radio=renderToStaticMarkup(<RadioGroup id="mode" label="Working mode" name="mode" required disabled options={options} defaultValue="one" helperText="Choose one" error="A useful explanation"/>);
 assert.match(radio,/<fieldset[^>]*disabled=""/);assert.match(radio,/<legend[^>]*>Working mode/);
 assert.equal((radio.match(/type="radio"/g)??[]).length,2);assert.equal((radio.match(/name="mode"/g)??[]).length,2);assert.match(radio,/for="mode-option-1"/);assert.match(radio,/aria-describedby="mode-help mode-error"/);
 const select=renderToStaticMarkup(<Select label="Visibility" name="visibility" options={options} defaultValue="one" required/>);
 assert.match(select,/<select[^>]*name="visibility"/);assert.match(select,/<option value="one"[^>]*selected="">One/);assert.match(select,/<option value="two"[^>]*disabled="">Two/);
});
test('selection options, unsupported semantics and controlled defaults fail safely',()=>{
 const options=[{value:'one',label:'One'}];
 const maximum=Array.from({length:fieldOptionLimit},(_,i)=>({value:String(i),label:String(i)}));
 assert.doesNotThrow(()=>renderToStaticMarkup(<Select label="Choose" options={maximum}/>));
 assert.doesNotThrow(()=>renderToStaticMarkup(<RadioGroup label="Choose" name="choice" options={maximum}/>));
 for(const bad of [[],[...options,...options],[{value:'one',label:' '}],[{value:'one',label:'One',extra:true}],[{value:'one',label:'One',disabled:'yes'}],[...maximum,{value:'extra',label:'Extra'}]]){
  assert.throws(()=>renderToStaticMarkup(<Select label="Choose" options={bad as any}/>),/fields.props/);
  assert.throws(()=>renderToStaticMarkup(<RadioGroup label="Choose" name="choice" options={bad as any}/>),/fields.props/);
 }
 for(const props of [{name:' '},{readOnly:true},{style:{}},{value:'missing'},{value:'one',defaultValue:'one'},{'aria-label':'hidden'}])assert.throws(()=>renderToStaticMarkup(<RadioGroup label="Choose" name="choice" options={options} {...props as any}/>),/fields.props/);
 for(const props of [{multiple:true},{readOnly:true},{size:4},{children:'injected'},{value:[]},{value:''},{value:'missing'},{value:'one',defaultValue:'one'}])assert.throws(()=>renderToStaticMarkup(<Select label="Choose" options={options} {...props as any}/>),/fields.props/);
 for(const props of [{readOnly:true},{'aria-checked':'mixed'},{style:{}},{checked:true,defaultChecked:true}])assert.throws(()=>renderToStaticMarkup(<Checkbox label="Choose" {...props as any}/>),/fields.props/);
 assert.doesNotThrow(()=>renderToStaticMarkup(<Select label="Choose" options={[{value:'',label:'Choose one'},...options]} value="" onChange={()=>{}}/>));
 assert.doesNotThrow(()=>renderToStaticMarkup(<RadioGroup label="Choose" name="choice" options={options} value=""/>));
});
test('checked styling is optional, complete, theme-relative and nested scopes reset it',()=>{
 const policy={...defaultFieldPolicy,colours:{checked:{surface:'accent.background' as const,text:'accent.foreground' as const,border:'border.control' as const}}};
 const vars=fieldVariables(policy);
 assert.equal(vars['--ds-field-checked-surface'],'var(--ds-colour-accent-background)');
 assert.equal(fieldVariables(defaultFieldPolicy)['--ds-field-checked-surface'],'initial');
 assert.deepEqual(vars,fieldVariables(policy));assert.match(compileFields(policy),/--ds-field-checked-text:var\(--ds-colour-accent-foreground\)/);
 assert.match(renderToStaticMarkup(<FieldsScope policy={policy}><FieldsScope><Checkbox label="Notify"/></FieldsScope></FieldsScope>),/--ds-field-checked-surface:initial/);
});

test('checkbox mixed marks round-trip and inherit independently without saving sample selection',()=>{
 const base={...defaultFieldPolicy,indicators:{checkbox:'cross' as const},sizes:{choice:1.5}};
 const policy=validateFields({...base,elements:{checkbox:{sizes:{choice:2},radius:'0.125rem',indicators:{checkboxMixed:'square'}}}});
 assert.deepEqual(validateFields(JSON.parse(JSON.stringify(policy))),policy);
 assert.equal(resolveFieldAppearance(policy,'checkbox').indicators?.checkbox,'cross');
 assert.equal(fieldVariables(policy,'checkbox')['--ds-field-checkbox-radius'],'0.125rem');
 assert.equal(fieldVariables(policy,'checkbox')['--ds-field-size-choice'],'2rem');
 assert.equal(fieldVariables(policy,'radio')['--ds-field-size-choice'],'1.5rem');
 assert.notEqual(fieldVariables(policy,'checkbox')['--ds-field-symbol-checkboxMixed'],fieldVariables(base,'checkbox')['--ds-field-symbol-checkboxMixed']);
 for(const checkboxMixed of ['tick',null,undefined,{},'url(x)'])assert.throws(()=>validateFields({...base,indicators:{checkboxMixed}}),/fields.policy/);
 for(const props of [{indeterminate:'mixed'},{indeterminate:null},{checked:'yes'},{defaultChecked:1}])assert.throws(()=>renderToStaticMarkup(<Checkbox label="Selection" {...props as any}/>),/fields.props/);
 const html=renderToStaticMarkup(<FieldsScope policy={{...policy,elements:{checkbox:{anatomy:{choice:'stroke'}}}}}><Checkbox id="mixed" label="Select all" indeterminate helperText="Some items selected"/></FieldsScope>);
 assert.match(html,/type="checkbox"/);assert.match(html,/for="mixed"/);assert.match(html,/aria-describedby="mixed-help"/);
 assert.match(html,/data-choice-mark="checked"/);assert.match(html,/data-choice-mark="mixed"/);
 assert.doesNotMatch(html,/ indeterminate=/);
 assert.deepEqual(fieldColourRequest(defaultFieldPolicy,'checked','indicator','checkbox'),fieldColourRequest(defaultFieldPolicy,'checked','text','checkbox'));
});

test('multi-select rows resolve one receiver without overriding shared Checkbox appearance',()=>{
 const policy=validateFields({...defaultFieldPolicy,elements:{checkbox:{radius:'0.125rem',sizes:{choice:2},indicators:{checkbox:'cross'},colours:{rest:{label:'accent.background',helper:'accent.background'}}},select:{dropdown:{...defaultDropdownSettings,options:{checked:{surface:'text.primary',surfaceSteps:0,text:'text.primary',textSteps:0}}}}}});
 const bytes=JSON.stringify(policy),select=resolveFieldAppearance(policy,'select');
 const roles=Object.fromEntries(colourRoles.map(role=>[role,'#FFFFFF'])) as unknown as Record<ColourRole,HexColour>;roles['text.primary']='#111111';roles['accent.background']='#111111';
 for(const state of ['rest','hover','checked','active','disabled'] as const){
  const row=dropdownOptionColours(select,roles,state),variables=dropdownVariables(select,roles);
  assert.equal(variables['--ds-dropdown-'+state+'-surface'],row.paint);
  assert.equal(variables['--ds-dropdown-'+state+'-text'],row.text);
  const checkbox=fieldVariables(policy,'checkbox',roles,row.paint);
  assert.equal(checkbox['--ds-field-size-choice'],'2rem');assert.equal(checkbox['--ds-field-checkbox-radius'],'0.125rem');
  assert.ok(resolveFieldColours(policy,roles,'rest',row.paint,'checkbox').label.meetsContrast);
 }
 const flags={disabled:false,pressed:false,selected:false,hovered:true};
 assert.equal(dropdownOptionState(defaultDropdownSettings,flags),'hover');
 assert.equal(dropdownOptionState(defaultDropdownSettings,{...flags,selected:true}),'checked');
 assert.equal(dropdownOptionState({...defaultDropdownSettings,clickEffect:'fill'},{...flags,selected:true,pressed:true}),'active');
 assert.equal(dropdownOptionState(defaultDropdownSettings,{...flags,disabled:true,selected:true,pressed:true}),'disabled');
 assert.equal(dropdownOptionState({...defaultDropdownSettings,hoverEffect:'none'},flags),'rest');
 for(const Control of [MultiSelectSimple,MultiSelectPanel]){
  const html=renderToStaticMarkup(<FieldsScope policy={policy}><Control label="Pick" options={[{value:'one',label:'One',description:'Details'}]}/></FieldsScope>);
  assert.match(html,/data-row-state="rest"/);assert.match(html,/type="checkbox"/);assert.match(html,/--ds-field-size-choice:2rem/);assert.match(html,/--ds-field-checkbox-radius:0.125rem/);
  assert.doesNotMatch(html,/role="option"|role="menuitemcheckbox"/);
 }
 assert.equal(JSON.stringify(policy),bytes);
});
