// agentic-artifact:
//   schema: agentic-artifact/v3
//   id: product.design.check.ownership
//   version: 3
//   status: active
//   created_on: "2026-11-07"
//   updated_on: "2026-11-22"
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
import {join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {sourceViolations,chromeViolations,paletteEditorViolations,specimenStyleViolations,sourceSnapshotViolations} from './policy.mjs';
import {spawnSync} from 'node:child_process';
const root=fileURLToPath(new URL('../../../../',import.meta.url));process.chdir(root);
const read=p=>readFileSync(p,'utf8'),json=p=>JSON.parse(read(p));
// Keep disposable compiler/browser outputs out of design source checkpoints.
const ignoreRules=new Set(read('.gitignore').split(/\r?\n/).map(line=>line.trim()));
for(const path of ['packages/design-system/dist/','packages/design-catalogue/dist/',
 'apps/design-system-preview/dist/','apps/design-system-preview/test-results/',
 'apps/design-system-preview/playwright-report/','apps/design-system-brochure/test-results/',
 'apps/design-system-brochure/playwright-report/','products/design-system-catalogue/frontend/dist/',
 'products/kanbien-platform/frontend/brochure/dist/'])assert.ok(ignoreRules.has(path),'missing design output ignore: '+path);
function files(dir){return readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()&&!['dist','node_modules','generated'].includes(e.name)?files(join(dir,e.name)):e.isFile()?[join(dir,e.name)]:[]);}
const failures=[];
for(const path of files('docs/03.product/design/retired-colour-tools').filter(path=>path.endsWith('.json')))for(const error of sourceSnapshotViolations(read(path)))failures.push(path+': '+error);
for(const path of files('apps/design-system-preview/src').filter(p=>p.endsWith('.css')))for(const error of specimenStyleViolations(path,read(path)))failures.push(path+': '+error);
for(const path of files('apps/design-system-preview/src').filter(p=>p.endsWith('.tsx')))for(const error of paletteEditorViolations(path,read(path)))failures.push(path+': '+error);
for(const [owner,dirs] of [['colour-catalogue',['packages/colour-catalogue/colour','packages/colour-catalogue/02.resolvers']],['preview-authoring',['apps/design-system-preview/src/colour','apps/design-system-preview/src/typography']]])
 for(const path of dirs.flatMap(files).filter(p=>/\.[cm]?[jt]sx?$/.test(p)))for(const error of sourceViolations(owner,path,read(path)))failures.push(path+': '+error);
