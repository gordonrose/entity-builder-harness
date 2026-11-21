import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
test('capability discovery is public and has no React, Node, catalogue or storage dependency',()=>{
 const pkg=JSON.parse(readFileSync(resolve(root,'package.json'),'utf8'));
 assert.ok(existsSync(resolve(root,pkg.exports['./capabilities'].types)));
 const seen=new Set();function visit(file){if(seen.has(file))return;seen.add(file);
  const text=readFileSync(file,'utf8');assert.doesNotMatch(text,/sessionStorage|localStorage|indexedDB|window\.|document\./);
  for(const match of text.matchAll(/(?:from\s*|import\s*)["']([^"']+)["']/g)){
   const spec=match[1];assert.ok(spec.startsWith('.'));assert.doesNotMatch(spec,/catalogue|compiler|node:|react|\.json$/);visit(resolve(dirname(file),spec));
  }
 }visit(resolve(root,pkg.exports['./capabilities'].default));assert.ok(seen.size>=4);
});
test('runtime colour conversion leaf excludes authoring, React, Node and catalogue dependencies',()=>{
 const seen=new Set();function visit(file){if(seen.has(file))return;seen.add(file);
  for(const match of readFileSync(file,'utf8').matchAll(/(?:from\s*|import\s*)["']([^"']+)["']/g)){
   const spec=match[1];assert.ok(spec.startsWith('.'));
   assert.doesNotMatch(spec,/02\.resolvers|compiler|catalogue|products|registry|react|node:|\.json$/);
   visit(resolve(dirname(file),spec));
  }
 }visit(resolve(root,'dist/colour/conversions.js'));assert.ok(seen.size>=2);
});
test('shared runtime closure has no catalogue, product, Node or compiler dependency',()=>{
 const seen=new Set();
 function visit(file){if(seen.has(file))return;seen.add(file);
  for(const match of readFileSync(file,'utf8').matchAll(/(?:from\s*|import\s*)["']([^"']+)["']/g)){
   const spec=match[1];assert.doesNotMatch(spec,/node:|design-catalogue|products|02\.resolvers|compiler|\.json$/);
   if(spec.startsWith('.'))visit(resolve(dirname(file),spec));else assert.match(spec,/^react(?:\/jsx-runtime)?$/);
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
  for(const match of readFileSync(file,'utf8').matchAll(/(?:from\s*|import\s*)["']([^"']+)["']/g)){
   const spec=match[1];assert.ok(spec.startsWith('.'));assert.doesNotMatch(spec,/catalogue|compiler|registry|\.json$/);visit(resolve(dirname(file),spec));
  }
 }visit(resolve(root,'dist/colour/index.js'));assert.ok(seen.size>=6);
});
test('separate React colour scope has only local code and React, not Node or catalogue',()=>{
 const seen=new Set();function visit(file){if(seen.has(file))return;seen.add(file);
  for(const match of readFileSync(file,'utf8').matchAll(/(?:from\s*|import\s*)["']([^"']+)["']/g)){
   const spec=match[1];assert.doesNotMatch(spec,/catalogue|compiler|registry|\.json$|node:/);
   if(spec.startsWith('.'))visit(resolve(dirname(file),spec));else assert.match(spec,/^react(?:\/jsx-runtime)?$/);
  }
 }visit(resolve(root,'dist/04.providers/ColourScope.js'));assert.ok(seen.size>=7);
});

test('page-layout pure public closure excludes React, catalogue and Node',()=>{
 const seen=new Set();function visit(file){if(seen.has(file))return;seen.add(file);for(const match of readFileSync(file,'utf8').matchAll(/(?:from\s*|import\s*)["']([^"']+)["']/g)){const spec=match[1];assert.ok(spec.startsWith('.'));assert.doesNotMatch(spec,/catalogue|compiler|node:|react|\.json$/);visit(resolve(dirname(file),spec));}}visit(resolve(root,'dist/page-layout.js'));assert.ok(seen.size>=3);
});
