import {zipSync,unzipSync} from 'fflate';
import {settingsRecord,type DesignSettings} from '../settings.js';
import {validateDesignSettings} from './validate.js';
import {LayoutInputError} from '../validation.js';
export const bundleLimits=Object.freeze({archive:20*1024*1024,total:24*1024*1024,entry:2*1024*1024,settings:128*1024,files:64,fonts:30});
export interface BundleFont {readonly family:string;readonly style:'normal'|'italic'|'oblique';readonly weight:string;readonly unicodeRange:string;readonly path:string;readonly sha256:string;readonly bytes:number;readonly licence:string;readonly licenceSha256:string}
export interface DesignBundle {readonly settings:DesignSettings;readonly fonts:readonly BundleFont[];readonly files:Readonly<Record<string,Uint8Array>>}
export const bundleFail=():never=>{throw new LayoutInputError('design.bundle');};
const encoder=new TextEncoder(),decoder=new TextDecoder('utf-8',{fatal:true});
export const bundleHash=async(bytes:Uint8Array)=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',Uint8Array.from(bytes).buffer)),n=>n.toString(16).padStart(2,'0')).join('');
export const bundleFilename=(name:string)=>(name.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,80)||'design-preset')+'.zip';
const pathOK=(name:string)=>/^(manifest\.json|settings\.json|fonts\/font-\d{1,2}\.woff2|licences\/font-\d{1,2}\.txt)$/.test(name);
const digest=(v:unknown):v is string=>typeof v==='string'&&/^[a-f0-9]{64}$/.test(v);

/** v1 accepts stored ZIP entries only (WOFF2 is already compressed).
 * Check all sizes/paths/local offsets before the library allocates output. */
