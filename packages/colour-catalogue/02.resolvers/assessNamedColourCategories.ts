import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import {validateNamedColours} from '../colour/named-colours.js';
import {classifyColourCategory} from '../colour/classify-category.js';
import {namedColourCategories,categoryConfig} from '../colour/category-config.js';

/** Read-only proposal: old assignments are comparison data, never training labels. */
export function assessNamedColourCategories(raw:unknown){
  const before=validateNamedColours(raw);
  const empty=()=>Object.fromEntries(namedColourCategories.map(id=>[id,0])) as Record<typeof namedColourCategories[number],number>;
  const oldCounts=empty(),newCounts=empty(),matrix=Object.fromEntries(namedColourCategories.map(id=>[id,empty()]));
  const proposed=before.colours.map((colour,index)=>{
    const result=classifyColourCategory(colour.hex);
    oldCounts[colour.category]++;newCounts[result.category]++;matrix[colour.category]![result.category]++;
    return {index,name:colour.name,hex:colour.hex,previous:colour.category,...result};
  });
  const ambiguous=[...proposed].sort((a,b)=>a.categoryMargin-b.categoryMargin||a.index-b.index);
  return {version:categoryConfig.version,records:proposed.length,changed:proposed.filter(c=>c.category!==c.previous).length,
    distribution:namedColourCategories.map(id=>({id,label:id[0]!.toUpperCase()+id.slice(1),before:oldCounts[id],after:newCounts[id],delta:newCounts[id]-oldCounts[id]})),
    matrix,ambiguityThreshold:categoryConfig.ambiguityMargin,ambiguousCount:ambiguous.filter(c=>c.categoryMargin<categoryConfig.ambiguityMargin).length,
    weakestCount:proposed.filter(c=>c.categoryScores[c.category]<.25).length,mostAmbiguous:ambiguous.slice(0,40),
    limitations:'Labels and thresholds are project conventions; reference checks are regression evidence, not audience accuracy. Cyan/teal are blue with retained green membership; bright magenta is pink, darker magenta purple; maroon/burgundy red; olive green; sand beige brown, pale cream white/yellow; taupe grey/brown. Margins are score differences, not confidence probabilities.'};
}
const root=fileURLToPath(new URL('../../../',import.meta.url));
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
  try{
    if(process.argv.length!==3)throw Error();
    const bytes=readFileSync(resolve(process.argv[2]!)),beforeSha256=createHash('sha256').update(bytes).digest('hex');
    const report=assessNamedColourCategories(JSON.parse(bytes.toString('utf8')));
    const reference=JSON.parse(readFileSync(new URL('../tests/fixtures/colour-category-reference.json',import.meta.url),'utf8')) as {samples:{id:string;hex:string;expected:string[];partition:string;boundary:boolean}[]};
    const samples=reference.samples.map(row=>({...row,...classifyColourCategory(row.hex)}));
    if(samples.some(row=>!row.expected.includes(row.category)))throw Error();
    const directory=resolve(root,'.cache/colour-category-review',beforeSha256.slice(0,12));mkdirSync(directory,{recursive:true});
    writeFileSync(resolve(directory,'migration.json'),JSON.stringify({beforeSha256,...report,reference:samples},null,2)+'\n');
    const lines=['# Proposed named-colour category migration','',`Before SHA-256: ${beforeSha256}`,`Model: ${report.version}; records: ${report.records}; changed: ${report.changed}.`,
      `${report.ambiguousCount} have margin < ${report.ambiguityThreshold}; ${report.weakestCount} have winning score < .25.`,
      '',report.limitations,'','## Distribution','','| Category | Before | Proposed | Delta |','| --- | ---: | ---: | ---: |',...report.distribution.map(r=>`| ${r.label} | ${r.before} | ${r.after} | ${r.delta} |`),
      '','## Migration matrix','', 'Rows are previous categories; columns are proposed categories.','',`| From / To | ${namedColourCategories.join(' | ')} |`,`| --- | ${namedColourCategories.map(()=>'---:').join(' | ')} |`,...namedColourCategories.map(id=>`| ${id} | ${namedColourCategories.map(to=>report.matrix[id]![to]).join(' | ')} |`),
      '','## Most ambiguous','', '| Name | HEX | Previous | Proposed | Margin |','| --- | --- | --- | --- | ---: |',...report.mostAmbiguous.map(r=>`| ${r.name.replaceAll('|','/')} | ${r.hex} | ${r.previous} | ${r.category} | ${r.categoryMargin} |`),
      '',`Reference set: ${samples.length}/${samples.length} allowed-label matches. Labels authored independently of catalogue assignments; initial55/56 exposed cornsilk. High-lightness neutrality was refined with that example, so this is regression evidence, not a blind accuracy estimate.`,''];
    writeFileSync(resolve(directory,'migration.md'),lines.join('\n'));
    const escape=(s:string)=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
    const cards=[...samples.map(s=>({name:s.id,hex:s.hex,category:s.category,margin:s.categoryMargin,note:'Reference: '+s.expected.join('/')})),...report.mostAmbiguous.slice(0,24).map(s=>({name:s.name,hex:s.hex,category:s.category,margin:s.categoryMargin,note:'Previous: '+s.previous}))];
    writeFileSync(resolve(directory,'samples.html'),'<!doctype html><html lang="en"><meta charset="utf-8"><title>Category migration samples</title><style>body{font:16px system-ui;margin:24px;color:#18212b;background:#f4f5f7}main{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}article{background:white;border:1px solid #bac3cd}i{display:block;height:100px}p{margin:12px;line-height:1.5}small{display:block}h1{font-size:24px}</style><h1>Proposed colour categories</h1><p>56 labelled references, then24 ambiguous catalogue samples. Colour names remain outside swatches. Scores are memberships, not confidence probabilities.</p><main>'+cards.map(c=>`<article><i style="background:${c.hex}"></i><p><strong>${escape(c.name)}</strong><small>${c.hex} · ${c.category} · margin ${c.margin.toFixed(3)}</small><small>${escape(c.note)}</small></p></article>`).join('')+'</main></html>');
    console.log(JSON.stringify({directory,records:report.records,changed:report.changed,ambiguous:report.ambiguousCount,referenceMatches:samples.length,distribution:report.distribution}));
  }catch{console.error('Named-colour category assessment failed. Supply one valid catalogue JSON path; no catalogue was changed.');process.exitCode=1;}
}