for(const path of ['apps/design-system-preview/src/colour-session.ts','apps/design-system-preview/src/typography-session.ts'])for(const error of sourceViolations('preview-authoring',path,read(path)))failures.push(error);
assert.ok(!Object.hasOwn(json('apps/design-system-brochure/package.json').dependencies,'@kanbien/colour-catalogue'),'brochure must not depend on authoring catalogue');
for(const name of Object.keys(json('packages/colour-catalogue/package.json').dependencies??{}))assert.equal(name,'@kanbien/design-system','colour catalogue dependency direction');
assert.equal(existsSync('apps/colour-preview/package.json'),false,'retired colour app must not be registered');
for(const [owner,dirs]of [['shared',['packages/design-system/capabilities','packages/design-system/04.providers','packages/design-system/05.primitives','packages/design-system/06.patterns','packages/design-system/07.components']],['brochure',['apps/design-system-brochure/src']],['catalogue',['packages/design-catalogue/02.resolvers','packages/design-catalogue/04.providers']]]){
 for(const path of dirs.flatMap(files).filter(p=>/\.[cm]?[jt]sx?$/.test(p)))for(const error of sourceViolations(owner,path,read(path)))failures.push(path+': '+error);
}
for(const path of ['packages/design-system/index.ts','packages/design-system/registry.ts','packages/design-system/region-sizing.ts','packages/design-system/shell-layout.ts','packages/design-system/page-layout.ts','packages/design-system/actions.ts','packages/design-system/action-policy.ts','packages/design-system/action-colours.ts','packages/design-system/shadows.ts','packages/design-system/settings.ts','packages/design-system/layout-primitives.ts','packages/design-system/surfaces.ts'])for(const error of sourceViolations('shared',path,read(path)))failures.push(path+': '+error);
for(const path of files('packages/design-system/bundles').filter(p=>/\.[cm]?[jt]sx?$/.test(p)))for(const error of sourceViolations('bundles',path,read(path)))failures.push(path+': '+error);
for(const folder of ['products/design-system-catalogue/frontend','products/kanbien-platform/frontend'])for(const path of files(folder).filter(p=>/\.(?:ts|tsx)$/.test(p)&&!p.endsWith('vite.config.ts')))for(const error of sourceViolations('product',path,read(path)))failures.push(path+': '+error);
for(const path of ['apps/design-system-preview/src/app.manifest.ts','apps/design-system-brochure/src/app.manifest.ts'])for(const error of sourceViolations('manifest',path,read(path)))failures.push(path+': '+error);
for(const folder of ['01.foundation','04.designs','05.brand-profiles','06.colour','07.layout'])assert.equal(existsSync('packages/design-system/01.tokens/'+folder),false,'misplaced catalogue/product data: '+folder);
for(const path of [...files('packages/design-system/colour'),...files('packages/design-system/02.resolvers/colour'),
 'packages/design-system/01.tokens/colour-roles.ts','packages/design-system/01.tokens/schema/colour.schema.ts'])
 for(const error of sourceViolations('colour',path,read(path)))failures.push(path+': '+error);
const shared=json('packages/design-system/package.json'),brochure=json('apps/design-system-brochure/package.json');
for(const pkg of [shared,brochure])for(const name of Object.keys(pkg.dependencies??{}))assert.ok(!name.includes('design-catalogue')&&!name.startsWith('@kanbien/product-'),'runtime dependency direction');
failures.push(...chromeViolations(read('apps/design-system-brochure/src/brochure.css')));
const app=json('apps/design-system-preview/package.json'),catalogueProduct=json('products/design-system-catalogue/package.json'),product=json('products/kanbien-platform/package.json'),frontend=json('products/kanbien-platform/frontend/package.json'),design=json('products/kanbien-platform/design/package.json');
assert.equal(app.exports['./browser'],'./src/App.tsx');assert.equal(brochure.exports['./browser'],'./src/DesignSystemBrochure.tsx');
for(const [pkg,folder,key]of [[catalogueProduct,'products/design-system-catalogue','./browser'],[frontend,'products/kanbien-platform/frontend','./brochure']])assert.ok(existsSync(resolve(folder,pkg.exports[key])),'product public browser entry exists');
assert.deepEqual(Object.keys(product.exports),['.'],'server public exports must remain browser-free');
for(const name of Object.keys(product.dependencies))assert.ok(!/design|brochure|frontend|fontsource/.test(name),'server dependency closure starts browser-free');
const manifest=json('products/kanbien-platform/design/generated/manifest.json');
assert.ok(manifest.fonts.length>0&&manifest.fonts.length<240,'product assets must be selected, not the whole catalogue');
for(const font of manifest.fonts)assert.equal(design.dependencies[font.package],font.version,'selected font dependency/version');
for(const path of files('products/kanbien-platform/src').filter(p=>p.endsWith('.ts')))assert.ok(!sourceImportsBrowser(read(path)),'server entry imports browser runtime');
function sourceImportsBrowser(text){return /from\s*["'](?:react|react-dom|[^"']+\/(?:browser|brochure))["']/.test(text);}
assert.deepEqual(failures,[]);console.log('Design ownership boundaries passed (shared, catalogue, product, brochure).');
//   Keep the guard's negative fixtures in the same selector-owned proof.
const fixtures=spawnSync(process.execPath,['--test',fileURLToPath(new URL('./policy.test.mjs',import.meta.url))],{stdio:'inherit'});
if(fixtures.status!==0)process.exit(fixtures.status??1);
