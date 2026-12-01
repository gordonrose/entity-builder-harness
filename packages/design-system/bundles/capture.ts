import {settingTokenNames,validateSettingToken,type DesignSettings} from '../contracts.js';
import {validateDesignSettings} from './validate.js';
import {bundleFail,bundleHash,bundleLimits,type BundleFont,type DesignBundle} from './archive.js';

/** The host supplies saved configuration; no document discovery or rendered state. */
export type DesignCaptureSnapshot=Omit<DesignSettings,'id'|'name'|'description'>;
export function captureDesignSettings(snapshot:DesignCaptureSnapshot,previous:DesignSettings|null):DesignSettings{
 return validateDesignSettings({...snapshot,id:previous?.id??'preset-'+crypto.randomUUID(),name:previous?.name??'Untitled design',description:previous?.description??''});
}
/** Read compiled defaults from a caller-owned scope, never find a specimen. */
export function readDesignTokens(scope:Element):Readonly<Record<string,string>>{
 const view=scope.ownerDocument.defaultView;if(!view)throw new Error('Design token scope is unavailable.');
 const css=view.getComputedStyle(scope);
 return Object.freeze(Object.fromEntries(settingTokenNames.map(key=>[key,validateSettingToken(key,css.getPropertyValue(key).trim())])));
}
const generic=new Set(['serif','sans-serif','system-ui','monospace','cursive','fantasy','math','ui-serif','ui-sans-serif','ui-monospace']);
const familyName=(s:string)=>s.trim().replace(/^["']|["']$/g,'');
function fontRules():CSSFontFaceRule[]{
 const result:CSSFontFaceRule[]=[];
 const walk=(rules:CSSRuleList)=>{for(const rule of Array.from(rules)){
  if(rule.type===CSSRule.FONT_FACE_RULE)result.push(rule as CSSFontFaceRule);
  else if('styleSheet' in rule){try{const sheet=(rule as CSSImportRule).styleSheet;if(sheet)walk(sheet.cssRules);}catch{/* unrelated cross-origin styles cannot supply portable fonts */}}
  else if('cssRules' in rule)walk((rule as CSSGroupingRule).cssRules);
 }};
 for(const sheet of Array.from(document.styleSheets)){try{walk(sheet.cssRules);}catch{/* only readable same-origin styles */}}
 return result;
}
async function localBytes(raw:string,max:number):Promise<Uint8Array>{
 const url=new URL(raw,document.baseURI);if(url.origin!==location.origin||!['http:','https:'].includes(url.protocol))return bundleFail();
 const response=await fetch(url);if(!response.ok||Number(response.headers.get('content-length'))>max||!response.body)return bundleFail();
 const reader=response.body.getReader(),chunks:Uint8Array[]=[];let total=0;
 while(true){const {done,value}=await reader.read();if(done)break;total+=value.length;if(total>max){await reader.cancel();return bundleFail();}chunks.push(value);}
 const result=new Uint8Array(total);let offset=0;for(const chunk of chunks){result.set(chunk,offset);offset+=chunk.length;}return result;
}
export async function collectDesignBundle(settings:DesignSettings,licenceUrl:string,existing:DesignBundle|null):Promise<DesignBundle>{
 const fonts:BundleFont[]=[],files:Record<string,Uint8Array>={};const rules=fontRules();let notices:string|null=null;
 const add=async(f:Omit<BundleFont,'path'|'licence'|'sha256'|'licenceSha256'|'bytes'>,bytes:Uint8Array,licence:Uint8Array)=>{
  if(fonts.some(v=>v.family===f.family&&v.style===f.style&&v.weight===f.weight))return;
  if(fonts.length>=bundleLimits.fonts)return bundleFail();const n=fonts.length,path=`fonts/font-${n}.woff2`,notice=`licences/font-${n}.txt`;
  files[path]=bytes;files[notice]=licence;fonts.push({...f,path,licence:notice,sha256:await bundleHash(bytes),licenceSha256:await bundleHash(licence),bytes:bytes.length});
 };
 for(const [key,stack]of Object.entries(settings.tokens).filter(([k])=>k.endsWith('-font-family'))){
  const family=familyName(stack.split(',')[0]!),prefix=key.slice(0,-'font-family'.length),weight=Number(settings.tokens[prefix+'font-weight']),style=settings.tokens[prefix+'font-style']!;
  if(generic.has(family))continue;
  const suitable=(f:{family:string;style:string;weight:string})=>f.family===family&&f.style===style&&weight>=Number(f.weight.split(' ')[0])&&weight<=Number(f.weight.split(' ').at(-1));
  const stored=existing?.fonts.find(suitable);
  if(stored){await add(stored,existing!.files[stored.path]!,existing!.files[stored.licence]!);continue;}
  const matches=rules.filter(r=>suitable({family:familyName(r.style.fontFamily),style:r.style.fontStyle,weight:r.style.fontWeight}));
  if(matches.length!==1)return bundleFail();const rule=matches[0]!,url=/url\(["']?([^"')]+)["']?\)/.exec(rule.style.getPropertyValue('src'))?.[1];
  if(!url)return bundleFail();
  notices??=new TextDecoder().decode(await localBytes(licenceUrl,bundleLimits.entry));
  const label=family.replace(/ Variable$/,'');
  const blocks=notices.split(/(?=^=== )/m).filter(block=>block.startsWith(`=== ${label} — `));
  if(blocks.length!==1)return bundleFail();
  await add({family,style:style as BundleFont['style'],weight:rule.style.fontWeight,unicodeRange:rule.style.getPropertyValue('unicode-range')||'U+0-10FFFF'},await localBytes(new URL(url,rule.parentStyleSheet?.href??document.baseURI).href,bundleLimits.entry),new TextEncoder().encode(blocks[0]!));
 }
 return {settings,fonts,files};
}
