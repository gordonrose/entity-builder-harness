import {readFile} from 'node:fs/promises';
import {performance} from 'node:perf_hooks';
import {createPaletteGenerator,feelingIds,type PaletteRequest,type PaletteSuccess} from '../colour/palettes/index.js';
const index=JSON.parse(await readFile(new URL('../01.tokens/generated/palette-index.json',import.meta.url),'utf8'));
const engine=createPaletteGenerator(index);
if(process.argv[2]!=='--report'){
  const request:PaletteRequest=process.argv[2]?JSON.parse(process.argv[2]):{primaryCategory:'orange',feeling:'playful',eraSetting:'mod',seed:42};
  console.log(JSON.stringify(engine.generatePalette(request),null,2));
}else{
  const pin=engine.nearest('#E96925','orange')!;
  const base={primaryCategory:'orange',feeling:'playful',seed:42,pinnedDominantId:pin.id} as const;
  const mod=engine.generatePalette({...base,eraSetting:'mod'}),psychedelic=engine.generatePalette({...base,eraSetting:'psychedelicGigPosters'});
  const timing:number[]=[],range:{seed:number;mod:PaletteSuccess;psychedelic:PaletteSuccess}[]=[];
  for(let seed=0;seed<20;seed++){const start=performance.now();const a=engine.generatePalette({...base,seed,eraSetting:'mod'});timing.push(performance.now()-start);const secondStart=performance.now();const b=engine.generatePalette({...base,seed,eraSetting:'psychedelicGigPosters'});timing.push(performance.now()-secondStart);if(a.status!=='ok'||b.status!=='ok')throw new Error('Comparison unavailable');range.push({seed,mod:a,psychedelic:b});}
  timing.sort((a,b)=>a-b);
  const examples=[{primaryCategory:'blue',feeling:'calm',seed:42},{primaryCategory:'grey',feeling:'sophisticated',seed:42},{primaryCategory:'blue',feeling:'calm',eraSetting:'mingPorcelain',seasonal:'hanukkah',seed:42},{primaryCategory:'red',feeling:'loud',eraSetting:'mingPorcelain',seasonal:'hanukkah',seed:42}] as const;
  const unpinnedTimes:number[]=[];
  for(const feeling of feelingIds){const start=performance.now();engine.generatePalette({primaryCategory:'blue',feeling,seed:42});unpinnedTimes.push(performance.now()-start);}unpinnedTimes.sort((a,b)=>a-b);
  const average=(which:'mod'|'psychedelic')=>range.reduce((s,r)=>s+(r[which].swatches[1].oklch.c+r[which].swatches[2].oklch.c)/2,0)/range.length;
  console.log(JSON.stringify({catalogueRecords:index.recordCount,uniqueHexes:index.uniqueHexCount,pin,mod,psychedelic,seedRange:[0,19],meanPartnerChroma:{mod:average('mod'),psychedelic:average('psychedelic')},uniquePalettes:{mod:new Set(range.map(r=>r.mod.key)).size,psychedelic:new Set(range.map(r=>r.psychedelic.key)).size},warmGenerationMs:{median:timing[20],p95:timing[37],method:'40 individual pinned comparison requests; excludes file loading/engine construction'},unpinnedGenerationMs:{median:unpinnedTimes[5],p95:unpinnedTimes[9],method:'10 blue-led requests, one per feeling, up to 8 dominant candidates'},examples:examples.map(r=>engine.generatePalette(r)),reproduced:JSON.stringify(mod)===JSON.stringify(engine.generatePalette({...base,eraSetting:'mod'})),runs:range},null,2));
}
