import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {renderToStaticMarkup} from 'react-dom/server';
import {DesignRegistryProvider,useDesignSettings} from '@kanbien/design-system';
import {validateDesignSettings} from '@kanbien/design-system/bundles';
import {defaultFieldPolicy,fieldVariables,layoutPrimitivesVariables,defaultLayoutPrimitivesPolicy,surfacesVariables,defaultSurfacesPolicy} from '@kanbien/design-system';
import {PreviewDesignProvider,usePreviewDesign} from '../src/colour/usePreviewDesign';
const settings=validateDesignSettings(JSON.parse(readFileSync(new URL('../../../../products/design-system-catalogue/design/design-one.settings.json',import.meta.url),'utf8')));
const registry={schema:'kanbien.runtime-design-registry/v1' as const,productId:'design-system-catalogue',defaultDesign:'design-one',designs:[{id:'design-one',label:'Design one'},{id:'design-two',label:'Design two'}]};
test('Design One explicitly pins effective foundation policies without rewriting the existing preset',()=>{
 const {fields,layoutPrimitives,surfaces,...existing}=JSON.parse(readFileSync(new URL('../../../../products/design-system-catalogue/design/design-one.settings.json',import.meta.url),'utf8'));
 assert.equal(createHash('sha256').update(JSON.stringify(existing)).digest('hex'),'469216702a1fedbdff2b52f689697026ad89439d35974091dc4fea309a3b2bca');
 assert.ok(fields&&layoutPrimitives&&surfaces);
 assert.deepEqual(fieldVariables(fields),fieldVariables(defaultFieldPolicy));
 assert.deepEqual(layoutPrimitivesVariables(layoutPrimitives),layoutPrimitivesVariables(defaultLayoutPrimitivesPolicy));
 assert.deepEqual(surfacesVariables(surfaces),surfacesVariables(defaultSurfacesPolicy));
});
function Probe(){const {design}=usePreviewDesign(),scope=useDesignSettings();return <p>{design}:{scope?.settings.actions.radius??'none'}</p>;}
function render(templates:NonNullable<Parameters<typeof PreviewDesignProvider>[0]['templates']>){return renderToStaticMarkup(<DesignRegistryProvider registry={registry}><PreviewDesignProvider templates={templates}><Probe/></PreviewDesignProvider></DesignRegistryProvider>);}
test('promoted template retains validated settings and uses only the three existing native assets',()=>{
 assert.equal(settings.name,'Design One - Buttons - Design One');assert.equal(settings.actions.radius,'0.3125rem');
 assert.equal(settings.actions.restInset,undefined);
 assert.deepEqual(settings.actions.colours?.rest?.primary,{inset:'surface.page',text:'surface.page'});
 assert.equal(settings.actions.hoverEffects?.colour,true);
 assert.equal(settings.actions.hoverEffects?.outline,1);
 assert.deepEqual(settings.actions.colours?.rest?.quiet,{border:'surface.page'});
 assert.deepEqual(settings.actions.colours?.hover?.quiet,{surface:'surface.page',inset:'text.link'});
 assert.deepEqual(settings.actions.colours?.pressed?.quiet,{surface:'surface.section',inset:'surface.section',border:'surface.section'});
 assert.equal(settings.actions.colours?.pressed?.primary?.inset,'status.success.foreground');
 assert.match(render({'design-one':settings}),/design-one:0.3125rem/);
 assert.match(render({}),/design-one:none/);
 for(const [file,digest]of [
  ['@fontsource/poiret-one/files/poiret-one-latin-400-normal.woff2','a6361b9b4bd84cd02407a4674e0158642a51d5f968f0366adf8a19302bec6c0c'],
  ['@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2','9fea608a947e67020c33cad9a6fe3d60c54119dfb8cff87768a8117a15ed7543'],
  ['@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2','18be452724bfdc236c074ca94a249a7f41a86752c7d04ab258ce9ed5651f6a7e'],
 ])assert.equal(createHash('sha256').update(readFileSync(new URL('../../../../node_modules/'+file,import.meta.url))).digest('hex'),digest);
});
test('template injection rejects unregistered designs, foreign source identities and malformed settings',()=>{
 assert.throws(()=>render({'missing':settings}),/Invalid product design template/);
 assert.throws(()=>render({'design-two':settings}),/Invalid product design template/);
 assert.throws(()=>render({'design-one':{...settings,source:{...settings.source,productId:'other-product'}}}),/Invalid product design template/);
 assert.throws(()=>validateDesignSettings({...settings,actions:{...settings.actions,radius:'url(unsafe)'}}));
 assert.throws(()=>validateDesignSettings({...settings,unknown:true}));
});
