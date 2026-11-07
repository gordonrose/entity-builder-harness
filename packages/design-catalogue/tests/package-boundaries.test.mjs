import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync,readdirSync } from "node:fs";
import { resolve,dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
const root=fileURLToPath(new URL("../",import.meta.url));
function files(dir) { return readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?files(resolve(dir,e.name)):[resolve(dir,e.name)]); }
test("numbered source layers and token folders provide the documented reading order",()=>{
  const layers=["01.tokens","02.resolvers","04.providers","06.patterns"];
  const directories=readdirSync(root,{withFileTypes:true}).filter(entry=>entry.isDirectory()).map(entry=>entry.name);
  assert.deepEqual(directories.filter(name=>/^\d{2}\./.test(name)).sort(),layers);
  for(const layer of layers) assert.ok(!directories.includes(layer.slice(3)),layer);
  assert.deepEqual(readdirSync(resolve(root,"01.tokens")).sort(),[
    "01.foundation","02.semantic","03.builder","04.designs","05.brand-profiles","generated","schema",
  ]);
});
test("public stylesheet imports resolve through the numbered source layers",()=>{
  const visited=new Set();
  function visit(file) {
    if(visited.has(file)) return;
    visited.add(file);
    const css=readFileSync(file,"utf8");
    for(const match of css.matchAll(/@import\s+["']([^"']+)["']/g)) {
      if(match[1]==="@kanbien/design-system/styles.css")continue;
      assert.ok(match[1].startsWith("./"),match[1]);
      visit(resolve(dirname(file),match[1]));
    }
  }
  visit(resolve(root,"styles.css"));
  assert.deepEqual([...visited].sort(),[
    "styles.css", "01.tokens/generated/font-faces.css",
    "01.tokens/generated/tokens.css", "01.tokens/generated/typography-calibrations.css",

  ].map(file=>resolve(root,file)).sort());
  const require=createRequire(resolve(root,"package.json"));
  const faces=readFileSync(resolve(root,"01.tokens/generated/font-faces.css"),"utf8");
  const assets=[...faces.matchAll(/url\("([^"]+)"\)/g)].map(match=>match[1]);
  assert.equal(assets.length,294);
  assert.equal(new Set(assets).size,294);
  for(const asset of assets) {
    assert.match(asset,/^@fontsource(?:-variable)?\/[a-z0-9-]+\/files\/[a-z0-9-]+\.woff2$/);
    assert.ok(readFileSync(require.resolve(asset)).length>48);
  }
  assert.doesNotMatch(faces,/https?:|@import|local\(/);
});
test("browser dependency closure contains no build-only or product dependencies",()=>{
  const visited=new Set();
  function visit(file) {
    if(visited.has(file)) return;
    visited.add(file);
    const text=readFileSync(file,"utf8");
    for(const match of text.matchAll(/(?:from\s*|import\s*)["']([^"']+)["']/g)) {
      const target=match[1];
      assert.ok(!target.startsWith("node:") && !target.includes("platform") && !target.includes("apps/") && !target.includes("resolvers") && !target.endsWith(".json"),target);
      if(target.startsWith(".")) visit(resolve(dirname(file),target));
      else assert.ok(["react","react/jsx-runtime","@kanbien/design-system"].includes(target),target);
    }
  }
  visit(resolve(root,"dist/index.js"));
  assert.ok(visited.size>5);
});
test("preview consumes public package paths and component source contains no design-specific forks",()=>{
  const app=resolve(root,"../../apps/design-system-preview");
  for(const file of files(resolve(app,"src")).filter(f=>/\.tsx?$/.test(f))) {
    const text=readFileSync(file,"utf8");
    assert.doesNotMatch(text,/packages\/design-system|@kanbien\/design-system\/(?!styles\.css|font-licenses\.txt\?url)/);
  }
  for(const area of ["05.primitives","07.components"]) for(const file of files(resolve(root,"../design-system",area)).filter(f=>f.endsWith(".tsx"))) {
    assert.doesNotMatch(readFileSync(file,"utf8"),/design-one|design-two|tokens\/.*\.json/);
  }
});
test("public package exports resolve compiled JS/declarations and an importable stylesheet",()=>{
  const manifest=JSON.parse(readFileSync(resolve(root,"package.json"),"utf8"));
  assert.match(readFileSync(resolve(root,manifest.exports["."].types),"utf8"),/export \* from "@kanbien\/design-system"/);
  assert.match(readFileSync(resolve(root,manifest.exports["."].default),"utf8"),/export \* from "@kanbien\/design-system"/);
  assert.match(readFileSync(resolve(root,manifest.exports["./styles.css"]),"utf8"),/01\.tokens\/generated\/tokens\.css/);
  assert.equal(manifest.peerDependencies.react,"^19.3.1");
  assert.match(readFileSync(resolve(root,manifest.exports["./font-licenses.txt"]),"utf8"),/SIL OPEN FONT LICENSE Version 1.1/);
});

