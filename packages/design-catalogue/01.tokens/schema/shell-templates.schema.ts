import {validateShellLayout} from "@kanbien/design-system";
import {objectRecord,exactKeys,DesignConfigurationError} from "@kanbien/design-system/compiler";
import type {ShellTemplate} from "../../shell-layout.types.js";
const parameters=["bars","sides","mainMinimum","sideMinimum","panelOrder"] as const;
const fail=():never=>{throw new DesignConfigurationError("shell.invalid","shell-templates");};
export function validateShellTemplates(raw:unknown):readonly ShellTemplate[]{
 try{
  const root=objectRecord(raw,"shell-templates");exactKeys(root,["schema","templates"],"shell-templates");
  if(root.schema!=="kanbien.shell-templates/v1"||!Array.isArray(root.templates)||root.templates.length<1||root.templates.length>16)return fail();
  const templates=root.templates.map<ShellTemplate>(value=>{
   const p=objectRecord(value,"shell-template");exactKeys(p,["id","version","label","description","parameters","policy"],"shell-template");
   if(typeof p.id!=="string"||p.id.length>64||!/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(p.id)||["constructor","prototype"].includes(p.id)||(p.version!==1&&p.version!==2&&p.version!==3&&p.version!==4)||typeof p.label!=="string"||!p.label.trim()||p.label.length>80||typeof p.description!=="string"||!p.description.trim()||p.description.length>1200||/[<>\x00-\x1f]/.test(p.label+p.description)||!Array.isArray(p.parameters)||new Set(p.parameters).size!==p.parameters.length||p.parameters.some(k=>!parameters.includes(k)||k==="panelOrder"&&p.version!==4))return fail();
   const policy=validateShellLayout(p.policy);if(policy.schema!==`kanbien.shell-layout/v${p.version}`)return fail();
   return {id:p.id,version:p.version,label:p.label,description:p.description,parameters:p.parameters as ShellTemplate["parameters"],policy};
  });
  if(new Set(templates.map(t=>t.id+"@"+t.version)).size!==templates.length)return fail();return templates;
 }catch{return fail();}
}
export function selectShellTemplate(templates:readonly ShellTemplate[],raw:unknown){
 try{
  const p=objectRecord(raw,"shell-selection");exactKeys(p,["template","version","overrides"],"shell-selection");
  const template=templates.find(t=>t.id===p.template&&t.version===p.version);if(!template)return fail();
  const overrides=objectRecord(p.overrides,"shell-overrides");exactKeys(overrides,template.parameters,"shell-overrides");
  return {template:template.id,version:template.version,policy:validateShellLayout({...template.policy,...overrides})};
 }catch{return fail();}
}
