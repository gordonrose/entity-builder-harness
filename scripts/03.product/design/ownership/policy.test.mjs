// agentic-artifact:
//   schema: agentic-artifact/v3
//   id: product.design.ownership.policy-test
//   version: 4
//   status: active
//   created_on: "2026-11-07"
//   updated_on: "2026-11-21"
//   layer: 03.product
//   domain: product-design-composition
//   disciplines: [frontend, architecture]
//   kind: script
//   purpose: Prove ownership guards reject forbidden dependency and chrome fixtures.
//   portability: {class: source-only, targets: []}
//   effects: [read-only]
//   used_by:
//   - id: product.design.check.ownership
//     path: scripts/03.product/design/ownership/check.mjs
import test from 'node:test';import assert from 'node:assert/strict';
import {sourceImports,sourceViolations,chromeViolations,ancestorPresentationViolations,bundleCaptureViolations,specimenStyleViolations,sourceSnapshotViolations} from './policy.mjs';
import {createHash} from 'node:crypto';
test('source snapshot integrity rejects altered bytes, duplicate paths and unsafe restoration paths',()=>{
 const content='archived source\n',file={path:'apps/example/old.ts',target:null,content,sha256:createHash('sha256').update(content).digest('hex')};
 assert.deepEqual(sourceSnapshotViolations(JSON.stringify({files:[file]})),[]);
 for(const input of ['{',JSON.stringify({files:[]}),JSON.stringify({files:[{...file,content:'altered'}]}),JSON.stringify({files:[file,file]}),...['../old.ts','/old.ts','apps/../old.ts','C:\\old.ts'].map(path=>JSON.stringify({files:[{...file,path}]})),JSON.stringify({files:[{...file,target:'../escape.ts'}]}),JSON.stringify({files:[{...file,sha256:'invalid'}]})])assert.ok(sourceSnapshotViolations(input).length);
});
test('catalogue shared-class appearance overrides fail while composition and inspection remain allowed',()=>{
 const file='apps/design-system-preview/src/pages/example.css';
 for(const css of ['.page .ds-quote{border-color:red;}','.page .ds-code-block code{color:#123456;}','.page .ds-type--banner{font-size:12px;}','.page .ds-action{box-shadow:none;}'])assert.ok(specimenStyleViolations(file,css).length,css);
 for(const css of ['.page .ds-grid{outline:1px dashed red;}','.page .ds-surface-content{max-inline-size:65ch;}','.toolbar button:not(.ds-action){background:white;}','.page .ds-action{flex:1;}','/* .ds-action{background:red;} */'])assert.deepEqual(specimenStyleViolations(file,css),[],css);
});
test('export tooling rejects DOM discovery/observation and product defaults, not explicit scope reads',()=>{
 const file='packages/design-system/bundles/capture.ts';
 for(const source of [`document.querySelector('main .controls-specimen');`,`doc.querySelectorAll<HTMLElement>('.ds-design');`,`document.getElementById('preview');`,`new MutationObserver(capture);`,`const product='design-system-catalogue';`,`const design='design-one';`])assert.ok(bundleCaptureViolations(file,source).length,source);
 for(const source of [`const css=scope.ownerDocument.defaultView.getComputedStyle(scope);`,`validateDesignSettings(readSavedSettings());`,`const fonts=document.styleSheets;`,`// document.querySelector('main');`])assert.deepEqual(bundleCaptureViolations(file,source),[],source);
 assert.ok(sourceViolations('bundles',file,`document.querySelector('main');`).length);
});
test('ancestor styling fails through direct chains, aliases and common DOM mutators',()=>{
 const file='packages/design-system/07.components/Fields/Fixture.tsx';
 for(const source of [
  `node.parentElement.style.width='10px';`,
  `const frame=node.closest('.frame');const box=frame.parentElement;box.style.inlineSize='10px';`,
  `const box=node.parentElement;const style=box.style;style.setProperty('width','10px');`,
  `let box;box=node.parentNode;box.style.removeProperty('width');`,
  `node.closest('.frame').setAttribute('style','width:10px');`,
  `node.parentElement.classList.add('wide');`,
  `Object.assign(node.parentElement.style,{width:'10px'});`,
  `node['parentElement']['style']['width']='10px';`,
 ])assert.ok(ancestorPresentationViolations(file,source).length,source);
 assert.ok(sourceViolations('shared',file,`node.parentElement.style.width='10px';`).length);
});
test('ownership guard permits measurements, explicitly owned refs, focus lookup and lexical shadowing',()=>{
 const file='packages/design-system/06.patterns/fields/Fixture.tsx';
 for(const source of [
  `const width=node.parentElement.clientWidth;`,
  `const frame=frameRef.current;frame.style.inlineSize='10px';`,
  `const dialog=node.closest('dialog');dialog.focus();`,
  `const box=node.parentElement;function own(box){box.style.width='10px';}`,
  `// node.parentElement.style.width='bad';\nconst note='node.parentElement.style.width';`,
 ])assert.deepEqual(ancestorPresentationViolations(file,source),[],source);
});
test('independent colour tools reject catalogue, app and product back-edges',()=>{
 for(const specifier of ['@kanbien/design-catalogue','@kanbien/design-system-preview/browser','@kanbien/product-design-system-catalogue'])
  assert.ok(sourceViolations('colour-catalogue','packages/colour-catalogue/colour/example.ts',`import x from '${specifier}';`).length);
 assert.ok(sourceViolations('preview-authoring','apps/design-system-preview/src/colour/ComposerRoute.tsx',"import x from '@kanbien/product-kanbien-platform';").length);
 assert.deepEqual(sourceViolations('colour-catalogue','packages/colour-catalogue/colour/example.ts',"import {toOklch} from '@kanbien/design-system/colour';"),[]);
});
test('new catalogue colour editors reuse the approved picker, with only named legacy exceptions',async()=>{
  const {paletteEditorViolations}=await import('./policy.mjs');const path='apps/design-system-preview/src/inspection/NewElementSettings.tsx';
  for(const source of [`import {PaletteRolePicker as Picker} from './PaletteRolePicker';`,`const A=()=> <select>{surfaceTones.map(t=><option>{roles[surfaceToneRoles[t][0]]}</option>)}</select>;`,`const A=()=> <div>{colourRoles.map(role=><button>{role}</button>)}</div>;`])assert.ok(paletteEditorViolations(path,source).length);
  for(const source of [`import {RoleTonePicker} from './SurfaceColourSettings';`,`import {PaletteTonePicker} from './PaletteTonePicker';`,`const A=()=> <select><option>Light</option><option>Dark</option></select>;`])assert.deepEqual(paletteEditorViolations(path,source),[]);
  assert.deepEqual(paletteEditorViolations('apps/design-system-preview/src/inspection/ActionColourPanel.tsx',`import {PaletteRolePicker} from './PaletteRolePicker';`),[]);
  assert.ok(paletteEditorViolations('apps/design-system-preview/src/inspection/FieldElementPanel.tsx',`import {PaletteRolePicker} from './PaletteRolePicker';`).length);
 });
