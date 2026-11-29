import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {paletteRegistry,paletteRules,validatePaletteConfiguration,feelingIds,seasonalIds,paletteColour,scoreColourFeeling,scorePaletteFeeling,scoreSeasonal,getEraTargets,scoreEra,paletteFeatures,createPaletteIndex,createPaletteGenerator,validatePaletteIndex,PaletteInputError,type PaletteColour,type Triple,type PaletteRequest,type PaletteSuccess,type PaletteIndex} from '../colour/palettes/index.js';
import {permutations} from '../colour/palettes/scoring.js';
import {createPairFirstGenerator,pairRecipes,assessPair,assessAccent,validatePairRecipes,type PairFirstRequest} from '../colour/palettes/pair-first.js';
import pairReferences from './fixtures/pair-first-references.json' with {type:'json'};
const colours=(hexes:readonly string[])=>hexes.map(paletteColour) as unknown as Triple<PaletteColour>;
const refs=[...new Set(paletteRegistry.directions.flatMap(d=>d.referenceHexes).concat(Object.values(paletteRules.generation.categoryAnchors),['#000000','#FFFFFF','#808080','#FF0000','#00FF00','#0000FF']))];
const rows=refs.map(hex=>({name:hex,hex,category:paletteColour(hex).category}));
const fixture=createPaletteIndex(rows,{catalogue:'fixture-v1',classifier:'fixture-v1'});
const engine=createPaletteGenerator(fixture);
const real=validatePaletteIndex(JSON.parse(readFileSync(new URL('../01.tokens/generated/palette-index.json',import.meta.url),'utf8')));
const realEngine=createPaletteGenerator(real);
function success(r:ReturnType<typeof engine.generatePalette>):PaletteSuccess {assert.equal(r.status,'ok');return r as PaletteSuccess;}
function unit(n:number){assert.ok(Number.isFinite(n)&&n>=0&&n<=1,String(n));}
test('pair recipes recognise reference structures and reject collapsed pairs and redundant accents',()=>{
 for(const hexes of pairReferences.development){const [a,b,c]=hexes.map(paletteColour) as unknown as Triple<PaletteColour>;
  assert.ok(pairRecipes.recipes.some(r=>assessPair(a,b,r.id).eligible),hexes.join('/'));
  assert.ok(pairRecipes.recipes.every(r=>!assessPair(a,a,r.id).eligible));
  const flattened={...b,L:a.L,lab:[a.L,b.lab[1],b.lab[2]] as const};assert.ok(pairRecipes.recipes.every(r=>!assessPair(a,flattened,r.id).eligible));
  assert.equal(assessAccent(a,b,a).eligible,false);assert.ok(Number.isFinite(assessAccent(a,b,c).strength));
 }
 const reserved=pairReferences.reserved.map(hexes=>{const [a,b,c]=hexes.map(paletteColour) as unknown as Triple<PaletteColour>;return {hexes,pair:pairRecipes.recipes.filter(r=>assessPair(a,b,r.id).eligible).map(r=>r.id),accent:assessAccent(a,b,c)};});
 console.log('Reserved reference evaluation (not blind): '+JSON.stringify(reserved));
 assert.ok(reserved.filter(r=>r.pair.length>0).length>=3);
 const invalid=structuredClone(pairRecipes);invalid.recipes[0]!.lightnessGap=-1;assert.throws(()=>validatePairRecipes(invalid),PaletteInputError);
});
test('pair-first real catalogue: gates, category constraints, separated alternatives, pin and seed replay',()=>{
 const e=createPairFirstGenerator(real),r:PairFirstRequest={primaryCategory:'blue',feeling:'playful',seed:42,includeAccent:true};
 const result=e.generate(r);assert.equal(result.status,'ok');assert.ok(result.palettes.length>=2);
 assert.deepEqual(result,e.generate(r));
 for(const p of result.palettes){const [a,b,c]=p.swatches.map(s=>paletteColour(s.hex)) as unknown as Triple<PaletteColour>;assert.equal(p.swatches[0]!.category,'blue');assert.ok(assessPair(a,b,p.recipe).eligible);assert.ok(assessAccent(a,b,c).eligible);assert.equal(new Set(p.swatches.map(s=>s.hex)).size,3);}
 for(let i=0;i<result.palettes.length;i++)for(let j=i+1;j<result.palettes.length;j++){
  const a=result.palettes[i]!,b=result.palettes[j]!;assert.ok(Math.max(...[0,1].map(k=>Math.sqrt(distance(a.swatches[k]!.hex,b.swatches[k]!.hex))))>=pairRecipes.alternativeDistance);
 }
 const pin=realEngine.nearest('#2455B8','blue')!.id;
 const constrained=e.generate({...r,pinnedDominantId:pin,secondaryCategory:'white',tertiaryCategory:'orange'});assert.equal(constrained.status,'ok');for(const p of constrained.palettes){assert.equal(p.swatches[0]!.id,pin);assert.deepEqual(p.swatches.map(s=>s.category),['blue','white','orange']);}
 const two=e.generate({...r,includeAccent:false});assert.equal(two.status,'ok');assert.ok(two.palettes.every(p=>p.swatches.length===2&&p.accentStrategy===null));
 const next=e.generate({...r,exclude:result.palettes.map(p=>p.swatches.slice(0,2).map(s=>s.hex.toUpperCase()).join('|'))});assert.ok(next.palettes.every(p=>!result.palettes.some(old=>old.key===p.key)));
 for(const bad of [{recipe:'unknown'},{includeAccent:'yes'},{includeAccent:false,seasonal:'diwali'},{secondaryCategory:'cyan'}])assert.throws(()=>e.generate({...r,...bad} as PairFirstRequest),PaletteInputError);
});
function distance(a:string,b:string){const x=paletteColour(a).lab,y=paletteColour(b).lab;return x.reduce((s,n,i)=>s+(n-y[i]!)**2,0);}
test('pair-first never relaxes impossible categories, contrast or pair exclusions',()=>{
 const source=pairReferences.development[0]!.slice(0,2).map(hex=>({name:hex,hex,category:paletteColour(hex).category}));
 const e=createPairFirstGenerator(createPaletteIndex(source,{catalogue:'pair-fixture',classifier:'pair-fixture'}));
 const r:PairFirstRequest={primaryCategory:source[0]!.category,feeling:'calm',seed:42,includeAccent:false,pinnedDominantId:'named:'+encodeURIComponent(source[0]!.name)};
 const first=e.generate(r);assert.equal(first.status,'ok');assert.equal(first.palettes.length,1);
 assert.equal(e.generate({...r,exclude:first.palettes.map(p=>p.key)}).status,'exhausted');
 assert.equal(e.generate({...r,secondaryCategory:'red'}).status,'no-match');
 assert.equal(e.generate({...r,constraints:[{foreground:'dominant',background:'secondary',minimumRatio:21}]}).status,'no-match');
 assert.equal(e.generate({...r,includeAccent:true}).status,'no-match');
});
test('companion category constraints are independent, repeatable and preserve pins and Auto',()=>{
 const pin=realEngine.nearest('#E96925','orange')!;
 const base:PaletteRequest={primaryCategory:'orange',feeling:'playful',eraSetting:'mod',seed:42,pinnedDominantId:pin.id};
 assert.deepEqual(success(realEngine.generatePalette(base)).swatches.map(s=>s.hex),['#e9692c','#f4eee4','#1e272c']);
 for(const key of ['secondaryCategory','tertiaryCategory'] as const){
  for(const category of paletteRegistry.categories){
   const request={...base,[key]:category},r=success(realEngine.generatePalette(request));
   assert.equal(r.swatches[key==='secondaryCategory'?1:2].category,category);
   assert.equal(r.swatches[0].id,pin.id);assert.deepEqual(r,realEngine.generatePalette(request));
   assert.equal(new Set(r.swatches.map(s=>s.hex.toUpperCase())).size,3);
  }
  for(const value of ['auto','cyan','',null,undefined,42])assert.throws(()=>realEngine.generatePalette({...base,[key]:value} as PaletteRequest),PaletteInputError);
 }
 const mixed:PaletteRequest={primaryCategory:'blue',secondaryCategory:'orange',tertiaryCategory:'white',feeling:'calm',eraSetting:'artDeco',seed:42};
 const first=success(realEngine.generatePalette(mixed));assert.deepEqual(first.swatches.map(s=>s.category),['blue','orange','white']);
 const next=success(realEngine.generatePalette({...mixed,seed:43,exclude:[first.key]}));assert.notEqual(next.key,first.key);assert.deepEqual(next.swatches.map(s=>s.category),['blue','orange','white']);
 const repeated=success(realEngine.generatePalette({...mixed,secondaryCategory:'blue',tertiaryCategory:'blue'}));assert.deepEqual(repeated.swatches.map(s=>s.category),['blue','blue','blue']);assert.equal(new Set(repeated.swatches.map(s=>s.hex)).size,3);
});
test('scarce category pools and widening never escape category, exclusions or contrast',()=>{
 const source=['#000000','#FFFFFF','#FF0000'].map(hex=>({name:hex,hex,category:paletteColour(hex).category}));
 const sparse=createPaletteGenerator(createPaletteIndex(source,{catalogue:'sparse',classifier:'sparse'}));
 const r:PaletteRequest={primaryCategory:'red',secondaryCategory:'white',tertiaryCategory:'black',feeling:'calm',seed:42};
 const first=success(sparse.generatePalette(r));assert.deepEqual(first.swatches.map(s=>s.category),['red','white','black']);
 assert.equal(sparse.generatePalette({...r,exclude:[first.key]}).status,'exhausted');
 assert.equal(sparse.generatePalette({...r,tertiaryCategory:'white'}).status,'no-match');
 assert.equal(sparse.generatePalette({...r,secondaryCategory:'blue'}).status,'no-match');
 assert.equal(sparse.generatePalette({...r,constraints:[{foreground:'dominant',background:'secondary',minimumRatio:21}]}).status,'no-match');
});
test('registry has all 84 canonical directions, 86 memberships, 24 groups/starters and vocabulary',()=>{
 validatePaletteConfiguration(paletteRegistry,paletteRules);assert.equal(paletteRegistry.directions.length,84);assert.equal(feelingIds.length,10);assert.equal(seasonalIds.length,8);
 const broken=structuredClone(paletteRegistry);broken.groups[0]!.directions.push('unknown');assert.throws(()=>validatePaletteConfiguration(broken,paletteRules),PaletteInputError);
 const rules=structuredClone(paletteRules);rules.feelings.calm.colour[0]!.falloff=0;assert.throws(()=>validatePaletteConfiguration(paletteRegistry,rules),PaletteInputError);
});
test('all independent and palette scores finite; every direction resolves',()=>{
 for(const d of paletteRegistry.directions){const p=colours(d.referenceHexes);for(const feeling of feelingIds){p.forEach(c=>unit(scoreColourFeeling(c,feeling)));unit(scorePaletteFeeling(p,feeling));}for(const id of seasonalIds)unit(scoreSeasonal(p,id));unit(scoreEra(p,getEraTargets(d.id,p[0])));}
 const p=colours(['#000000','#FFFFFF','#808080']);assert.equal(paletteFeatures(p).hueSpread,0);assert.equal(p[0].relativeChroma,0);
 assert.throws(()=>scoreColourFeeling({...p[0],cool:NaN},'calm'),PaletteInputError);
});
test('era references fit themselves; Mod and psychedelic separate, fixed and relative hue policies',()=>{
 const a=colours(paletteRegistry.directions.find(d=>d.id==='mod')!.referenceHexes),b=colours(paletteRegistry.directions.find(d=>d.id==='psychedelicGigPosters')!.referenceHexes);
 const at=getEraTargets('mod',a[0]),bt=getEraTargets('psychedelicGigPosters',b[0]);assert.equal(scoreEra(a,at),1);assert.equal(scoreEra(b,bt),1);assert.ok(scoreEra(a,at)>scoreEra(b,at));assert.ok(scoreEra(b,bt)>scoreEra(a,bt));
 assert.deepEqual(getEraTargets('mingPorcelain',paletteColour('#FF0000')).targets,getEraTargets('mingPorcelain',paletteColour('#00FF00')).targets);
 assert.notDeepEqual(getEraTargets('mod',paletteColour('#FF0000')).targets,getEraTargets('mod',paletteColour('#00FF00')).targets);
 const grey=getEraTargets('psychedelicGigPosters',paletteColour('#808080'));assert.equal(grey.rotated,false);assert.ok(grey.targets[1].realised.c>.1);
 const wrap={...a[0],h:360};const zero={...a[0],h:0};assert.deepEqual(getEraTargets('mod',wrap).targets,getEraTargets('mod',zero).targets);
});
test('seasonal groups require distinct swatches, Kwanzaa all permutations; Diwali is role-specific',()=>{
 const p=colours(['#000000','#FF0000','#00FF00']);for(const order of permutations){const q=order.map(i=>p[i]) as unknown as Triple<PaletteColour>;assert.equal(scoreSeasonal(q,'kwanzaa'),scoreSeasonal(p,'kwanzaa'));}
 const synthetic={...p[0],categories:{...p[0].categories,black:1,red:1,green:1}};const empty={...p[1],categories:Object.fromEntries(Object.keys(p[1].categories).map(k=>[k,0])) as PaletteColour['categories']};assert.equal(scoreSeasonal([synthetic,empty,empty],'kwanzaa'),0);
 const lamp=colours(['#202020','#888888','#FFE6A0']);assert.ok(scoreSeasonal(lamp,'diwali')>scoreSeasonal([lamp[2],lamp[1],lamp[0]],'diwali'));
});
test('seed reproducibility survives record and alias reordering; aliases never fill two roles',()=>{
 const alias={...rows[0]!,id:'alias',name:'Alias'};const a=createPaletteIndex([...rows,alias],{catalogue:'fixture-v1',classifier:'fixture-v1'}),b=createPaletteIndex([alias,...[...rows].reverse()],{catalogue:'fixture-v1',classifier:'fixture-v1'});
 const request:PaletteRequest={primaryCategory:rows[0]!.category,feeling:'calm',seed:42,pinnedDominantId:'alias'};
 const x=success(createPaletteGenerator(a).generatePalette(request)),y=createPaletteGenerator(b).generatePalette(request);assert.deepEqual(x,y);assert.equal(x.swatches[0].id,'alias');assert.equal(new Set(x.swatches.map(s=>s.hex.toUpperCase())).size,3);
 assert.throws(()=>createPaletteIndex([...rows,{...rows[0]!,id:'conflict',category:'blue'}],{catalogue:'x',classifier:'x'}),PaletteInputError);
});
test('unknown IDs, invalid seeds, wrong pinned category and stale indexes reject explicitly',()=>{
 const base:PaletteRequest={primaryCategory:'orange',feeling:'playful',seed:42};
 for(const change of [{primaryCategory:'cyan'},{feeling:'ominous'},{seasonal:'easter'},{eraSetting:'missing'},{seed:-1},{seed:NaN},{pinnedDominantId:'missing'},{constraints:[{foreground:'dominant',background:'accent',minimumRatio:22}]}])assert.throws(()=>engine.generatePalette({...base,...change} as PaletteRequest),PaletteInputError);
 assert.throws(()=>engine.generatePalette({...base,pinnedDominantId:engine.nearest('#000000','black')!.id}),PaletteInputError);
 const bad=structuredClone(fixture);bad.versions.config='stale';assert.throws(()=>validatePaletteIndex(bad),PaletteInputError);
});
test('bounded exhaustion, no-match and explicit pair contrast never silently relax',()=>{
 const small=createPaletteIndex(rows.slice(0,3),{catalogue:'s',classifier:'s'}),e=createPaletteGenerator(small),r:PaletteRequest={primaryCategory:rows[0]!.category,feeling:'calm',seed:42,pinnedDominantId:small.colours.find(c=>c.hex===rows[0]!.hex)!.aliases[0]!.id};
 const first=success(e.generatePalette(r)),second=success(e.generatePalette({...r,exclude:[first.key]}));assert.notEqual(first.key,second.key);assert.equal(e.generatePalette({...r,exclude:[first.key,second.key]}).status,'exhausted');
 assert.equal(e.generatePalette({...r,constraints:[{foreground:'dominant',background:'secondary',minimumRatio:21}]}).status,'no-match');
});
test('real catalogue unchanged, counts preserved, IDs resolve; all feelings and seasons generate',()=>{
 assert.equal(real.recordCount,32004);assert.equal(real.uniqueHexCount,32004);
 const bytes=readFileSync(new URL('../01.tokens/generated/named-colours.json',import.meta.url));assert.equal(createHash('sha256').update(bytes).digest('hex'),'3eb7a1f7f71134077156afedc09cd5b660e1f92b052924753ec842f90227621f');
 for(const feeling of feelingIds){const r=success(realEngine.generatePalette({primaryCategory:'blue',feeling,seed:42}));assert.equal(r.swatches[0].category,'blue');for(const s of r.swatches)assert.deepEqual(realEngine.lookup(s.id),{id:s.id,name:s.name,hex:s.hex});}
 for(const seasonal of seasonalIds){const r=success(realEngine.generatePalette({primaryCategory:'grey',feeling:'artistic',seasonal,seed:42}));unit(r.scores.seasonal!);assert.equal(r.swatches[0].category,'grey');}
});
test('real Orange/Playful comparison: identical pinned dominant, restrained Mod versus chromatic psychedelic across seeds',()=>{
 const pin=realEngine.nearest('#E96925','orange')!;const keys=[new Set<string>(),new Set<string>()];
 for(let seed=0;seed<20;seed++){const base={primaryCategory:'orange',feeling:'playful',seed,pinnedDominantId:pin.id} as const;
 const a=success(realEngine.generatePalette({...base,eraSetting:'mod'})),b=success(realEngine.generatePalette({...base,eraSetting:'psychedelicGigPosters'}));assert.deepEqual(a.swatches[0],b.swatches[0]);assert.equal(a.swatches[0].hex,pin.hex);assert.ok(a.swatches.slice(1).every(s=>s.oklch.c<.04));assert.ok(b.swatches.slice(1).every(s=>s.oklch.c>.12));assert.ok(a.swatches[1].oklch.l>.85&&a.swatches[2].oklch.l<.4);keys[0]!.add(a.key);keys[1]!.add(b.key);assert.deepEqual(a,realEngine.generatePalette({...base,eraSetting:'mod'}));}
 assert.ok(keys.every(k=>k.size>1));
});
