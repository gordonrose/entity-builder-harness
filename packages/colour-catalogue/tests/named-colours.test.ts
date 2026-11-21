import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {namedColourClassification,legacyNamedColourClassification,validateNamedColourIndex,classifyNamedColour, namedColourCategories, validateNamedColours} from "../colour/named-colours.js";
import {parseNamedColourCsv, namedColourSource, buildNamedColours,enrichNamedColours} from "../02.resolvers/buildNamedColours.js";
import {hueFamilyIds,toneIds,temperatureIds,styleIds} from '../colour/classification-config.js';
import {assessNamedColourCategories} from '../02.resolvers/assessNamedColourCategories.js';
import {classifyColourCategory} from '../colour/classify-category.js';
import {classifyColour} from '../colour/classify-colour.js';
const root = new URL("../01.tokens/", import.meta.url);

// Full-source generation is tested below; validation/migration negatives need
// only two records, avoiding repeated 32k-row generation for each small mutation.
function smallCatalogue(){
  const source=JSON.parse(readFileSync(new URL('06.colour/named/source.json',root),'utf8'));
  const colours=[['Red','#ff0000'],['Blue','#0000ff']].map(([name,hex])=>({name,hex,...classifyColourCategory(hex!),classification:classifyColour(hex!)}));
  return validateNamedColours({schema:'kanbien.named-colours/v1',classification:namedColourClassification,
    source:{repository:source.repository,revision:source.revision,dataSha256:source.dataSha256,license:'MIT',licenseText:readFileSync(new URL('06.colour/named/LICENSE',root),'utf8')},
    colours,categories:namedColourCategories.map(id=>({id,label:id[0]!.toUpperCase()+id.slice(1),count:colours.filter(c=>c.category===id).length}))});
}

test("the complete pinned source is retained, classified once, attributed and freshly generated offline", () => {
  const catalogue = namedColourSource();
  const rows = parseNamedColourCsv(readFileSync(new URL("06.colour/named/colornames.csv", root), "utf8")).slice(1);
  assert.equal(catalogue.colours.length, 32004);
  assert.deepEqual(catalogue.colours.map(c => [c.name, c.hex]), rows.map(r => r.slice(0, 2)));
  assert.equal(catalogue.source.licenseText, readFileSync(new URL("06.colour/named/LICENSE", root), "utf8"));
  assert.equal(catalogue.source.revision, "471fb3a6812d3943e99ef4bcc25b99eb77c4b502");
  assert.deepEqual(catalogue.categories.map(c => c.id), namedColourCategories);
  assert.equal(catalogue.categories.reduce((sum, c) => sum + c.count, 0), 32004);
  assert.ok(catalogue.categories.every(c => c.count > 0));
  for(const colour of catalogue.colours){
    assert.deepEqual({category:colour.category,categoryScores:colour.categoryScores,categoryMargin:colour.categoryMargin},classifyColourCategory(colour.hex));
    assert.ok(colour.classification);assert.equal(colour.classification.version,'1.0.0');
    for(const [name,ids] of [['hueFamily',hueFamilyIds],['tone',toneIds],['temperature',temperatureIds],['style',styleIds]] as const){
      assert.deepEqual(Object.keys(colour.classification[name]),ids);
      for(const value of Object.values(colour.classification[name]))assert.ok(Number.isFinite(value)&&value>=0&&value<=1);
    }
  }
  assert.deepEqual(JSON.parse(readFileSync(new URL("generated/named-colours.json", root), "utf8")), catalogue);
  const index=validateNamedColourIndex(JSON.parse(readFileSync(new URL('generated/named-colours-index.json',root),'utf8')));
  assert.deepEqual(index.colours,catalogue.colours.map(({name,hex,category,classification})=>({name,hex,category,lightness:classification!.oklch.l,tone:classification!.tone})));
  assert.deepEqual(index.categories,catalogue.categories);
  assert.equal(buildNamedColours("check").changed, false);
});

test("eleven deterministic browsing buckets cover canonical examples, reject unsafe inputs, and do not interpret names", () => {
  const examples = {red: "#ff0000", blue: "#0000ff", green: "#00ff00", pink: "#ffc0cb", purple: "#800080", orange: "#ff8000", yellow: "#ffff00", brown: "#8b4513", grey: "#888888", black: "#000000", white: "#ffffff"};
  for (const [category, hex] of Object.entries(examples)) assert.equal(classifyNamedColour(hex), category, hex);
  assert.equal(classifyNamedColour("#c93f38"), "red");
  assert.equal(classifyNamedColour("#e56e24"), "orange");
  for (const hex of ["red", "#fff", "url(example)", "#000000;display:none", "#gggggg"]) assert.throws(() => classifyNamedColour(hex), {code: "colour.invalid"});
});

test("CSV parsing preserves quoted names, Unicode and commas, and refuses broken quotations", () => {
  assert.deepEqual(parseNamedColourCsv('name,hex,good name\r\n"Comma, name",#112233,x\r\n"Say ""hello""",#445566,\nÉcru,#ddccaa,\n'), [["name", "hex", "good name"], ["Comma, name", "#112233", "x"], ['Say "hello"', "#445566", ""], ["Écru", "#ddccaa", ""]]);
  for (const csv of ['"unfinished', '"closed"stray,hex', 'bad"quote,hex']) assert.throws(() => parseNamedColourCsv(csv));
});

