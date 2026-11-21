import {readFile,readdir,mkdir,writeFile,rename,unlink} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {dirname,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {performance} from 'node:perf_hooks';
import {createPaletteIndex,validatePaletteIndex} from '../colour/palettes/catalogue.js';
import {validateNamedColours} from '../colour/named-colours.js';
import {PaletteInputError} from '../colour/palettes/config.js';
const root=fileURLToPath(new URL('../../../',import.meta.url));
const output=resolve(root,'packages/colour-catalogue/01.tokens/generated/palette-index.json');
const hash=(bytes:string|Buffer)=>createHash('sha256').update(bytes).digest('hex');
export async function buildPaletteIndex(mode:'write'|'check') {
  const start=performance.now(),source=await readFile(resolve(root,'packages/colour-catalogue/01.tokens/generated/named-colours.json'));
  const catalogue=validateNamedColours(JSON.parse(source.toString()));
  const paths=['packages/colour-catalogue/colour/classify-colour.ts','packages/colour-catalogue/colour/classification-config.ts','packages/colour-catalogue/colour/classify-category.ts','packages/colour-catalogue/colour/category-config.ts','packages/design-system/02.resolvers/colour/convertColour.ts','packages/design-system/02.resolvers/colour/colourMetrics.ts'];
  for(const file of (await readdir(resolve(root,'packages/colour-catalogue/colour/palettes'))).sort())if(file.endsWith('.ts'))paths.push('packages/colour-catalogue/colour/palettes/'+file);
  for(const file of (await readdir(resolve(root,'packages/design-system/02.resolvers/colour'))).sort())if(file.endsWith('.ts')){const path='packages/design-system/02.resolvers/colour/'+file;if(!paths.includes(path))paths.push(path);}
  const classifier=hash((await Promise.all(paths.map(async p=>p+'\n'+await readFile(resolve(root,p),'utf8')))).join('\n'));
  const index=createPaletteIndex(catalogue.colours,{catalogue:hash(source),classifier});
  index.source={...catalogue.source};
  if(index.recordCount!==catalogue.colours.length)throw new PaletteInputError('catalogue');
  const text=JSON.stringify(index)+'\n';validatePaletteIndex(JSON.parse(text));
  let previous='';try{previous=await readFile(output,'utf8');}catch(e){if((e as NodeJS.ErrnoException).code!=='ENOENT')throw e;}
  if(mode==='check'&&previous!==text)throw new Error('Palette index is stale. Run design:palettes:build.');
  if(mode==='write'&&previous!==text){await mkdir(dirname(output),{recursive:true});const temporary=output+'.'+process.pid+'.tmp';try{await writeFile(temporary,text,{flag:'wx'});await rename(temporary,output);}finally{await unlink(temporary).catch(e=>{if(e.code!=='ENOENT')throw e;});}}
  return {recordCount:index.recordCount,uniqueValidHexCount:index.uniqueHexCount,indexBytes:Buffer.byteLength(text),sha256:hash(text),coldBuildMs:performance.now()-start,changed:previous!==text,mode};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  if(!['--write','--check'].includes(process.argv[2]??''))throw new Error('Use --write or --check');
  console.log(JSON.stringify(await buildPaletteIndex(process.argv[2]==='--write'?'write':'check')));
}
