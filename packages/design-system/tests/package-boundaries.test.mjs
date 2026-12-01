import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import ts from 'typescript';
import {sourceImports} from '../../../scripts/03.product/design/ownership/policy.mjs';
const root=fileURLToPath(new URL('../',import.meta.url));
function runtimeImports(file){const raw=readFileSync(file,'utf8'),text=file.endsWith('.ts')?ts.transpileModule(raw,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext}}).outputText:raw;return sourceImports(text,file);}
function target(spec,file){const result=ts.resolveModuleName(spec,file,{moduleResolution:ts.ModuleResolutionKind.Bundler,module:ts.ModuleKind.ESNext},ts.sys).resolvedModule?.resolvedFileName;assert.ok(result,'declared public import resolves: '+spec);return result;}
function sharedContract(spec,file){return /^@kanbien\/design-system-contracts(?:\/|$)/.test(spec)||spec==='@kanbien/core/validation'&&file.includes('/contracts/');}
const forbiddenCapabilityDependency=/design-catalogue|colour-catalogue|(?:^|\/)products\/|compiler|node:|react|\.json$/;
function noBrowserGlobals(text,file){
 const source=ts.createSourceFile(file,text,ts.ScriptTarget.Latest,true);
 const code=ts.createPrinter({removeComments:true}).printFile(source);
 assert.doesNotMatch(code,/sessionStorage|localStorage|indexedDB|window\.|document\./);
}
test('pure boundary checking ignores prose but rejects real browser globals and unrelated public imports',()=>{
 noBrowserGlobals('/** Never on an idle document. */\nexport const value=1;','example.ts');
 for(const code of ['document.body','window.location','localStorage.getItem("key")','sessionStorage.length','indexedDB.open("db")'])assert.throws(()=>noBrowserGlobals(code,'example.ts'));
 assert.equal(sharedContract('@kanbien/core/validation','/contracts/src/example.ts'),true);
 assert.equal(sharedContract('@kanbien/core/validation','/runtime/example.ts'),false);
 for(const spec of ['react','node:fs','@kanbien/design-catalogue','@kanbien/core/other','@kanbien/design-system-contracts-unsafe'])assert.equal(sharedContract(spec,'/contracts/src/example.ts'),false);
 assert.doesNotMatch('./catalogue.js',forbiddenCapabilityDependency);
 for(const spec of ['@kanbien/design-catalogue','../../colour-catalogue/index.ts','../../products/example/main.ts','../compiler/index.js','react','node:fs','./data.json'])assert.match(spec,forbiddenCapabilityDependency);
});
test('capability discovery is public and has no React, Node, catalogue or storage dependency',()=>{
 const pkg=JSON.parse(readFileSync(resolve(root,'package.json'),'utf8'));
 assert.ok(existsSync(resolve(root,pkg.exports['./capabilities'].types)));
 const seen=new Set();function visit(file){if(seen.has(file))return;seen.add(file);
  const text=readFileSync(file,'utf8');noBrowserGlobals(text,file);
  for(const spec of sourceImports(text,file)){
   assert.equal(typeof spec,'string');assert.doesNotMatch(spec,forbiddenCapabilityDependency);
   assert.ok(spec.startsWith('.')||/^@kanbien\/(?:design-system-contracts|core)(?:\/.*)?$/.test(spec),'unexpected dependency '+spec+' in '+file);
   const target=ts.resolveModuleName(spec,file,{moduleResolution:ts.ModuleResolutionKind.Bundler,module:ts.ModuleKind.ESNext},ts.sys).resolvedModule?.resolvedFileName;
   assert.ok(target,'public dependency must resolve: '+spec);visit(target);
  }
 }visit(resolve(root,pkg.exports['./capabilities'].default));assert.ok(seen.size>=4);
});
test('runtime colour conversion leaf excludes authoring, React, Node and catalogue dependencies',()=>{
 const seen=new Set();function visit(file){if(seen.has(file))return;seen.add(file);
  for(const spec of runtimeImports(file)){
   if(sharedContract(spec,file)){visit(target(spec,file));continue;}assert.ok(spec.startsWith('.'));
   assert.doesNotMatch(spec,/02\.resolvers|compiler|catalogue|products|registry|react|node:|\.json$/);
   visit(target(spec,file));
  }
 }visit(resolve(root,'dist/colour/conversions.js'));assert.ok(seen.size>=2);
});
test('shared runtime closure has no catalogue, product, Node or compiler dependency',()=>{
 const seen=new Set();
 function visit(file){if(seen.has(file))return;seen.add(file);
  for(const spec of runtimeImports(file)){
   assert.doesNotMatch(spec,/node:|design-catalogue|products|02\.resolvers|compiler|\.json$/);
   if(spec.startsWith('.'))visit(target(spec,file));else if(spec.startsWith('@kanbien/design-system-contracts'))visit(target(spec,file));else if(spec==='@kanbien/core/validation'&&file.includes('/contracts/'))visit(target(spec,file));else assert.match(spec,/^(?:react(?:\/jsx-runtime)?)$/);
  }
 }visit(resolve(root,'dist/index.js'));assert.ok(seen.size>5);
});
test('shared styles contain structure, never catalogue fonts or selected product values',()=>{
 const css=readFileSync(resolve(root,'styles.css'),'utf8');
 assert.doesNotMatch(css,/generated|fontsource|design-one|design-two|data-ds-product/);
 for(const match of css.matchAll(/@import\s+["']([^"']+)["']/g))assert.ok(existsSync(resolve(root,match[1])));
 const pkg=JSON.parse(readFileSync(resolve(root,'package.json'),'utf8'));
 assert.ok(existsSync(resolve(root,pkg.exports['./compiler'].default)));
 assert.equal(pkg.exports['./font-licenses.txt'],undefined);
 assert.ok(!Object.keys(pkg.dependencies??{}).some(name=>/fontsource|catalogue/.test(name)));
});
test('region runtime has no compiler, catalogue or Node imports and root/layout contracts remain separate',()=>{
 const source=readFileSync(resolve(root,'contracts/src/design/region-sizing.ts'),'utf8');assert.doesNotMatch(source,/node:|design-catalogue|02\.resolvers|compiler|\.json/);
 assert.doesNotMatch(readFileSync(resolve(root,'01.tokens/schema/layout.schema.ts'),'utf8'),/viewport|regionSizing|svh|dvh/);
});
test('colour public closure is browser-safe and isolated from catalogue and Node',()=>{
 const seen=new Set();function visit(file){if(seen.has(file))return;seen.add(file);
  for(const spec of runtimeImports(file)){
   if(sharedContract(spec,file)){visit(target(spec,file));continue;}assert.ok(spec.startsWith('.'));assert.doesNotMatch(spec,/catalogue|compiler|registry|\.json$/);visit(target(spec,file));
  }
 }visit(resolve(root,'dist/colour/index.js'));assert.ok(seen.size>=6);
});
test('separate React colour scope has only local code and React, not Node or catalogue',()=>{
 const seen=new Set();function visit(file){if(seen.has(file))return;seen.add(file);
  for(const spec of runtimeImports(file)){
   assert.doesNotMatch(spec,/catalogue|compiler|registry|\.json$|node:/);
   if(spec.startsWith('.'))visit(target(spec,file));else if(spec.startsWith('@kanbien/design-system-contracts'))visit(target(spec,file));else if(spec==='@kanbien/core/validation'&&file.includes('/contracts/'))visit(target(spec,file));else assert.match(spec,/^(?:react(?:\/jsx-runtime)?)$/);
  }
 }visit(resolve(root,'dist/04.providers/ColourScope.js'));assert.ok(seen.size>=7);
});

test('page-layout pure public closure excludes React, catalogue and Node',()=>{
 const seen=new Set();function visit(file){if(seen.has(file))return;seen.add(file);for(const spec of runtimeImports(file)){if(sharedContract(spec,file)){visit(target(spec,file));continue;}assert.ok(spec.startsWith('.'));assert.doesNotMatch(spec,/catalogue|compiler|node:|react|\.json$/);visit(target(spec,file));}}visit(resolve(root,'dist/page-layout.js'));assert.ok(seen.size>=3);
});
