import test from 'node:test';
import assert from 'node:assert/strict';
import {defaultSurfacesPolicy,defaultSidePanelPolicy,defaultCursors,defaultCursorAppearance,defaultResizeBarPolicy,defaultScrollbars} from '@kanbien/design-system';
import {defaultModalPolicy} from '@kanbien/design-system';
import {readSurfaceSnapshot,readSurfaces,saveSurfaceSnapshot,saveSurfaces,surfacesSessionKey,surfacesSessionLimit} from '../src/inspection/usePreviewSurfaces';
import {paletteOptions} from '../src/inspection/palette-options';
import {colourRoles,type ColourRole} from '@kanbien/design-system/colour';
test('palette trial has one ordered row per HEX while preserving every semantic role',()=>{
 const roles=Object.fromEntries(colourRoles.map((role,i)=>[role,i%2?'#ABCDEF':'#abcdef'])) as Record<ColourRole,string>;
 const options=paletteOptions(roles);assert.equal(options.length,2);assert.equal(options[0]!.neutralDefault,true);assert.equal(options[1]!.hex,'#ABCDEF');assert.equal(options[1]!.label,'Primary colour');assert.equal(options[1]!.group,'Primary');
 assert.deepEqual([...options.flatMap(option=>option.roles)].sort(),[...colourRoles].sort());assert.deepEqual(paletteOptions(roles),options);assert.ok(Object.isFrozen(options));assert.ok(Object.isFrozen(options[1]!.roles));
 const black=paletteOptions(Object.fromEntries(colourRoles.map(role=>[role,'#000000'])) as Record<ColourRole,string>);assert.equal(black.length,1);assert.equal(black[0]!.roles.length,colourRoles.length);
});
test('required-role pickers exclude the fixed black backdrop default without losing aliases',()=>{
 const roles=Object.fromEntries(colourRoles.map(role=>[role,'#ABCD12'])) as Record<ColourRole,string>;
 const options=paletteOptions(roles,false);assert.equal(options.length,1);assert.equal(options[0]!.neutralDefault,false);assert.equal(options[0]!.roles.length,colourRoles.length);
});
test('surface sessions retain independent role offsets and reject invalid updates atomically',()=>{
 const data=new Map<string,string>(),storage={getItem:(key:string)=>data.get(key)??null,setItem:(key:string,value:string)=>{data.set(key,value);}},key=surfacesSessionKey('p','one','product');
 const policy={...defaultSurfacesPolicy,card:{...defaultSurfacesPolicy.card,colour:'accent.background' as const,toneSteps:-2},border:{...defaultSurfacesPolicy.border,colourSteps:2},cursorAppearance:{pointer:{...defaultCursorAppearance,fillSteps:-2,borderSteps:1}},scrollbars:{...defaultScrollbars,major:{...defaultScrollbars.major,thumbSteps:-3,trackSteps:1}}};
 saveSurfaces(storage,key,policy);assert.deepEqual(readSurfaces(storage,key).value,policy);const before=data.get(key);assert.throws(()=>saveSurfaces(storage,key,{...policy,card:{...policy.card,toneSteps:1.5}}),/surfaces.policy/);assert.equal(data.get(key),before);
});
test('surface sessions assign revisions and retain stale drafts on conflict',()=>{
 const data=new Map<string,string>(),storage={getItem:(key:string)=>data.get(key)??null,setItem:(key:string,value:string)=>{data.set(key,value);}},key=surfacesSessionKey('p','one','product');
 const first=saveSurfaceSnapshot(storage,key,defaultSurfacesPolicy,0);assert.equal(first.kind,'saved');if(first.kind!=='saved')return;assert.equal(first.current.revision,1);
 const newer={...defaultSurfacesPolicy,radius:1};const second=saveSurfaceSnapshot(storage,key,newer,1);assert.equal(second.kind,'saved');if(second.kind!=='saved')return;assert.equal(second.current.revision,2);
 const conflict=saveSurfaceSnapshot(storage,key,{...defaultSurfacesPolicy,radius:2},1);assert.equal(conflict.kind,'conflict');assert.deepEqual(conflict.current.value,newer);assert.equal(readSurfaceSnapshot(storage,key).revision,2);
});
test('surface sessions validate input, isolate identities and preserve old bytes on failure',()=>{
 const a=surfacesSessionKey('p','one','product'),b=surfacesSessionKey('p','two','product'),c=surfacesSessionKey('p','one','preset:2');assert.notEqual(a,b);assert.notEqual(a,c);
 const data=new Map<string,string>(),storage={getItem:(k:string)=>data.get(k)??null,setItem:(k:string,v:string)=>{data.set(k,v);}};
 assert.equal(readSurfaces(storage,a).value,null);saveSurfaces(storage,a,defaultSurfacesPolicy);assert.deepEqual(readSurfaces(storage,a).value,defaultSurfacesPolicy);assert.equal(readSurfaces(storage,b).value,null);
 const before=data.get(a);assert.throws(()=>saveSurfaces(storage,a,{...defaultSurfacesPolicy,radius:99}),/surfaces.policy/);assert.equal(data.get(a),before);
 assert.throws(()=>saveSurfaces({getItem:()=>null,setItem:()=>{throw Error('Quota');}},a,defaultSurfacesPolicy));assert.equal(data.get(a),before);
 for(const raw of ['broken',JSON.stringify(defaultSurfacesPolicy)+' '.repeat(surfacesSessionLimit),JSON.stringify({...defaultSurfacesPolicy,css:'PRIVATE_CANARY'})]){data.set(a,raw);const result=readSurfaces(storage,a);assert.equal(result.value,null);assert.ok(result.notice);assert.ok(!result.notice.includes('PRIVATE_CANARY'));}
 assert.ok(readSurfaces(null,a).notice);assert.throws(()=>saveSurfaces(null,a,defaultSurfacesPolicy));
 const legacy=JSON.stringify({...defaultSurfacesPolicy,panel:{...defaultSidePanelPolicy,shadow:'raised'}});data.set(a,legacy);const migrated=readSurfaces(storage,a);assert.deepEqual(migrated.value!.panel,defaultSidePanelPolicy);assert.equal(data.get(a),legacy);saveSurfaces(storage,a,migrated.value);assert.equal(Object.hasOwn(JSON.parse(data.get(a)!).policy.panel,'shadow'),false);
 // A genuinely legacy policy has no modern limits, so its stored mobile height must round-trip.
 const {heightLimits,...legacyPanel}=defaultSidePanelPolicy;void heightLimits;
 const mobile={...defaultSurfacesPolicy,panel:{...legacyPanel,mobile:{mode:'side-overlay' as const,height:'content' as const,widthPercent:90}}};saveSurfaces(storage,a,mobile);assert.deepEqual(readSurfaces(storage,a).value,mobile);
 const saved=data.get(a);assert.throws(()=>saveSurfaces(storage,a,{...mobile,panel:{...mobile.panel,mobile:{...mobile.panel.mobile,widthPercent:101}}}),/surfaces.policy/);assert.equal(data.get(a),saved);
 const decorated={...mobile,pageBackground:{kind:'gradient' as const,colour:'accent.background' as const,strength:24,angle:135}};saveSurfaces(storage,a,decorated);assert.deepEqual(readSurfaces(storage,a).value,decorated);assert.equal(readSurfaces(storage,b).value,null);
 const backgroundSaved=data.get(a);assert.throws(()=>saveSurfaces(storage,a,{...decorated,pageBackground:{...decorated.pageBackground,angle:Infinity}}),/surfaces.policy/);assert.equal(data.get(a),backgroundSaved);
 const interaction={...decorated,cursors:{...defaultCursors,pointer:'default' as const},resizeBar:{...defaultResizeBarPolicy,appearance:'grip' as const,length:72,radius:4,track:'surface.section' as const},scrollbars:{...defaultScrollbars,major:{...defaultScrollbars.major,appearance:{thickness:20,inset:4,radius:10,hover:'text.primary' as const}}}};saveSurfaces(storage,a,interaction);assert.deepEqual(readSurfaces(storage,a).value,interaction);assert.ok(data.get(a)!.length<=2048);
 const interactionSaved=data.get(a);assert.throws(()=>saveSurfaces(storage,a,{...interaction,cursors:{...defaultCursors,pointer:'none'}}),/surfaces.policy/);assert.equal(data.get(a),interactionSaved);
 const custom={...interaction,resizeBar:{...interaction.resizeBar,gap:4 as const},cursorAppearance:Object.fromEntries(Object.keys(defaultCursors).map(key=>[key,{...defaultCursorAppearance,size:64,style:'two-tone' as const}]))};
 saveSurfaces(storage,a,custom);assert.deepEqual(readSurfaces(storage,a).value,custom);assert.ok(data.get(a)!.length<=surfacesSessionLimit);assert.ok(!data.get(a)!.includes('data:image'));
 const customSaved=data.get(a);assert.throws(()=>saveSurfaces(storage,a,{...custom,cursorAppearance:{pointer:{...defaultCursorAppearance,size:999}}}),/surfaces.policy/);assert.equal(data.get(a),customSaved);
 const modal={...custom,modal:{...defaultModalPolicy,width:'wide' as const,mobile:'fullscreen' as const,backdropColour:'accent.background' as const,backdropToneSteps:2}};saveSurfaces(storage,a,modal);assert.deepEqual(readSurfaces(storage,a).value,modal);assert.ok(data.get(a)!.length<=surfacesSessionLimit);const savedModal=data.get(a);for(const patch of [{backdropOpacity:999},{backdropToneSteps:26}]){assert.throws(()=>saveSurfaces(storage,a,{...modal,modal:{...modal.modal,...patch}}),/surfaces.policy/);assert.equal(data.get(a),savedModal);}
});
test('modern panel height limits replace legacy heights without mutating the submitted policy',()=>{
 const data=new Map<string,string>(),storage={getItem:(key:string)=>data.get(key)??null,setItem:(key:string,value:string)=>{data.set(key,value);}},key=surfacesSessionKey('p','one','product');
 const input={...defaultSurfacesPolicy,panel:{...defaultSidePanelPolicy,height:'viewport' as const,mobile:{mode:'side-overlay' as const,height:'content' as const,widthPercent:90}}},before=JSON.stringify(input);
 saveSurfaces(storage,key,input);
 assert.equal(JSON.stringify(input),before);
 assert.deepEqual(readSurfaces(storage,key).value,{...defaultSurfacesPolicy,panel:{...defaultSidePanelPolicy,mobile:{mode:'side-overlay',widthPercent:90}}});
});
