import {readFileSync, writeFileSync, mkdirSync} from "node:fs";
import {createHash} from "node:crypto";
import {fileURLToPath, pathToFileURL} from "node:url";
import {resolve} from "node:path";
import {DesignConfigurationError} from "@kanbien/design-system/compiler";
import {colourRecord} from "@kanbien/design-system/colour";
import {validateNamedColourIndex, namedColourCategories, namedColourClassification, validateNamedColours, type NamedColourCatalogue} from "../colour/named-colours.js";
import {classifyColour,type ColourClassification} from '../colour/classify-colour.js';
import {classifyColourCategory,type CategoryClassification} from '../colour/classify-category.js';
const root = fileURLToPath(new URL("../01.tokens/", import.meta.url));
const directory = resolve(root, "06.colour/named");
const hash = (bytes: Buffer) => createHash("sha256").update(bytes).digest("hex");

/** Regenerate only calculated metadata; duplicate HEX values share one result. */
export function enrichNamedColours(raw:unknown):NamedColourCatalogue {
  const catalogue=validateNamedColours(raw),cache=new Map<string,{classification:ColourClassification;category:CategoryClassification}>();
  const colours=catalogue.colours.map((entry,index)=>{
    try {
      let result=cache.get(entry.hex);
      if(!result){result={classification:classifyColour(entry.hex),category:classifyColourCategory(entry.hex)};cache.set(entry.hex,result);}
      return {...entry,classification:result.classification,...result.category};
    }catch{throw new DesignConfigurationError('colour.reference',`named-colours.rows[${index}]`);}
  });
  const categories=catalogue.categories.map(c=>({...c,count:colours.filter(v=>v.category===c.id).length}));
  return validateNamedColours({...catalogue,classification:namedColourClassification,categories,colours});
}

/** RFC4180-style rows, including quoted commas and doubled quotes. No guessed repair. */
export function parseNamedColourCsv(text: string): string[][] {
  const rows: string[][] = []; let row: string[] = [], value = "", quoted = false, closed = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i]!;
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') {value += '"'; i++;}
      else if (c === '"') {quoted = false; closed = true;}
      else value += c;
    } else if (c === '"' && !value && !closed) quoted = true;
    else if (c === ",") {row.push(value); value = ""; closed = false;}
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(value); rows.push(row); row = []; value = ""; closed = false;
    } else {if (closed || c === '"') throw new Error("Invalid CSV"); value += c;}
  }
  if (quoted) throw new Error("Invalid CSV");
  if (row.length || value || closed) {row.push(value); rows.push(row);}
  return rows;
}
export function namedColourSource() {
  try {
    const source = colourRecord(JSON.parse(readFileSync(resolve(directory, "source.json"), "utf8")), ["schema", "repository", "revision", "retrievedOn", "records", "dataSha256", "license", "licenseSha256"]);
    const data = readFileSync(resolve(directory, "colornames.csv")), license = readFileSync(resolve(directory, "LICENSE"));
    if (source.schema !== "kanbien.named-colours-source/v1" || source.repository !== "https://github.com/meodai/color-names" || source.license !== "MIT" ||
        typeof source.revision !== "string" || !/^[a-f0-9]{40}$/.test(source.revision) || typeof source.retrievedOn !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(source.retrievedOn) ||
        !Number.isSafeInteger(source.records) || (source.records as number) < 1 || source.dataSha256 !== hash(data) || source.licenseSha256 !== hash(license)) throw new Error();
    const rows = parseNamedColourCsv(data.toString("utf8"));
    if (JSON.stringify(rows.shift()) !== JSON.stringify(["name", "hex", "good name"]) || rows.length !== source.records) throw new Error();
    const counts = Object.fromEntries(namedColourCategories.map(id => [id, 0]));
    const colours = rows.map((row,index) => {
      try {
        if (row.length !== 3 || !["", "x"].includes(row[2]!)) throw new Error();
        const result=classifyColourCategory(row[1]!); counts[result.category]!++;
        return {name: row[0], hex: row[1], ...result,classification:classifyColour(row[1]!)};
      }catch{throw new DesignConfigurationError('colour.reference',`named-colours.rows[${index}]`);}
    });
    return validateNamedColours({schema: "kanbien.named-colours/v1", source: {repository: source.repository, revision: source.revision, dataSha256: source.dataSha256, license: "MIT", licenseText: license.toString("utf8")}, classification: namedColourClassification,
      categories: namedColourCategories.map(id => ({id, label: id[0]!.toUpperCase() + id.slice(1), count: counts[id]})), colours});
  } catch(error) {if(error instanceof DesignConfigurationError)throw error;throw new DesignConfigurationError("colour.reference", "named-colours");}
}
export function buildNamedColours(mode: "check" | "write" = "check") {
  if (mode !== "check" && mode !== "write") throw new DesignConfigurationError("command.arguments", "named-colours");
  const started=performance.now(),catalogue = namedColourSource();
  const index=validateNamedColourIndex({...catalogue,schema:'kanbien.named-colours-index/v2',colours:catalogue.colours.map(({name,hex,category,classification})=>({name,hex,category,lightness:classification!.oklch.l,tone:classification!.tone}))});
  // Validate both assets before writing either. Compact rows avoid whitespace bloat.
  const assets=[['named-colours.json',catalogue],['named-colours-index.json',index]] as const;
  const outputs=assets.map(([name,value])=>{
    const next=JSON.stringify({...value,colours:[]},null,2).replace('"colours": []','"colours": [\n'+value.colours.map(c=>'    '+JSON.stringify(c)).join(',\n')+'\n  ]')+'\n';
    const file=resolve(root,'generated',name);let previous='';try{previous=readFileSync(file,'utf8');}catch{}
    return {file,next,changed:next!==previous,bytes:Buffer.byteLength(next)};
  });
  if(mode==='check'&&outputs.some(o=>o.changed))throw new DesignConfigurationError('output.stale','named-colours');
  if(mode==='write'){mkdirSync(resolve(root,'generated'),{recursive:true});for(const output of outputs)if(output.changed)writeFileSync(output.file,output.next);}
  return {colours:catalogue.colours.length,categories:catalogue.categories,changed:outputs.some(o=>o.changed),bytes:outputs[0]!.bytes,indexBytes:outputs[1]!.bytes,elapsedMs:Math.round(performance.now()-started)};
}
if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  try {
    if (process.argv.length > 3 || ![undefined, "--check", "--write"].includes(process.argv[2])) throw new Error();
    console.log(JSON.stringify(buildNamedColours(process.argv[2] === "--write" ? "write" : "check")));
  } catch(error) {
    const row=error instanceof DesignConfigurationError&&/^named-colours\.rows\[\d+\]$/.test(error.location)?` at ${error.location}`:'';
    console.error("Named-colour source validation or freshness failed"+row+"."); process.exitCode = 1;
  }
}