test("the asset validator rejects unknown keys, false category totals, duplicates and unsafe swatch values", () => {
  const complete = smallCatalogue();
  const selected=complete.colours.slice(0,2);
  const original=validateNamedColours({...complete,colours:selected,categories:complete.categories.map(c=>({...c,count:selected.filter(v=>v.category===c.id).length}))});
  const edits = [
    (v: any) => {v.extra = true;},
    (v: any) => {v.colours[0].categoryScores.red=NaN;},
    (v: any) => {delete v.colours[0].categoryScores.white;},
    (v: any) => {v.colours[0].categoryMargin=-1;},
    (v: any) => {v.schema = "other";},
    (v: any) => {v.source.repository = "https://untrusted.invalid";},
    (v: any) => {v.categories[0].count++;},
    (v: any) => {v.categories.pop();},
    (v: any) => {v.colours[0].category = "white";},
    (v: any) => {v.colours[0].hex = "url(example)";},
    (v: any) => {v.colours[0].name = "<script>";},
    (v: any) => {v.colours[1] = v.colours[0];},
    (v: any) => {v.classification.version = "unreviewed";},
    (v: any) => {delete v.colours[0].classification;},
    (v: any) => {v.colours[0].classification.tone.jewel = NaN;},
    (v: any) => {v.colours[0].classification.version = 'stale';},
  ];
  for (const edit of edits) {const value = structuredClone(original); edit(value); assert.throws(() => validateNamedColours(value), {code: "colour.invalid"});}
  assert.ok(Object.isFrozen(original.colours[0]));
  assert.ok(Object.isFrozen(original.classification));
  const input = structuredClone(original);
  const checked = validateNamedColours(input);
  assert.notEqual(checked.source, input.source);
  assert.equal(Object.isFrozen(input.source), false);
  assert.equal(Reflect.set(input.source, "licenseText", "Changed by caller"), true);
  assert.notEqual(checked.source.licenseText, input.source.licenseText);
});

test('enrichment migrates legacy categories, preserves source/name/HEX, accepts aliases and is idempotent',()=>{
  const full=smallCatalogue(),first=full.colours[0]!;
  const colours=[{name:first.name,hex:first.hex,category:first.category},{name:'Alias fixture',hex:first.hex,category:first.category}];
  const legacy={...full,classification:legacyNamedColourClassification,colours,categories:full.categories.map(c=>({...c,count:c.id===first.category?2:0}))};
  const before=structuredClone(legacy),enriched=enrichNamedColours(legacy);
  assert.deepEqual(legacy,before);
  assert.deepEqual(enriched.colours.map(({classification,categoryScores,categoryMargin,...original})=>original),colours);
  assert.deepEqual(enriched.source,legacy.source);assert.deepEqual(enriched.categories,legacy.categories);assert.equal(enriched.classification.version,'perceptual-categories-v1');
  assert.deepEqual(enriched.colours[0]!.classification,enriched.colours[1]!.classification);
  assert.deepEqual(enrichNamedColours(enriched),enriched);
  assert.deepEqual(validateNamedColours(legacy),legacy);
  assert.throws(()=>enrichNamedColours({...legacy,colours:[{...colours[0],hex:'#invalid'}]}),{code:'colour.invalid'});
});

test('migration matrix totals agree and old assignments do not train the classifier',()=>{
  const full=smallCatalogue();
  const colours=[{name:'Wrong red',hex:'#ff0000',category:'grey'},{name:'Wrong white',hex:'#ffffff',category:'red'}];
  const before={...full,classification:legacyNamedColourClassification,colours,categories:full.categories.map(c=>({...c,count:colours.filter(v=>v.category===c.id).length}))};
  const report=assessNamedColourCategories(before);
  assert.equal(report.changed,2);assert.equal(report.matrix.grey!.red,1);assert.equal(report.matrix.red!.white,1);
  assert.equal(report.distribution.reduce((s,c)=>s+c.before,0),2);assert.equal(report.distribution.reduce((s,c)=>s+c.after,0),2);
  assert.deepEqual(report,assessNamedColourCategories(before));
  const after=enrichNamedColours(before);assert.deepEqual(after.colours.map(c=>c.category),['red','white']);
  const index={...after,schema:'kanbien.named-colours-index/v2',colours:after.colours.map(({name,hex,category,classification})=>({name,hex,category,lightness:classification!.oklch.l,tone:classification!.tone}))};
  assert.deepEqual(validateNamedColourIndex(index),index);
  assert.throws(()=>validateNamedColours(index),{code:'colour.invalid'});
  assert.throws(()=>validateNamedColourIndex({...index,colours:after.colours}),{code:'colour.invalid'});
  assert.throws(()=>validateNamedColourIndex({...index,schema:'kanbien.named-colours-index/v1'}),{code:'colour.invalid'});
  for(const value of [NaN,Infinity,-.01,1.01,'0.5',undefined]){
    assert.throws(()=>validateNamedColourIndex({...index,colours:index.colours.map(c=>({...c,lightness:value}))}),{code:'colour.invalid'});
    for(const id of toneIds)assert.throws(()=>validateNamedColourIndex({...index,colours:index.colours.map(c=>({...c,tone:{...c.tone,[id]:value}}))}),{code:'colour.invalid'});
  }
  for(const tone of [{}, {...index.colours[0]!.tone,unexpected:0}])assert.throws(()=>validateNamedColourIndex({...index,colours:index.colours.map(c=>({...c,tone}))}),{code:'colour.invalid'});
  const checked=validateNamedColourIndex(index);
  assert.notEqual(checked.colours[0]!.tone,index.colours[0]!.tone);
  assert.ok(Object.isFrozen(checked.colours[0]!.tone));
});
