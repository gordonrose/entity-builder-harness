import {readFileSync,writeFileSync,mkdirSync} from "node:fs";
import {fileURLToPath,pathToFileURL} from "node:url";
import {resolve} from "node:path";
import {DesignConfigurationError} from "@kanbien/design-system/compiler";
import {validateShellTemplates} from "../01.tokens/schema/shell-templates.schema.js";
const root=fileURLToPath(new URL("../01.tokens/",import.meta.url));
export function shellTemplateSource(){
 try{return validateShellTemplates(JSON.parse(readFileSync(resolve(root,"07.layout/shell-templates.json"),"utf8")));}
 catch{throw new DesignConfigurationError("shell.invalid","shell-templates");}
}
export function buildShellTemplates(mode:"check"|"write"="check"){
 if(mode!=="check"&&mode!=="write")throw new DesignConfigurationError("command.arguments","shell-templates");
 const templates=shellTemplateSource(),text='// Generated shell templates. Edit07.layout/shell-templates.json.\nimport type {ShellTemplate} from "../../shell-layout.types.js";\nexport const shellTemplates:readonly ShellTemplate[] = '+JSON.stringify(templates,null,2)+';\n',file=resolve(root,"generated/shell-templates.ts");
 let old="";try{old=readFileSync(file,"utf8");}catch{}
 if(old!==text){if(mode==="check")throw new DesignConfigurationError("output.stale","shell-templates");mkdirSync(resolve(root,"generated"),{recursive:true});writeFileSync(file,text);}
 return {templates:templates.length,changed:old!==text};
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
 const flag=process.argv[2];try{if(process.argv.length>3||![undefined,"--check","--write"].includes(flag))throw Error();console.log(JSON.stringify(buildShellTemplates(flag==="--write"?"write":"check")));}catch{console.error("Shell template validation or freshness check failed.");process.exitCode=1;}
}
