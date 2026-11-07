// agentic-artifact:
//   schema: agentic-artifact/v3
//   id: product.design.check.ownership
//   version: 1
//   status: active
//   created_on: "2026-11-07"
//   updated_on: "2026-11-07"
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
import {sourceViolations,chromeViolations} from './policy.mjs';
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
for(const [owner,dirs]of [['shared',['packages/design-system/04.providers','packages/design-system/05.primitives','packages/design-system/06.patterns','packages/design-system/07.components']],['brochure',['apps/design-system-brochure/src']],['catalogue',['packages/design-catalogue/02.resolvers','packages/design-catalogue/04.providers']]]){
 for(const path of dirs.flatMap(files).filter(p=>/\.[cm]?[jt]sx?$/.test(p)))for(const error of sourceViolations(owner,path,read(path)))failures.push(path+': '+error);
}
for(const path of ['packages/design-system/index.ts','packages/design-system/registry.ts'])for(const error of sourceViolations('shared',path,read(path)))failures.push(path+': '+error);
for(const folder of ['products/design-system-catalogue/frontend','products/kanbien-platform/frontend'])for(const path of files(folder).filter(p=>/\.(?:ts|tsx)$/.test(p)&&!p.endsWith('vite.config.ts')))for(const error of sourceViolations('product',path,read(path)))failures.push(path+': '+error);
for(const path of ['apps/design-system-preview/src/app.manifest.ts','apps/design-system-brochure/src/app.manifest.ts'])for(const error of sourceViolations('manifest',path,read(path)))failures.push(path+': '+error);
for(const folder of ['01.foundation','04.designs','05.brand-profiles'])assert.equal(existsSync('packages/design-system/01.tokens/'+folder),false,'misplaced catalogue/product data: '+folder);
const shared=json('packages/design-system/package.json'),brochure=json('apps/design-system-brochure/package.json');
for(const pkg of [shared,brochure])for(const name of Object.keys(pkg.dependencies??{}))assert.ok(!name.includes('design-catalogue')&&!name.startsWith('@kanbien/product-'),'runtime dependency direction');
failures.push(...chromeViolations(read('apps/design-system-brochure/src/brochure.css')));
const app=json('apps/design-system-preview/package.json'),catalogueProduct=json('products/design-system-catalogue/package.json'),product=json('products/kanbien-platform/package.json');
assert.equal(app.exports['./browser'],'./src/App.tsx');assert.equal(brochure.exports['./browser'],'./src/DesignSystemBrochure.tsx');
for(const [pkg,folder,key]of [[catalogueProduct,'products/design-system-catalogue','./browser'],[product,'products/kanbien-platform','./brochure']])assert.ok(existsSync(resolve(folder,pkg.exports[key])),'product public browser entry exists');
const manifest=json('products/kanbien-platform/design/generated/manifest.json');
assert.ok(manifest.fonts.length>0&&manifest.fonts.length<240,'product assets must be selected, not the whole catalogue');
for(const font of manifest.fonts)assert.equal(product.dependencies[font.package],font.version,'selected font dependency/version');
for(const path of files('products/kanbien-platform/src').filter(p=>p.endsWith('.ts')))assert.ok(!sourceImportsBrowser(read(path)),'server entry imports browser runtime');
function sourceImportsBrowser(text){return /from\s*["'](?:react|react-dom|[^"']+\/(?:browser|brochure))["']/.test(text);}
assert.deepEqual(failures,[]);console.log('Design ownership boundaries passed (shared, catalogue, product, brochure).');
//   Keep the guard's negative fixtures in the same selector-owned proof.
const fixtures=spawnSync(process.execPath,['--test',fileURLToPath(new URL('./policy.test.mjs',import.meta.url))],{stdio:'inherit'});
if(fixtures.status!==0)process.exit(fixtures.status??1);
