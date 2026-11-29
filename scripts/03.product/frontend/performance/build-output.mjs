// agentic-artifact:
//   schema: agentic-artifact/v3
//   id: product.frontend.performance.build-output
//   version: 1
//   status: active
//   created_on: "2026-11-29"
//   updated_on: "2026-11-29"
//   layer: 03.product
//   domain: frontend.performance
//   disciplines: [frontend, architecture]
//   kind: script
//   purpose: Count initial and deferred Vite JavaScript and CSS without rebuilding or launching browsers.
//   portability: {class: source-only, targets: []}
//   effects: [read-only]
//   used_by:
//   - id: product.frontend.performance.command
//     path: scripts/03.product/frontend/performance/report.mjs
import {readFileSync,realpathSync,statSync} from 'node:fs';
import {resolve,sep} from 'node:path';
import {brotliCompressSync,constants} from 'node:zlib';

export function readBuildOutput(directory){
 const root=realpathSync(directory),files=new Map();
 const read=path=>{const full=realpathSync(resolve(root,path));if(!full.startsWith(root+sep)||!statSync(full).isFile()||statSync(full).size>32*1024*1024)throw Error('Invalid output file.');return readFileSync(full);};
 const raw=read('.vite/manifest.json');if(raw.length>1024*1024)throw Error('Manifest too large.');
 const manifest=JSON.parse(raw),keys=Object.keys(manifest);if(!keys.length||keys.length>4096)throw Error('Invalid manifest.');
 const entries=keys.filter(key=>manifest[key].isEntry);if(!entries.length)throw Error('Missing entry.');
 const initial=new Set(),visited=new Set();
 function walk(key){
  if(visited.has(key))return;visited.add(key);const chunk=manifest[key];if(!chunk||typeof chunk.file!=='string')throw Error('Missing chunk.');
  initial.add(chunk.file);for(const file of chunk.css??[])initial.add(file);for(const child of chunk.imports??[])walk(child);
 }
 entries.forEach(walk);
 for(const key of keys){const chunk=manifest[key];for(const file of [chunk.file,...(chunk.css??[])])if(typeof file==='string'&&/\.(?:m?js|css)$/.test(file)){
  if(files.has(file))continue;const bytes=read(file);files.set(file,{file,kind:file.endsWith('.css')?'css':'javascript',initial:initial.has(file),bytes:bytes.length,brotliBytes:brotliCompressSync(bytes,{params:{[constants.BROTLI_PARAM_QUALITY]:4}}).length});
 }}
 const assets=[...files.values()].sort((a,b)=>a.file.localeCompare(b.file));
 const totals=kind=>assets.filter(asset=>asset.initial&&asset.kind===kind).reduce((sum,asset)=>({bytes:sum.bytes+asset.bytes,brotliBytes:sum.brotliBytes+asset.brotliBytes}),{bytes:0,brotliBytes:0});
 return {schema:'kanbien.frontend-output/v1',brotliQuality:4,initial:{javascript:totals('javascript'),css:totals('css')},assets};
}