function preflight(bytes:Uint8Array):void{
  if(bytes.length<22||bytes.length>bundleLimits.archive)return bundleFail();
  const d=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength),end=bytes.length-22;
  if(d.getUint32(end,true)!==0x06054b50||d.getUint16(end+20,true)!==0||d.getUint16(end+4,true)!==0||d.getUint16(end+6,true)!==0)return bundleFail();
  const count=d.getUint16(end+10,true),sizeCentral=d.getUint32(end+12,true),start=d.getUint32(end+16,true);
  if(count<2||count>bundleLimits.files||count!==d.getUint16(end+8,true)||start+sizeCentral!==end)return bundleFail();
  let cursor=start,total=0,localCursor=0;const names=new Set<string>();
  for(let i=0;i<count;i++){
    if(cursor+46>end||d.getUint32(cursor,true)!==0x02014b50)return bundleFail();
    const flags=d.getUint16(cursor+8,true),method=d.getUint16(cursor+10,true),size=d.getUint32(cursor+24,true),compressed=d.getUint32(cursor+20,true),len=d.getUint16(cursor+28,true),extra=d.getUint16(cursor+30,true),comment=d.getUint16(cursor+32,true),offset=d.getUint32(cursor+42,true);
    if(cursor+46+len+extra+comment>end||flags!==0||method!==0||size!==compressed||size>bundleLimits.entry||extra!==0||comment!==0||offset!==localCursor)return bundleFail();
    const name=decoder.decode(bytes.subarray(cursor+46,cursor+46+len));
    if(!pathOK(name)||names.has(name)||((name==='settings.json'||name==='manifest.json')&&size>bundleLimits.settings))return bundleFail();names.add(name);
    if(offset+30>start||d.getUint32(offset,true)!==0x04034b50||d.getUint16(offset+6,true)!==flags||d.getUint16(offset+8,true)!==method||d.getUint32(offset+18,true)!==size||d.getUint32(offset+22,true)!==size||d.getUint32(offset+14,true)!==d.getUint32(cursor+16,true))return bundleFail();
    const localLen=d.getUint16(offset+26,true),localExtra=d.getUint16(offset+28,true);
    if(localLen!==len||localExtra!==0||decoder.decode(bytes.subarray(offset+30,offset+30+localLen))!==name)return bundleFail();
    localCursor=offset+30+localLen+size;if(localCursor>start)return bundleFail();
    total+=size;if(total>bundleLimits.total)return bundleFail();cursor+=46+len;
  }
  if(cursor!==end||localCursor!==start||!names.has('manifest.json')||!names.has('settings.json'))return bundleFail();
}
export async function readDesignBundle(bytes:Uint8Array):Promise<DesignBundle>{
 try{
  preflight(bytes);const files=unzipSync(bytes);
  const raw=settingsRecord(JSON.parse(decoder.decode(files['manifest.json']!)),['schema','settingsSha256','fonts']);
  if(raw.schema!=='kanbien.design-bundle/v1'||!digest(raw.settingsSha256)||!Array.isArray(raw.fonts)||raw.fonts.length>bundleLimits.fonts||await bundleHash(files['settings.json']!)!==raw.settingsSha256)return bundleFail();
  const settings=validateDesignSettings(JSON.parse(decoder.decode(files['settings.json']!)));
  const paths=new Set(['manifest.json','settings.json']),faces=new Set<string>(),fonts:BundleFont[]=[];
  for(const value of raw.fonts){
   const p=settingsRecord(value,['family','style','weight','unicodeRange','path','sha256','bytes','licence','licenceSha256']);
   if(typeof p.family!=='string'||!p.family||p.family.length>100||!/^[A-Za-z0-9 -]+$/.test(p.family)||!['normal','italic','oblique'].includes(p.style as string)||typeof p.weight!=='string'||!/^\d{1,4}( \d{1,4})?$/.test(p.weight)||p.weight.split(' ').some(n=>Number(n)<1||Number(n)>1000)||Number(p.weight.split(' ')[0])>Number(p.weight.split(' ').at(-1))||typeof p.unicodeRange!=='string'||p.unicodeRange.length>2000||!/^U\+[0-9A-F?]+(?:-[0-9A-F]+)?(?:,\s*U\+[0-9A-F?]+(?:-[0-9A-F]+)?)*$/i.test(p.unicodeRange)||typeof p.path!=='string'||!/^fonts\/font-\d{1,2}\.woff2$/.test(p.path)||typeof p.licence!=='string'||!/^licences\/font-\d{1,2}\.txt$/.test(p.licence)||!digest(p.sha256)||!digest(p.licenceSha256))return bundleFail();
   const data=files[p.path],licence=files[p.licence],face=p.family+'/'+p.style+'/'+p.weight;
   if(!data||!licence||paths.has(p.path)||faces.has(face)||data.length!==p.bytes||data.length<4||decoder.decode(data.subarray(0,4))!=='wOF2'||licence.length<20||await bundleHash(data)!==p.sha256||await bundleHash(licence)!==p.licenceSha256)return bundleFail();
   decoder.decode(licence);paths.add(p.path);paths.add(p.licence);faces.add(face);fonts.push(Object.freeze(p as unknown as BundleFont));
  }
  if(Object.keys(files).some(p=>!paths.has(p)))return bundleFail();
  const generic=new Set(['serif','sans-serif','system-ui','monospace','cursive','fantasy','math','ui-serif','ui-sans-serif','ui-monospace']);
  for(const [key,stack]of Object.entries(settings.tokens).filter(([k])=>k.endsWith('-font-family'))){
   const family=stack.split(',')[0]!.trim().replace(/^["']|["']$/g,''),prefix=key.slice(0,-'font-family'.length),weight=Number(settings.tokens[prefix+'font-weight']),style=settings.tokens[prefix+'font-style'];
   if(!generic.has(family)&&!fonts.some(f=>f.family===family&&f.style===style&&weight>=Number(f.weight.split(' ')[0])&&weight<=Number(f.weight.split(' ').at(-1))))return bundleFail();
  }
  if(fonts.some(font=>!Object.entries(settings.tokens).some(([key,stack])=>{
   if(!key.endsWith('-font-family')||stack.split(',')[0]!.trim().replace(/^["']|["']$/g,'')!==font.family)return false;
   const prefix=key.slice(0,-'font-family'.length),weight=Number(settings.tokens[prefix+'font-weight']);return settings.tokens[prefix+'font-style']===font.style&&weight>=Number(font.weight.split(' ')[0])&&weight<=Number(font.weight.split(' ').at(-1));
  })))return bundleFail();
  return Object.freeze({settings,fonts:Object.freeze(fonts),files:Object.freeze(files)});
 }catch{return bundleFail();}
}
export async function writeDesignBundle(input:DesignBundle):Promise<Uint8Array>{
 try{
  const settings=validateDesignSettings(input.settings),data=encoder.encode(JSON.stringify(settings)),files:Record<string,Uint8Array>={'settings.json':data};
  for(const f of input.fonts){files[f.path]=input.files[f.path]!;files[f.licence]=input.files[f.licence]!;}
  files['manifest.json']=encoder.encode(JSON.stringify({schema:'kanbien.design-bundle/v1',settingsSha256:await bundleHash(data),fonts:input.fonts}));
  const bytes=zipSync(files,{level:0,mtime:new Date('2020-01-01T00:00:00Z')});await readDesignBundle(bytes);return bytes;
 }catch{return bundleFail();}
}
