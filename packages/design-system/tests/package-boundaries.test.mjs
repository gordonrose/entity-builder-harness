import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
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
