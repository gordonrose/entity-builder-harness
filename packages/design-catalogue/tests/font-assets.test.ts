import assert from "node:assert/strict";
import test from "node:test";
import { cpSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import { DesignConfigurationError } from "../01.tokens/schema/tokens.schema.js";
import { validateFontCatalogue } from "../01.tokens/schema/font-catalogue.schema.js";
import { buildFontAssets } from "../02.resolvers/buildFontAssets.js";
import { generatedArtifacts, buildTokens } from "../02.resolvers/buildTokens.js";
import { fontAssets, brandProfiles, fontPersonality } from "../index.js";

const root = fileURLToPath(new URL("../", import.meta.url));
const require = createRequire(resolve(root,"package.json"));
const read = (file:string):unknown => JSON.parse(readFileSync(resolve(root,file),"utf8")) as unknown;
const families = () => read("01.tokens/01.foundation/font-families.json");
const catalogue = () => validateFontCatalogue(read("01.tokens/01.foundation/font-catalogue.json"),families());
const hash = (value:Uint8Array|string) => createHash("sha256").update(value).digest("hex");
function rejects(run:()=>unknown,code?:string) {
  assert.throws(run,error=>error instanceof DesignConfigurationError && (!code||error.code===code) && !error.message.includes("SENSITIVE_CANARY"));
}
function dependencies(target:string) {
  mkdirSync(target,{recursive:true});
  writeFileSync(resolve(target,"package.json"),readFileSync(resolve(root,"package.json")));
  for(const font of catalogue().filter(font=>font.delivery==="bundled")) {
    const source=font.source!;
    const destination=resolve(target,"node_modules",source.package);
    mkdirSync(dirname(destination),{recursive:true});
    mkdirSync(destination,{recursive:true});
    const original=dirname(require.resolve(source.package+"/package.json"));
    for(const file of new Set(["package.json","metadata.json","LICENSE",...source.faces.flatMap(face=>[
      "files/"+face.file,source.format==="variable"?(face.style==="normal"?"wght.css":"wght-italic.css"):String(face.weight)+(face.style==="italic"?"-italic":"")+".css"
    ])])) {
      mkdirSync(dirname(resolve(destination,file)),{recursive:true});
      cpSync(resolve(original,file),resolve(destination,file));
    }
  }
}
test("installed pinned fonts produce 240 families with verified static and variable Latin faces, fourteen deterministic artifacts and original notices",()=>{
  const result=buildFontAssets(catalogue(),families());
  assert.equal(result.fontAssets.length,240);
  assert.equal(result.fontAssets.flatMap(font=>font.faces).length,294);
  assert.equal(fontAssets.length,240);
  assert.equal(Object.keys(generatedArtifacts()).length, 14);
  assert.deepEqual(generatedArtifacts(),generatedArtifacts());
  assert.doesNotMatch(result.css,/https?:|local\(|@import/);
  for(const font of result.fontAssets) {
    assert.match(result.css,new RegExp(font.family));
    const notice=readFileSync(require.resolve(font.package+"/LICENSE"),"utf8");
    assert.ok(result.licenses.includes(notice));
    assert.ok(result.licenses.includes(font.copyright));
    assert.equal(font.licenseSha256,hash(notice));
    for(const face of font.faces) {
      const bytes=readFileSync(require.resolve(font.package+"/files/"+face.file));
      assert.equal(face.sha256,hash(bytes));
      assert.equal(face.bytes,bytes.length);
      assert.equal(bytes.toString("ascii",0,4),"wOF2");
    }
  }
  for(const profile of brandProfiles) {
    const recommended=profile.pairings.filter(pair=>pair.recommended);
    assert.equal(recommended.length,3);
    assert.ok(recommended.some(pair=>pair.id===profile.defaultPairing));
    assert.ok(recommended.every(pair=>result.fontAssets.some(font=>font.id===pair.heading)&&result.fontAssets.some(font=>font.id===pair.body)));
  }
});
test("copyright preserves original bracketed emails but still rejects markup and malformed brackets",()=>{
  const raw=read("01.tokens/01.foundation/font-catalogue.json") as any;
  const forum=raw.fonts.find((f:any)=>f.id==="forum");
  assert.match(forum.source.copyright, /<denis\.masharov@gmail\.com>/);
  assert.ok(validateFontCatalogue(raw,families()).some(f=>f.id==="forum"));
  for(const suffix of ["<script>","<SENSITIVE_CANARY>","<missing-at.example>","\u0000"]){
    const changed=structuredClone(raw);
    changed.fonts.find((f:any)=>f.id==="forum").source.copyright+=suffix;
    rejects(()=>validateFontCatalogue(changed,families()),"catalogue.source");
  }
});
test("catalogue v3 rejects implicit older migration, unsafe bundle descriptors and unsupported style declarations",()=>{
  const raw=read("01.tokens/01.foundation/font-catalogue.json") as {schema:string;fonts:Record<string,unknown>[]};
  rejects(()=>validateFontCatalogue({...raw,schema:"kanbien.font-catalogue/v1"},families()),"catalogue.shape");
  const index=raw.fonts.findIndex(font=>font.delivery==="bundled");
  for(const change of [
    (source:Record<string,unknown>)=>{source.package="@unapproved/SENSITIVE_CANARY";},
    (source:Record<string,unknown>)=>{source.version="^5.3.0";},
    (source:Record<string,unknown>)=>{source.subset="cyrillic";},
    (source:Record<string,unknown>)=>{source.metadataSha256="SENSITIVE_CANARY";},
    (source:Record<string,unknown>)=>{source.faces=[];},
    (source:Record<string,unknown>)=>{source.url="https://SENSITIVE_CANARY";},
    (source:Record<string,unknown>)=>{source.copyright="SENSITIVE_CANARY";},
    (source:Record<string,unknown>)=>{source.copyrightReference="https://SENSITIVE_CANARY";},
    (source:Record<string,unknown>)=>{(source.faces as Record<string,unknown>[])[0]!.file="../SENSITIVE_CANARY";},
    (source:Record<string,unknown>)=>{(source.faces as Record<string,unknown>[])[0]!.style="oblique";},
    (source:Record<string,unknown>)=>{(source.faces as Record<string,unknown>[])[1]!.style="normal";},
  ]) {
    const changed=structuredClone(raw);
    change(changed.fonts[index]!.source as Record<string,unknown>);
    rejects(()=>validateFontCatalogue(changed,families()));
  }
  const local=structuredClone(raw);local.fonts[0]!.source=raw.fonts[index]!.source;
  rejects(()=>validateFontCatalogue(local,families()),"catalogue.source");
});
test("asset reader rejects dependency identity, metadata, licence and byte failures with fixed errors",()=>{
  const temp=mkdtempSync(resolve(tmpdir(),"font-dependencies-"));
  try {
    dependencies(temp);
    const packageDir=resolve(temp,"node_modules/@fontsource-variable/lora");
    const ownerFile=resolve(temp,"package.json");
    const owner=JSON.parse(readFileSync(ownerFile,"utf8")) as {dependencies:Record<string,string>};
    owner.dependencies["@fontsource-variable/lora"]="^5.3.0";
    writeFileSync(ownerFile,JSON.stringify(owner));
    rejects(()=>buildFontAssets(catalogue(),families(),temp),"fonts.dependency");
    writeFileSync(ownerFile,readFileSync(resolve(root,"package.json")));
    const wrongNotice=catalogue();
    wrongNotice.find(font=>font.id==="lora")!.source!.copyright="Copyright SENSITIVE_CANARY";
    rejects(()=>buildFontAssets(wrongNotice,families(),temp),"fonts.license");
    for(const [file,contents,code] of [
      ["package.json",JSON.stringify({name:"SENSITIVE_CANARY",version:"5.3.0",license:"OFL-1.1"}),"fonts.dependency"],
      ["metadata.json","{SENSITIVE_CANARY","source.parse-failed"],
      ["metadata.json",JSON.stringify({id:"SENSITIVE_CANARY"}),"fonts.integrity"],
      ["LICENSE","SENSITIVE_CANARY","fonts.license"],
      ["wght.css","SENSITIVE_CANARY","fonts.integrity"],
    ] as const) {
      const path=resolve(packageDir,file);const before=readFileSync(path);
      writeFileSync(path,contents);rejects(()=>buildFontAssets(catalogue(),families(),temp),code);writeFileSync(path,before);
    }
    const path=resolve(packageDir,"files/lora-latin-wght-normal.woff2");
    const before=readFileSync(path);
    const corrupt=Buffer.from(before);corrupt[corrupt.length-1]=corrupt[corrupt.length-1]!^1;
    writeFileSync(path,corrupt);rejects(()=>buildFontAssets(catalogue(),families(),temp),"fonts.integrity");
    corrupt[0]=0;
    writeFileSync(path,corrupt);rejects(()=>buildFontAssets(catalogue(),families(),temp),"fonts.asset");
    rmSync(path);rejects(()=>buildFontAssets(catalogue(),families(),temp),"source.read-failed");
  } finally {rmSync(temp,{recursive:true});}
});
test("reviewed hashes cannot bypass face declaration or actual range validation",()=>{
  const temp=mkdtempSync(resolve(tmpdir(),"font-descriptors-"));
  try {
    dependencies(temp);
    const sourceFile=resolve(temp,"node_modules/@fontsource-variable/lora/wght.css");
    const before=readFileSync(sourceFile,"utf8");
    for(const css of [
      before.replaceAll("font-display: swap","font-display: block"),
      before.replaceAll("font-weight: 400 700","font-weight: 400 900"),
      before.replaceAll("url(./files/lora-latin-wght-normal.woff2)","url(https://SENSITIVE_CANARY)"),
    ]) {
      const fonts=catalogue();fonts.find(font=>font.id==="lora")!.source!.faces[0]!.cssSha256=hash(css);
      writeFileSync(sourceFile,css);
      rejects(()=>buildFontAssets(fonts,families(),temp),"fonts.asset");
    }
    writeFileSync(sourceFile,before);
    const fonts=catalogue();fonts.find(font=>font.id==="lora")!.weights.push(900);
    rejects(()=>buildFontAssets(fonts,families(),temp),"catalogue.capability");
  } finally {rmSync(temp,{recursive:true});}
});
test("unprofiled designs validate bundled capabilities without restricting local or generic requests",()=>{
  const temp=mkdtempSync(resolve(tmpdir(),"unprofiled-fonts-"));
  try {
    cpSync(resolve(root,"01.tokens"),resolve(temp,"01.tokens"),{recursive:true});
    const file=resolve(temp,"01.tokens/04.designs/design-one/typography.tokens.json");
    for(const [family,weight,valid] of [["lora",500,true],["lora",900,false],["generic-cursive",900,true]] as const) {
      writeFileSync(file,JSON.stringify({
        "typography.title.font-family":{$type:"fontFamily",$value:family},
        "typography.title.font-weight":{$type:"fontWeight",$value:weight}
      }));
      if(valid) assert.ok(generatedArtifacts(temp)["tokens.css"]!.includes("--ds-typography-title-font-weight: "+weight));
      else rejects(()=>generatedArtifacts(temp),"catalogue.capability");
    }
  } finally {rmSync(temp,{recursive:true});}
});
test("missing dependencies and assets cannot partially rewrite generated output",()=>{
  const temp=mkdtempSync(resolve(tmpdir(),"font-generation-"));
  try {
    const deps=resolve(temp,"packages/design-system");dependencies(deps);
    // Real reviewed evidence belongs to the isolated repository root.
    for(const font of fontPersonality.fonts) if(font.assessment) {
      for(const file of [font.assessment.evidence.report,...font.assessment.evidence.captures.map(capture=>capture.path)]) {
        mkdirSync(dirname(resolve(temp,file)),{recursive:true});
        cpSync(resolve(root,"../..",file),resolve(temp,file));
      }
    }
    cpSync(resolve(root,"01.tokens"),resolve(temp,"01.tokens"),{recursive:true});
    const outputs=Object.keys(generatedArtifacts(temp,deps));
    const before=outputs.map(file=>readFileSync(resolve(temp,"01.tokens/generated",file),"utf8"));
    rmSync(resolve(deps,"node_modules/@fontsource-variable/lora/files/lora-latin-wght-normal.woff2"));
    rejects(()=>buildTokens("write",temp,deps),"source.read-failed");
    assert.deepEqual(outputs.map(file=>readFileSync(resolve(temp,"01.tokens/generated",file),"utf8")),before);
    const missing=resolve(temp,"missing");
    mkdirSync(missing);writeFileSync(resolve(missing,"package.json"),readFileSync(resolve(root,"package.json")));
    rejects(()=>buildFontAssets(catalogue(),families(),missing),"fonts.dependency");
  } finally {rmSync(temp,{recursive:true});}
});

test("static sources reject missing, duplicate, unsafe and unsupported weight-style descriptors",()=>{
  const raw=read("01.tokens/01.foundation/font-catalogue.json") as {schema:string;fonts:Record<string,unknown>[]};
  for(const schema of ["kanbien.font-catalogue/v1","kanbien.font-catalogue/v2"]) rejects(()=>validateFontCatalogue({...raw,schema},families()),"catalogue.shape");
  const index=raw.fonts.findIndex(font=>font.id==="kalam");
  for(const change of [
    (font:Record<string,unknown>)=>{delete (font.source as Record<string,unknown>).format;},
    (font:Record<string,unknown>)=>{(font.source as Record<string,unknown>).format="SENSITIVE_CANARY";},
    (font:Record<string,unknown>)=>{(font.source as Record<string,unknown>).package="@fontsource-variable/kalam";},
    (font:Record<string,unknown>)=>{((font.source as Record<string,unknown>).faces as Record<string,unknown>[])[0]!.weight=500;},
    (font:Record<string,unknown>)=>{const faces=(font.source as Record<string,unknown>).faces as Record<string,unknown>[];faces[1]=faces[0]!;},
    (font:Record<string,unknown>)=>{((font.source as Record<string,unknown>).faces as Record<string,unknown>[])[0]!.file="../SENSITIVE_CANARY";},
  ]) {const changed=structuredClone(raw);change(changed.fonts[index]!);rejects(()=>validateFontCatalogue(changed,families()));}
});
test("static asset validation checks real faces even when reviewed hashes match tampered declarations",()=>{
  const temp=mkdtempSync(resolve(tmpdir(),"static-font-proof-"));
  try {
    dependencies(temp);
    const cssFile=resolve(temp,"node_modules/@fontsource/bungee/400.css");const before=readFileSync(cssFile,"utf8");
    for(const css of [before.replaceAll("font-weight: 400","font-weight: 700"),
      before.replaceAll("font-style: normal","font-style: italic"),before.replaceAll("font-display: swap","font-display: block")]) {
      const fonts=catalogue();fonts.find(font=>font.id==="bungee")!.source!.faces[0]!.cssSha256=hash(css);
      writeFileSync(cssFile,css);rejects(()=>buildFontAssets(fonts,families(),temp),"fonts.asset");
    }
    writeFileSync(cssFile,before);
    const fonts=catalogue();fonts.find(font=>font.id==="bungee")!.weights.push(700);
    rejects(()=>buildFontAssets(fonts,families(),temp),"catalogue.capability");
    const outputs=Object.keys(generatedArtifacts());cpSync(resolve(root,"01.tokens"),resolve(temp,"01.tokens"),{recursive:true});
    const saved=outputs.map(file=>readFileSync(resolve(temp,"01.tokens/generated",file),"utf8"));
    rmSync(resolve(temp,"node_modules/@fontsource/bungee/files/bungee-latin-400-normal.woff2"));
    rejects(()=>buildTokens("write",temp,temp),"source.read-failed");
    assert.deepEqual(outputs.map(file=>readFileSync(resolve(temp,"01.tokens/generated",file),"utf8")),saved);
  } finally {rmSync(temp,{recursive:true});}
});
