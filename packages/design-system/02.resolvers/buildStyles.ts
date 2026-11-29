import {readFileSync,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';

/** Explicit fixed-style compilation. The public import graph owns output paths. */
const args=process.argv.slice(2);
if(args.length!==1||!['--write','--check'].includes(args[0]!))throw new Error('Use --check or --write');
const root=new URL('../',import.meta.url),entry=new URL('../styles.css',import.meta.url);
const pending=[entry],seen=new Set<string>();let count=0;
while(pending.length){
 const target=pending.shift()!;
 if(seen.has(target.href))continue;seen.add(target.href);
 if(!target.href.startsWith(root.href)||target.search||target.hash||!target.pathname.endsWith('.css'))throw new Error('Style output must stay inside the design-system package.');
 const text=readFileSync(target,'utf8');
 for(const [,path]of text.matchAll(/@import\s+["']([^"']+)["']/g))pending.push(new URL(path!,target));
 if(!text.startsWith('/* Generated from '))continue;
 const claim=/^\/\* Generated from (@kanbien\/design-system-contracts(?:\/[\w./-]+)?)#([A-Za-z_]\w*); do not edit\. \*\/(?:\r?\n|$)/.exec(text);
 if(!claim)throw new Error('Malformed style contract producer.');
 const producer=(await import(claim[1]!))[claim[2]!];
 if(typeof producer!=='function')throw new Error('Style contract producer must be callable.');
 const output=producer();
 if(typeof output!=='string'||!output.startsWith(claim[0]))throw new Error('Style contract output must identify its own producer.');
 if(args[0]==='--write')writeFileSync(target,output);
 else if(output!==text)throw new Error('Generated style is stale: '+fileURLToPath(target));
 count++;
}
console.log('Contract styles '+(args[0]==='--write'?'generated':'current')+': '+count);
