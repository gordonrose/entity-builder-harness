import {readFileSync,writeFileSync} from 'node:fs';
import {shadowStyles} from './shadowStyles.js';
const target=new URL('../03.foundations/shadows.css',import.meta.url);
const args=process.argv.slice(2);
if(args.length!==1||!['--check','--write'].includes(args[0]!))throw new Error('Use --check or --write');
const next=shadowStyles();
if(args[0]==='--write')writeFileSync(target,next);
else if(readFileSync(target,'utf8')!==next)throw new Error('Shadow CSS is stale; run design:shadows:generate');
console.log(args[0]==='--check'?'Shadow CSS is current.':'Generated shared shadow CSS.');
