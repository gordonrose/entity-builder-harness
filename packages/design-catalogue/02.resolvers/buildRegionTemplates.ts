import {readFileSync,writeFileSync,mkdirSync} from "node:fs";
import {fileURLToPath,pathToFileURL} from "node:url";
import {resolve} from "node:path";
import {DesignConfigurationError} from "@kanbien/design-system/compiler";
import {validateRegionTemplates} from "../01.tokens/schema/region-templates.schema.js";
const root=fileURLToPath(new URL("../01.tokens/",import.meta.url));
export function regionTemplateSource(){
 try{return validateRegionTemplates(JSON.parse(readFileSync(resolve(root,"07.layout/region-templates.json"),"utf8")),JSON.parse(readFileSync(resolve(root,"02.semantic/region-sizing.tokens.json"),"utf8")));}
 catch{throw new DesignConfigurationError("region.invalid","region-templates");}
}
export function buildRegionTemplates(mode:"check"|"write"="check"){
 if(mode!=="check"&&mode!=="write")throw new DesignConfigurationError("command.arguments","region-templates");
 const templates=regionTemplateSource(),text='// Generated region templates. Edit07.layout and02.semantic sources.\nimport type {RegionTemplate} from "../../region-sizing.types.js";\nexport const regionTemplates:readonly RegionTemplate[] = '+JSON.stringify(templates,null,2)+';\n',file=resolve(root,"generated/region-templates.ts");
 let old="";try{old=readFileSync(file,"utf8");}catch{}
 if(old!==text){if(mode==="check")throw new DesignConfigurationError("output.stale","region-templates");mkdirSync(resolve(root,"generated"),{recursive:true});writeFileSync(file,text);}
 return {templates:templates.length,changed:old!==text};
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
 const flag=process.argv[2];try{if(process.argv.length>3||![undefined,"--check","--write"].includes(flag))throw Error();console.log(JSON.stringify(buildRegionTemplates(flag==="--write"?"write":"check")));}catch{console.error("Region template validation or freshness check failed.");process.exitCode=1;}
}