test('pure colour entry rejects Node, React, catalogue, provider and relative package escapes',()=>{
 for(const specifier of ['node:fs','react','@kanbien/design-catalogue/colour','../04.providers/DesignProvider.js','../../../design-catalogue/index.js'])
  assert.ok(sourceViolations('colour','packages/design-system/colour/index.ts',`import x from "${specifier}";`).length);
 assert.deepEqual(sourceViolations('colour','packages/design-system/colour/index.ts','export {resolveColours} from "../02.resolvers/colour/resolveColourRoles.js";'),[]);
 assert.deepEqual(sourceViolations('catalogue','packages/design-catalogue/02.resolvers/Fixture.ts','import {resolveColours} from "@kanbien/design-system/colour";'),[]);
});
test('AST discovery ignores comments and detects import/export/dynamic/require forms',()=>{
 assert.deepEqual(sourceImports('// import x from "bad";\nimport {Text} from "@kanbien/design-system";export {x} from "./x";import("bad");require(variable);'),['@kanbien/design-system','./x','bad',null]);
});
test('negative shared fixtures reject catalogue, app, product, Node, build and computed dependencies',()=>{
 for(const source of ['import x from "@kanbien/design-catalogue";','export * from "@kanbien/app-example";','import("@kanbien/product-example/browser");','import fs from "node:fs";','import x from "../02.resolvers/x.js";','import(variable);'])
  assert.ok(sourceViolations('shared','packages/design-system/04.providers/Fixture.tsx',source).length,source);
 assert.deepEqual(sourceViolations('shared','packages/design-system/04.providers/Fixture.tsx','import {useState} from "react";import {x} from "../registry.js";'),[]);
});
test('negative brochure fixtures reject catalogue, product roots, compiler and relative escapes',()=>{
 for(const specifier of ['@kanbien/colour-catalogue','@kanbien/design-catalogue','@kanbien/product-kanbien-platform','@kanbien/design-system/compiler','../../../products/kanbien-platform/src/index.ts'])
  assert.ok(sourceViolations('brochure','apps/design-system-brochure/src/Fixture.tsx',`import x from "${specifier}";`).length);
 assert.deepEqual(sourceViolations('brochure','apps/design-system-brochure/src/Fixture.tsx','import {Text} from "@kanbien/design-system";'),[]);
 assert.deepEqual(sourceViolations('brochure','apps/design-system-brochure/src/Fixture.tsx','import {ColourScope} from "@kanbien/design-system/colour/react";'),[]);
});
test('chrome fixtures reject specimen token/selector overrides but permit isolated app styling',()=>{
 for(const value of ['.brochure-content{--ds-typography-title-font-size:1px}','.ds-type{font-size:1px}','[data-ds-design]{display:none}','@import "catalogue.css";'])assert.ok(chromeViolations(value).length);
 assert.deepEqual(chromeViolations('.brochure-settings select{font:inherit;padding:1rem}'),[]);
});
test('product bootstraps reject app private paths and production catalogue imports; manifests stay browser-free',()=>{
 assert.ok(sourceViolations('product','products/kanbien-platform/frontend/main.tsx','import x from "../../../../apps/example/src/private";').length);
 assert.ok(sourceViolations('product','products/kanbien-platform/frontend/main.tsx','import x from "@kanbien/design-catalogue";').length);
 assert.ok(sourceViolations('manifest','apps/example/src/app.manifest.ts','import x from "./Browser";').length);
 assert.deepEqual(sourceViolations('manifest','apps/example/src/app.manifest.ts','import {defineFrontendApp} from "@kanbien/platform-contracts/frontend";'),[]);
});

