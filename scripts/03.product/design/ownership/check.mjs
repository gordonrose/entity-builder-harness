// agentic-artifact:
//   schema: agentic-artifact/v3
//   id: product.design.check.ownership
//   version: 6
//   status: active
//   created_on: "2026-11-07"
//   updated_on: "2026-11-29"
//   layer: 03.product
//   domain: product-design-composition
//   disciplines: [frontend, architecture, agentic]
//   kind: script
//   purpose: Enforce design runtime/catalogue/product/app ownership and public browser composition.
//   portability: {class: source-only, targets: []}
//   effects: [read-only]
//   used_by:
//   - id: product.design.standard.product-owned-designs-v1
//     path: .agentic/03.product/design/standards/product-owned-designs.v1.md
import assert from 'node:assert/strict';
import {readFileSync,readdirSync,existsSync} from 'node:fs';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {sourceViolations,paletteEditorViolations,specimenStyleViolations,sourceSnapshotViolations,presentationSourceViolations,ownedPresentationCSSViolations,frontendStartupViolations} from './policy.mjs';
import {spawnSync} from 'node:child_process';
const root=fileURLToPath(new URL('../../../../',import.meta.url));process.chdir(root);
const read=p=>readFileSync(p,'utf8'),json=p=>JSON.parse(read(p));
const ignoreRules=new Set(read('.gitignore').split(/\r?\n/).map(line=>line.trim()));
for(const path of ['packages/design-system/dist/','packages/design-catalogue/dist/'])assert.ok(ignoreRules.has(path),'missing design output ignore: '+path);
function files(dir){return readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()&&!['dist','node_modules','generated'].includes(e.name)?files(join(dir,e.name)):e.isFile()?[join(dir,e.name)]:[]);}
const failures=[];
for(const path of ['products/design-system-catalogue/frontend/main.tsx','apps/design-system-authoring/frontend/src/colour/usePreviewDesign.ts','apps/design-system-authoring/frontend/src/inspection/PreviewControls.tsx','apps/design-system-authoring/frontend/src/inspection/PreviewExportSource.tsx','apps/design-system-authoring/frontend/src/inspection/usePreviewSurfaces.tsx','apps/design-system-authoring/frontend/src/specimens/LayoutSpecimen.tsx','apps/design-system-authoring/frontend/src/pages/RegionSizingFrame.tsx'])for(const error of frontendStartupViolations(path,read(path)))failures.push(path+': '+error);
// Value declarations belong to contracts/tokens; build tooling and fixtures do
// not render components. Every runtime source/CSS file is scanned, with no
// per-component allowlist, suppression comment or legacy-success baseline.
for(const path of files('packages/design-system').filter(path=>/\.(?:[cm]?[jt]sx?|css)$/.test(path)&&!/^packages\/design-system\/(?:contracts|01\.tokens|02\.resolvers|compiler|tests|capabilities)\//.test(path)&&!path.endsWith('.d.ts'))){
 const inspect=path.endsWith('.css')?ownedPresentationCSSViolations:presentationSourceViolations;
 for(const error of await inspect(path,read(path)))failures.push(path+': '+error);
}
for(const path of files('apps/design-system-authoring/frontend/src').filter(p=>p.endsWith('.css')))for(const error of specimenStyleViolations(path,read(path)))failures.push(path+': '+error);
for(const path of files('apps/design-system-authoring/frontend/src').filter(p=>p.endsWith('.tsx')))for(const error of paletteEditorViolations(path,read(path)))failures.push(path+': '+error);
for(const dir of ['apps/design-system-authoring/frontend/src/colour','apps/design-system-authoring/frontend/src/typography'])for(const path of files(dir).filter(p=>/\.[cm]?[jt]sx?$/.test(p)))for(const error of sourceViolations('preview-authoring',path,read(path)))failures.push(path+': '+error);
for(const path of ['apps/design-system-authoring/frontend/src/colour-session.ts','apps/design-system-authoring/frontend/src/typography-session.ts'])for(const error of sourceViolations('preview-authoring',path,read(path)))failures.push(path+': '+error);
for(const path of ['products/design-system-catalogue/frontend','products/kanbien-platform/frontend'].flatMap(files).filter(p=>/\.(ts|tsx)$/.test(p)&&!p.endsWith('vite.config.ts')&&!/\.test\.[jt]sx?$/.test(p))){
 const owner=/\/frontend-performance-(?:plugin|source)\.ts$/.test(path)?'frontend-tooling':'product';
 for(const error of sourceViolations(owner,path,read(path)))failures.push(path+': '+error);
}
for(const error of sourceViolations('manifest','apps/design-system-authoring/frontend/src/app.manifest.ts',read('apps/design-system-authoring/frontend/src/app.manifest.ts')))failures.push(error);
assert.equal(json('apps/design-system-authoring/frontend/package.json').exports['./browser'],'./src/App.tsx');
assert.ok(existsSync('products/design-system-catalogue/'+json('products/design-system-catalogue/package.json').exports['./browser']),'catalogue browser entry exists');
for(const path of files('docs/03.product/design/retired-colour-tools').filter(path=>path.endsWith('.json')))for(const error of sourceSnapshotViolations(read(path)))failures.push(path+': '+error);
for(const name of Object.keys(json('packages/colour-catalogue/package.json').dependencies??{}))assert.equal(name,'@kanbien/design-system','colour catalogue dependency direction');
for(const [owner,dirs]of [
 ['shared',['packages/design-system/capabilities','packages/design-system/04.providers','packages/design-system/05.primitives','packages/design-system/06.patterns','packages/design-system/07.components']],
 ['catalogue',['packages/design-catalogue/02.resolvers','packages/design-catalogue/04.providers']],
 ['colour-catalogue',['packages/colour-catalogue/colour','packages/colour-catalogue/02.resolvers']],
 ['bundles',['packages/design-system/bundles']],
])for(const path of dirs.flatMap(files).filter(p=>/\.[cm]?[jt]sx?$/.test(p)))for(const error of sourceViolations(owner,path,read(path)))failures.push(path+': '+error);
for(const path of ['packages/design-system/index.ts','packages/design-system/registry.ts','packages/design-system/region-sizing.ts','packages/design-system/shell-layout.ts','packages/design-system/page-layout.ts','packages/design-system/actions.ts','packages/design-system/action-policy.ts','packages/design-system/action-colours.ts','packages/design-system/shadows.ts','packages/design-system/settings.ts','packages/design-system/layout-primitives.ts','packages/design-system/surfaces.ts'])for(const error of sourceViolations('shared',path,read(path)))failures.push(path+': '+error);
for(const folder of ['01.foundation','04.designs','05.brand-profiles','06.colour','07.layout'])assert.equal(existsSync('packages/design-system/01.tokens/'+folder),false,'misplaced catalogue/product data: '+folder);
for(const path of [...files('packages/design-system/colour'),...files('packages/design-system/02.resolvers/colour'),'packages/design-system/01.tokens/colour-roles.ts','packages/design-system/01.tokens/schema/colour.schema.ts'])for(const error of sourceViolations('colour',path,read(path)))failures.push(path+': '+error);
for(const name of Object.keys(json('packages/design-system/package.json').dependencies??{}))assert.ok(!name.includes('design-catalogue')&&!name.startsWith('@kanbien/product-'),'runtime dependency direction');
const product=json('products/kanbien-platform/package.json'),design=json('products/kanbien-platform/design/package.json');
assert.deepEqual(Object.keys(product.exports),['.'],'server public exports must remain browser-free');
for(const name of Object.keys(product.dependencies))assert.ok(['@kanbien/app-design-system-authoring','@kanbien/platform-designs'].includes(name)||!/design|brochure|frontend|fontsource/.test(name),'server dependency closure starts browser-free');
const manifest=json('products/kanbien-platform/design/generated/manifest.json');
assert.ok(manifest.fonts.length>0&&manifest.fonts.length<240,'product assets must be selected, not the whole catalogue');
for(const font of manifest.fonts)assert.equal(design.dependencies[font.package],font.version,'selected font dependency/version');
for(const path of files('products/kanbien-platform/src').filter(p=>p.endsWith('.ts')))assert.ok(!/from\s*["'](?:react|react-dom|[^"']+\/(?:browser|brochure))["']/.test(read(path)),'server entry imports browser runtime');
assert.deepEqual(failures,[]);console.log('Design ownership boundaries passed (shared values, catalogue, colour, product).');
const fixtures=spawnSync(process.execPath,[...process.execArgv,'--test',fileURLToPath(new URL('./policy.test.mjs',import.meta.url))],{stdio:'inherit'});
if(fixtures.status!==0)process.exit(fixtures.status??1);
