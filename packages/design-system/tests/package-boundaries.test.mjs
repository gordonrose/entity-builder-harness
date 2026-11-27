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
test('capability discovery is public and has no React, Node, catalogue or storage dependency',()=>{
 const pkg=JSON.parse(readFileSync(resolve(root,'package.json'),'utf8'));
 assert.ok(existsSync(resolve(root,pkg.exports['./capabilities'].types)));
 const seen=new Set();function visit(file){if(seen.has(file))return;seen.add(file);
  const text=readFileSync(file,'utf8');assert.doesNotMatch(text,/sessionStorage|localStorage|indexedDB|window\.|document\./);
  for(const spec of sourceImports(text,file)){
   assert.equal(typeof spec,'string');assert.doesNotMatch(spec,/catalogue|compiler|node:|react|\.json$/);
   assert.ok(spec.startsWith('.')||/^@kanbien\/(?:design-system-contracts|core)(?:\/.*)?$/.test(spec),'unexpected dependency '+spec+' in '+file);
   const target=ts.resolveModuleName(spec,file,{moduleResolution:ts.ModuleResolutionKind.Bundler,module:ts.ModuleKind.ESNext},ts.sys).resolvedModule?.resolvedFileName;
   assert.ok(target,'public dependency must resolve: '+spec);visit(target);
  }
 }visit(resolve(root,pkg.exports['./capabilities'].default));assert.ok(seen.size>=4);
});
test('runtime colour conversion leaf excludes authoring, React, Node and catalogue dependencies',()=>{
 const seen=new Set();function visit(file){if(seen.has(file))return;seen.add(file);
  for(const spec of runtimeImports(file)){
   if(spec.startsWith('@kanbien/design-system-contracts')){visit(target(spec,file));continue;}assert.ok(spec.startsWith('.'));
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
 const source=readFileSync(resolve(root,'region-sizing.ts'),'utf8');assert.doesNotMatch(source,/node:|design-catalogue|02\.resolvers|compiler|\.json/);
 assert.doesNotMatch(readFileSync(resolve(root,'01.tokens/schema/layout.schema.ts'),'utf8'),/viewport|regionSizing|svh|dvh/);
});
test('colour public closure is browser-safe and isolated from catalogue and Node',()=>{
 const seen=new Set();function visit(file){if(seen.has(file))return;seen.add(file);
  for(const spec of runtimeImports(file)){
   if(spec.startsWith('@kanbien/design-system-contracts')){visit(target(spec,file));continue;}assert.ok(spec.startsWith('.'));assert.doesNotMatch(spec,/catalogue|compiler|registry|\.json$/);visit(target(spec,file));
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
 const seen=new Set();function visit(file){if(seen.has(file))return;seen.add(file);for(const spec of runtimeImports(file)){if(spec.startsWith('@kanbien/design-system-contracts')){visit(target(spec,file));continue;}assert.ok(spec.startsWith('.'));assert.doesNotMatch(spec,/catalogue|compiler|node:|react|\.json$/);visit(target(spec,file));}}visit(resolve(root,'dist/page-layout.js'));assert.ok(seen.size>=3);
});
