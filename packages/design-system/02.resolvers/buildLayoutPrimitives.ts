import {readFileSync,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {layoutPrimitiveStyles} from './layoutPrimitiveStyles.js';
/** Build-time CLI; never imported by the rendering entry. */
const target=fileURLToPath(new URL('../03.foundations/layout-primitives.css',import.meta.url));
const args=process.argv.slice(2);
if(args.length!==1||!['--check','--write'].includes(args[0]!))throw new Error('Use --check or --write');
const next=layoutPrimitiveStyles();
if(args[0]==='--write')writeFileSync(target,next);
else if(readFileSync(target,'utf8')!==next)throw new Error('Layout primitive CSS is stale; run design:layout:generate');
console.log(args[0]==='--check'?'Layout primitive CSS is current.':'Generated layout primitive CSS.');
