import {test} from 'node:test';
import assert from 'node:assert/strict';
import {defaultFieldPolicy,defaultDropdownSettings} from '@kanbien/design-system';
import {fieldSessionKey,loadSessionFields,saveSessionFields} from '../src/field-session';
import {validateFields,fieldNumericRanges,fieldMotionRanges,type FieldPolicy} from '@kanbien/design-system';
import {applyTextFieldDeclarations,updateTextFieldDeclaration,formatTextFieldDeclarations,textFieldDeclarations,textFieldDeclarationOptions,readTextFieldPath,type TextFieldScope} from '../src/inspection/text-field-declarations';
import {describeTextFieldValues,describeTextFieldConstruction} from '../src/inspection/text-field-values';
import {textFieldSurfaceConstruction} from '@kanbien/design-system-contracts/design/text-field';
import {textFieldStyles} from '@kanbien/design-system-contracts/construction-styles';
import {readFileSync} from 'node:fs';
import {colourRoles,type ColourRole,type HexColour} from '@kanbien/design-system/colour';
import {resolveFieldColours} from '@kanbien/design-system';
test('locked text-field inspection uses the CSS producer without admitting overrides',()=>{
 const {selector,declarations}=textFieldSurfaceConstruction,before=JSON.stringify(defaultFieldPolicy);
 assert.equal(Object.isFrozen(textFieldSurfaceConstruction),true);
 assert.equal(Object.isFrozen(declarations),true);
 const rows=describeTextFieldConstruction();
 assert.equal(rows.length,3);
 for(const [i,row]of rows.entries()){
  const rule=declarations[i]!;
  assert.equal(Object.isFrozen(rule),true);
  assert.equal(row.property,rule.property);assert.equal(row.value,rule.value);
  assert.equal(row.description,rule.description);assert.equal(row.reason,rule.reason);
  assert.equal(row.target,'Field surface');assert.equal(row.selector,selector);
  assert.equal(row.source,'Text-field surface contract');assert.equal(row.locked,true);
  assert.match(row.reason,/^Locked/);
  assert.equal(textFieldDeclarations.some(d=>d.property===row.property),false);
  assert.deepEqual(updateTextFieldDeclaration(defaultFieldPolicy,row.property,'inherit',{group:'Size and spacing'}),{ok:false,message:'This property is not in the selected section.'});
  assert.equal(applyTextFieldDeclarations(defaultFieldPolicy,row.property+': '+row.value+';').ok,false);
 }
 assert.ok(textFieldStyles().includes(selector+' {display:block;position:relative;min-inline-size:0;}'));
 assert.equal(textFieldStyles(),readFileSync(new URL('../../../../packages/design-system/06.patterns/fields/text-field.css',import.meta.url),'utf8'));
 Reflect.set(rows[0]!, 'value','not-a-contract-value');
 assert.equal(describeTextFieldConstruction()[0]!.value,'block');
 assert.equal(JSON.stringify(defaultFieldPolicy),before);
});
test('every CSS editor property has a contextual tooltip without changing its allowed values',()=>{
 for(const declaration of textFieldDeclarations){assert.ok(declaration.description.length>50,declaration.property);assert.match(declaration.description,/inherit/);assert.ok(textFieldDeclarationOptions(defaultFieldPolicy,declaration).includes('inherit'));}
 const description=(property:string)=>textFieldDeclarations.find(d=>d.property===property)!.description;
 assert.match(description('padding-inline'),/left and right/);assert.match(description('--field-hover-surface'),/pointer is over/);assert.match(description('--field-disabled-surface-tone'),/interaction is disabled/);assert.match(description('--field-control-motion'),/Reduced-motion/);
});
test('CSS declaration errors refer to the remaining controls without applying rejected values',()=>{
 const before=JSON.stringify(defaultFieldPolicy);
 assert.deepEqual(applyTextFieldDeclarations(defaultFieldPolicy,'unsupported: inherit;'),{ok:false,message:'Unsupported property. Choose a property from the selected settings group.'});
 assert.deepEqual(applyTextFieldDeclarations(defaultFieldPolicy,'border-radius: 100rem;'),{ok:false,message:'Choose an allowed preset for border-radius from its dropdown, or use inherit.'});
 assert.equal(JSON.stringify(defaultFieldPolicy),before);
});
test('expanded text field declarations reuse shared admission and roundtrip every supported setting',()=>{
 const base=validateFields({...defaultFieldPolicy,elements:{text:{radius:'0.3rem',indicators:{radio:'ring'},motion:{label:{effect:'smooth',duration:13.5,easing:'ease',lift:.123},chevron:{effect:'rotate',duration:50,easing:'linear'}}},checkbox:{radius:'0.25rem'}}});
 const original=JSON.stringify(base);
 assert.match(formatTextFieldDeclarations(base),/border-radius: 0\.3rem;/);
 assert.doesNotMatch(formatTextFieldDeclarations(base),/remrem/);
 const roundtrip=applyTextFieldDeclarations(base,formatTextFieldDeclarations(base));assert.equal(roundtrip.ok,true);
 if(roundtrip.ok)assert.deepEqual(roundtrip.policy,base);
 for(const declaration of textFieldDeclarations){
  const value=declaration.kind==='motion'?'smooth lift 150ms ease-out lift(0.125rem)':textFieldDeclarationOptions(base,declaration).find(value=>value!=='inherit')!;
  const result=applyTextFieldDeclarations(base,formatTextFieldDeclarations(base,{[declaration.property]:value}));
  assert.equal(result.ok,true,declaration.property);
  if(!result.ok)continue;
  assert.notEqual(readTextFieldPath(result.policy.elements?.text,declaration.path),undefined,declaration.property);
  assert.deepEqual(result.policy.elements?.checkbox,base.elements?.checkbox);
  assert.deepEqual(result.policy.elements?.text?.indicators,base.elements?.text?.indicators);
  assert.deepEqual(result.policy.elements?.text?.motion?.chevron,base.elements?.text?.motion?.chevron);
  const cleared=applyTextFieldDeclarations(result.policy,formatTextFieldDeclarations(result.policy,{[declaration.property]:'inherit'}));
  assert.equal(cleared.ok,true);if(cleared.ok)assert.equal(readTextFieldPath(cleared.policy.elements?.text,declaration.path),undefined,declaration.property);
 }
 for(const invalid of ['--field-hover-surface: #ff0000;','--field-hover-surface-tone: 26;','--field-floating-label: yes;','--field-control-motion: smooth 501ms ease;','--field-control-motion: smooth 150ms bounce;','--field-control-motion: none lift 150ms ease;','--field-control-motion: lift 150ms ease lift(9rem);','--field-control-motion: grow 150ms ease scale(1.5);','--field-control-motion: rotate 150ms ease rotate(999deg);','min-height: 0rem;','border-radius: 1rem; min-height: invalid;','--field-control-motion: lift lift 150ms ease;','--field-control-motion: lift 150ms ease lift(0.125deg);'])assert.equal(applyTextFieldDeclarations(base,invalid).ok,false,invalid);
 assert.equal(JSON.stringify(base),original);
 assert.equal(applyTextFieldDeclarations(base,'--field-label-column-width: 12rem;').ok,false);
 const columns=applyTextFieldDeclarations({...base,labelColumnWidth:'quarter'},'--field-label-column-width: half;',{group:'Labels'});
 assert.equal(columns.ok,true);
 if(columns.ok){assert.equal(columns.policy.labelColumnWidth,'quarter');assert.equal(columns.policy.elements?.text?.labelColumnWidth,'half');}
 const reset=applyTextFieldDeclarations(base,'');assert.equal(reset.ok,true);
 if(reset.ok){assert.deepEqual(reset.policy.elements?.text?.indicators,{radio:'ring'});assert.deepEqual(reset.policy.elements?.text?.motion,{chevron:base.elements?.text?.motion?.chevron});assert.equal(reset.policy.elements?.text?.radius,undefined);}
 for(const [key,[min,max]]of Object.entries(fieldNumericRanges)){
  assert.ok(Object.isFrozen(fieldNumericRanges[key as keyof typeof fieldNumericRanges]));
  assert.doesNotThrow(()=>validateFields({...defaultFieldPolicy,[key]:min}));assert.doesNotThrow(()=>validateFields({...defaultFieldPolicy,[key]:max}));
  assert.throws(()=>validateFields({...defaultFieldPolicy,[key]:min-1}),/fields.policy/);
 }
 for(const [key,[min,max]]of Object.entries(fieldMotionRanges)){
  assert.doesNotThrow(()=>validateFields({...defaultFieldPolicy,motion:{control:{effect:'smooth',duration:0,easing:'ease',[key]:max}}}));
  assert.throws(()=>validateFields({...defaultFieldPolicy,motion:{control:{effect:'smooth',duration:0,easing:'ease',[key]:min-1}}}),/fields.policy/);
 }
 const inherited:FieldPolicy={...defaultFieldPolicy,motion:{control:{effect:'smooth',duration:13.5,easing:'ease',lift:.123}}};
 assert.equal(applyTextFieldDeclarations(inherited,'--field-control-motion: smooth 13.5ms ease lift(0.123rem);').ok,true);
 const scoped=validateFields({...base,elements:{...base.elements,text:{...base.elements?.text,paddingInline:'1rem',floatingLabel:true,sizes:{controlText:1.2},colours:{disabled:{surface:'surface.section'},hover:{surface:'accent.subtle'}}}}});
 const section:TextFieldScope={group:'Background and borders',state:'rest'},stateScope:TextFieldScope={group:'Interaction states',state:'hover'};
 assert.match(formatTextFieldDeclarations(scoped,{},section),/border-radius:/);assert.doesNotMatch(formatTextFieldDeclarations(scoped,{},section),/padding-inline:|floating-label:|field-hover-/);
 const onlyBorder=applyTextFieldDeclarations(scoped,'border-radius: 1rem;',section);assert.equal(onlyBorder.ok,true);
 if(onlyBorder.ok){const own=onlyBorder.policy.elements?.text;assert.equal(own?.paddingInline,'1rem');assert.equal(own?.floatingLabel,true);assert.deepEqual(own?.sizes,scoped.elements?.text?.sizes);assert.deepEqual(own?.motion,scoped.elements?.text?.motion);assert.deepEqual(own?.colours,scoped.elements?.text?.colours);assert.equal(own?.radius,'1rem');}
 assert.equal(applyTextFieldDeclarations(scoped,'min-height: 3rem;',section).ok,false);
 assert.equal(applyTextFieldDeclarations(scoped,'--field-disabled-surface: surface.page;',stateScope).ok,false);
 const onlyState=applyTextFieldDeclarations(scoped,'--field-hover-surface: surface.raised;',stateScope);assert.equal(onlyState.ok,true);
 if(onlyState.ok){assert.deepEqual(onlyState.policy.elements?.text?.colours?.disabled,scoped.elements?.text?.colours?.disabled);assert.equal(onlyState.policy.elements?.text?.paddingInline,'1rem');}
 const roles=Object.fromEntries(colourRoles.map(role=>[role,'#FFFFFF'])) as Record<ColourRole,HexColour>;roles['accent.subtle']='#F0F0FF';roles['text.primary']='#111111';
 const inspected=validateFields({...defaultFieldPolicy,density:'compact',colours:{rest:{text:'surface.raised'}},elements:{text:{radius:'0.5rem',colours:{rest:{surface:'accent.subtle'}}}}});
 const bytes=JSON.stringify(inspected),rows=describeTextFieldValues(inspected,roles,'#FFFFFF',textFieldDeclarations),row=(property:string)=>rows.find(row=>row.property===property)!;
 assert.equal(row('border-radius').configured,'0.5rem');assert.equal(row('border-radius').value,'0.5rem');assert.equal(row('border-radius').source,'Text Field override');
 assert.equal(row('padding-inline').configured,'inherit');assert.equal(row('padding-inline').value,defaultFieldPolicy.paddingInline);assert.equal(row('padding-inline').source,'Inherited from Global form settings');
 assert.equal(row('padding-inline').target,'Control');assert.equal(row('--field-label-font-size').target,'Label');
 assert.equal(row('--field-width').target,'Field layout');assert.equal(row('--field-rest-placeholder').target,'Placeholder');
 assert.equal(row('--field-helper-motion').target,'Helper text');
 assert.equal(row('min-height').value,'2.5rem');assert.match(row('min-height').source,/Global form settings.*density/);
 assert.equal(row('border-style').value,'solid');assert.match(row('border-style').source,/shared component defaults/);
 assert.equal(row('--field-label-column-width').value,'half');assert.match(row('--field-label-column-width').source,/shared component defaults/);
 assert.equal(row('--field-floating-label').value,'Off (false)');assert.equal(row('--field-floating-label-duration').value,'150ms');assert.equal(row('--field-floating-label-scale').value,'0.85');
 assert.equal(row('--field-control-motion').value,'No effects (disabled)');
 assert.match(row('--field-hover-surface').source,/Inherited from Text Field.*rest state/);assert.equal(row('--field-hover-surface').configured,'inherit');
 const paint=resolveFieldColours(inspected,roles,'rest','#FFFFFF','text');assert.equal(paint.text.adjusted,true);
 assert.match(row('--field-rest-text').value,new RegExp(paint.text.effective.hex+'$'));assert.match(row('--field-rest-text').source,/Global form settings/);
 assert.equal(JSON.stringify(inspected),bytes);assert.equal(inspected.elements?.text?.paddingInline,undefined);
 const sizeScope:TextFieldScope={group:'Size and spacing'},snapshot=JSON.stringify(scoped);
 const first=updateTextFieldDeclaration(scoped,'padding-inline','1.5rem',sizeScope);assert.equal(first.ok,true);
 if(first.ok){
  assert.equal(first.policy.elements?.text?.paddingInline,'1.5rem');assert.equal(JSON.stringify(scoped),snapshot);
  const resolved=describeTextFieldValues(first.policy,roles,'#FFFFFF',textFieldDeclarations).find(row=>row.property==='padding-inline')!;
  assert.equal(resolved.configured,'1.5rem');assert.equal(resolved.value,'1.5rem');assert.equal(resolved.source,'Text Field override');
  const second=updateTextFieldDeclaration(first.policy,'--field-width','medium',sizeScope);assert.equal(second.ok,true);
  if(second.ok){
   assert.equal(second.policy.elements?.text?.paddingInline,'1.5rem');assert.equal(second.policy.elements?.text?.text?.width,'medium');
   assert.equal(second.policy.elements?.text?.radius,scoped.elements?.text?.radius);assert.deepEqual(second.policy.elements?.text?.colours,scoped.elements?.text?.colours);
   assert.equal(first.policy.elements?.text?.text?.width,undefined);
   const inherited=updateTextFieldDeclaration(second.policy,'padding-inline','inherit',sizeScope);assert.equal(inherited.ok,true);
   if(inherited.ok){assert.equal(inherited.policy.elements?.text?.paddingInline,undefined);assert.equal(inherited.policy.elements?.text?.text?.width,'medium');}
  }
 }
 assert.deepEqual(updateTextFieldDeclaration(scoped,'border-radius','1rem',sizeScope),{ok:false,message:'This property is not in the selected section.'});
 assert.equal(updateTextFieldDeclaration(scoped,'padding-inline','999rem',sizeScope).ok,false);
 assert.equal(updateTextFieldDeclaration(scoped,'padding-inline','1rem; --field-width: medium',sizeScope).ok,false);
 assert.equal(JSON.stringify(scoped),snapshot);
});
test('thumbnail select geometry uses the existing saved field policy and rejects failed replacements',()=>{
 const values=new Map<string,string>(),storage={getItem:(k:string)=>values.get(k)??null,setItem:(k:string,v:string)=>{values.set(k,v);}},key=fieldSessionKey('catalogue','design-one','product');
 const policy={...defaultFieldPolicy,elements:{select:{dropdown:{...defaultDropdownSettings,search:true,thumbnail:{lines:3 as const,shape:'circle' as const}}}}};
 saveSessionFields(storage,key,policy);assert.deepEqual(loadSessionFields(storage,key).value,policy);
 assert.throws(()=>saveSessionFields(storage,key,{...policy,dropdown:{...defaultDropdownSettings,thumbnail:{lines:4,shape:'square'}}}));
 assert.deepEqual(loadSessionFields(storage,key).value,policy);
});
test('field saves detach drafts, isolate product/design/preset and reject invalid replacement',()=>{
 const values=new Map<string,string>(),storage={getItem:(k:string)=>values.get(k)??null,setItem:(k:string,v:string)=>{values.set(k,v);}},key=fieldSessionKey('catalogue','design-one','product');
 const draft={...defaultFieldPolicy,radius:'1rem',colours:{checked:{surface:'accent.background' as const,text:'accent.foreground' as const}}};saveSessionFields(storage,key,draft);draft.radius='2rem';
 assert.equal(loadSessionFields(storage,key).value?.radius,'1rem');
 assert.deepEqual(loadSessionFields(storage,key).value?.colours?.checked,{surface:'accent.background',text:'accent.foreground'});
 for(const other of [fieldSessionKey('other','design-one','product'),fieldSessionKey('catalogue','design-two','product'),fieldSessionKey('catalogue','design-one','preset-test')])assert.equal(loadSessionFields(storage,other).value,null);
 assert.throws(()=>saveSessionFields(storage,key,{...draft,focusWidth:0}));assert.equal(loadSessionFields(storage,key).value?.radius,'1rem');
});
test('unavailable, corrupt, oversized and denied storage is reported without false save success',()=>{
 const key=fieldSessionKey('catalogue','design-one','product');
 assert.match(loadSessionFields(null,key).notice,/unavailable/);assert.throws(()=>saveSessionFields(null,key,defaultFieldPolicy));
 for(const text of ['{','{}','x'.repeat(8193)])assert.equal(loadSessionFields({getItem:()=>text,setItem:()=>{}},key).value,null);
 const denied={getItem:()=>{throw Error('denied');},setItem:()=>{throw Error('denied');}};
 assert.match(loadSessionFields(denied,key).notice,/could not/);assert.throws(()=>saveSessionFields(denied,key,defaultFieldPolicy),/previous saved version is unchanged/);
});