test('preview authoring is permitted while all brochure entries stay catalogue-free',()=>{
 assert.deepEqual(sourceViolations('preview-authoring','apps/design-system-preview/src/colour/NamedColoursPage.tsx',"import x from '@kanbien/colour-catalogue';"),[]);
 assert.ok(sourceViolations('brochure','apps/design-system-brochure/src/BrochureArticle.tsx',"import x from './colour/NamedColoursPage';").length);
 assert.ok(sourceViolations('brochure','apps/design-system-brochure/src/DesignSystemBrochure.tsx',"import('./colour/ComposerRoute');").length);
});
test('archive tools stay isolated from rendering and catalogue dependencies',()=>{
 assert.deepEqual(sourceViolations('bundles','packages/design-system/bundles/archive.ts',"import {zipSync} from 'fflate';"),[]);
 assert.ok(sourceViolations('shared','packages/design-system/settings.ts',"import {zipSync} from 'fflate';").length);
 for(const specifier of ['@kanbien/design-catalogue','node:fs','@kanbien/app-design-system-brochure/browser'])assert.ok(sourceViolations('bundles','packages/design-system/bundles/archive.ts',`import x from '${specifier}';`).length);
 assert.deepEqual(sourceViolations('brochure','apps/design-system-brochure/src/DesignSystemBrochure.tsx',"import {DesignBundleWorkspace} from '@kanbien/design-system/bundles/react';"),[]);
 assert.ok(sourceViolations('brochure','apps/design-system-brochure/src/DesignSystemBrochure.tsx',"import x from '@kanbien/design-system/bundles/private';").length);
});
