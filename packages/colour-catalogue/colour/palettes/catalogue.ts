import {paletteColour,validatePaletteColour,scoreColourFeeling,type PaletteColour} from './scoring.js';
import {paletteConfigFingerprint,paletteRegistry,paletteRules,feelingIds,PaletteInputError,type FeelingId} from './config.js';
import {namedColourCategories,type NamedColourCategory} from '../category-config.js';
export interface PaletteAlias {id:string;name:string;hex:string}
export interface IndexedColour extends PaletteColour {aliases:PaletteAlias[];feelings:Record<FeelingId,number>}
export interface PaletteIndex {
  schema:'kanbien.palette-index/v1';recordCount:number;uniqueHexCount:number;
  source?:{repository:string;revision:string;dataSha256:string;license:'MIT';licenseText:string};
  versions:{registry:string;rules:string;config:string;engine:string;prng:string;catalogue:string;classifier:string};
  sourceOrder:string[];colours:IndexedColour[];buckets:Record<NamedColourCategory,string[]>;
}
export interface CatalogueRow {id?:string;name:string;hex:string;category:NamedColourCategory;categoryScores?:Record<NamedColourCategory,number>}
export const compare=(a:string,b:string)=>a<b?-1:a>b?1:0;
export const stableColourId=(row:Pick<CatalogueRow,'id'|'name'>)=>row.id??'named:'+encodeURIComponent(row.name);
/** Build once, leaving source records and their order untouched. Names are stable IDs when the source has none. */
export function createPaletteIndex(rows:readonly CatalogueRow[],versions:{catalogue:string;classifier:string}):PaletteIndex {
  const map=new Map<string,IndexedColour>(),ids=new Set<string>(),names=new Map<string,string>(),sourceOrder:string[]=[];
  for(const row of rows){
    if(!row||typeof row.name!=='string'||!row.name||typeof row.hex!=='string'||!/^#[\da-f]{6}$/i.test(row.hex)||!namedColourCategories.some(c=>c===row.category)||(row.id!==undefined&&(typeof row.id!=='string'||!row.id)))throw new PaletteInputError('catalogue');
    const id=stableColourId(row),hex=row.hex.toUpperCase();if(ids.has(id))throw new PaletteInputError('catalogue');ids.add(id);sourceOrder.push(id);
    if(names.has(row.name)&&names.get(row.name)!==hex)throw new PaletteInputError('alias-conflict');names.set(row.name,hex);
    let colour=map.get(hex);
    if(!colour){const features=paletteColour(hex);if(features.category!==row.category)throw new PaletteInputError('alias-conflict');
      colour={...features,aliases:[],feelings:Object.fromEntries(feelingIds.map(id=>[id,scoreColourFeeling(features,id)])) as Record<FeelingId,number>};map.set(hex,colour);
    }
    if(row.category!==colour.category||(row.categoryScores&&namedColourCategories.some(c=>!Number.isFinite(row.categoryScores![c])||Math.abs(row.categoryScores![c]-colour!.categories[c])>1e-6)))throw new PaletteInputError('alias-conflict');
    colour.aliases.push({id,name:row.name,hex:row.hex});
  }
  const colours=[...map.values()].sort((a,b)=>compare(a.hex,b.hex));for(const c of colours)c.aliases.sort((a,b)=>compare(a.id,b.id));
  const buckets=Object.fromEntries(namedColourCategories.map(c=>[c,colours.filter(v=>v.category===c).map(v=>v.hex)])) as PaletteIndex['buckets'];
  const index:PaletteIndex={schema:'kanbien.palette-index/v1',recordCount:rows.length,uniqueHexCount:colours.length,versions:{registry:paletteRegistry.version,rules:paletteRules.version,config:paletteConfigFingerprint,engine:paletteRules.generation.engineVersion,prng:paletteRules.generation.prngVersion,...versions},sourceOrder,colours,buckets};
  validatePaletteIndex(index);return index;
}
export function validatePaletteIndex(raw:unknown):PaletteIndex {
  const v=raw as PaletteIndex,fail=()=>{throw new PaletteInputError('index');};
  if(v?.source&&(v.source.license!=='MIT'||![v.source.repository,v.source.revision,v.source.dataSha256,v.source.licenseText].every(s=>typeof s==='string'&&s.length>0)))fail();
  if(!v||v.schema!=='kanbien.palette-index/v1'||!v.versions||v.versions.config!==paletteConfigFingerprint||v.versions.registry!==paletteRegistry.version||v.versions.rules!==paletteRules.version||v.versions.engine!==paletteRules.generation.engineVersion||v.versions.prng!==paletteRules.generation.prngVersion||![v.versions.catalogue,v.versions.classifier].every(s=>typeof s==='string'&&s.length>0)||!Array.isArray(v.colours)||v.uniqueHexCount!==v.colours.length||!Array.isArray(v.sourceOrder)||v.recordCount!==v.sourceOrder.length)fail();
  const ids=new Set<string>(),hexes=new Set<string>();let count=0;
  for(const c of v.colours){validatePaletteColour(c);if(c.hex!==c.hex.toUpperCase()||hexes.has(c.hex)||!Array.isArray(c.aliases)||!c.aliases.length||!c.feelings)fail();hexes.add(c.hex);
    for(const id of feelingIds)if(!Number.isFinite(c.feelings[id])||c.feelings[id]<0||c.feelings[id]>1)fail();
    for(const a of c.aliases){if(!a||typeof a.id!=='string'||!a.id||typeof a.name!=='string'||!a.name||typeof a.hex!=='string'||a.hex.toUpperCase()!==c.hex||ids.has(a.id))fail();ids.add(a.id);count++;}
  }
  if(count!==v.recordCount||new Set(v.sourceOrder).size!==count||v.sourceOrder.some(id=>!ids.has(id))||!v.buckets||Object.keys(v.buckets).length!==11)fail();
  for(const id of namedColourCategories){const expected=v.colours.filter(c=>c.category===id).map(c=>c.hex).sort(compare);if(!Array.isArray(v.buckets[id])||JSON.stringify([...v.buckets[id]].sort(compare))!==JSON.stringify(expected))fail();}
  return v;
}
