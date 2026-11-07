// agentic-artifact:
//   schema: agentic-artifact/v3
//   id: product.design.ownership.policy
//   version: 1
//   status: active
//   created_on: "2026-11-07"
//   updated_on: "2026-11-07"
//   layer: 03.product
//   domain: product-design-composition
//   disciplines: [frontend, architecture]
//   kind: script
//   purpose: Parse imports and check explicit design ownership and chrome boundaries.
//   portability: {class: source-only, targets: []}
//   effects: [read-only]
//   used_by:
//   - id: product.design.check.ownership
//     path: scripts/03.product/design/ownership/check.mjs
import ts from 'typescript';
import {resolve,dirname,relative,isAbsolute} from 'node:path';
export function sourceImports(text,file='source.tsx'){
 const result=[];const source=ts.createSourceFile(file,text,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
 function walk(node){
  if((ts.isImportDeclaration(node)||ts.isExportDeclaration(node))&&node.moduleSpecifier){result.push(ts.isStringLiteral(node.moduleSpecifier)?node.moduleSpecifier.text:null);}
  if(ts.isCallExpression(node)&&(node.expression.kind===ts.SyntaxKind.ImportKeyword||(ts.isIdentifier(node.expression)&&node.expression.text==='require'))){
   result.push(node.arguments.length===1&&ts.isStringLiteralLike(node.arguments[0])?node.arguments[0].text:null);
  }
  ts.forEachChild(node,walk);
 }walk(source);return result;
}
export function sourceViolations(owner,file,text){
 const errors=[];const packageRoot=owner==='shared'?'packages/design-system':owner==='catalogue'?'packages/design-catalogue':owner==='brochure'?'apps/design-system-brochure':owner==='product'?file.split('/').slice(0,2).join('/'):undefined;
 for(const specifier of sourceImports(text,file)){
  if(specifier===null){errors.push('computed import/require');continue;}
  if(owner==='manifest'&&specifier!=='@kanbien/platform-contracts/frontend'){errors.push('browser manifest imports implementation');continue;}
  if(specifier.startsWith('.')){
   if(packageRoot){const path=relative(resolve(packageRoot),resolve(dirname(file),specifier));if(path.startsWith('..')||isAbsolute(path))errors.push('private cross-package relative import');}
   if(owner==='shared'&&/compiler|02\.resolvers|schema\/|\.json$/.test(specifier))errors.push('build-only shared runtime dependency');
   continue;
  }
  if(owner==='product'&&!file.startsWith('products/design-system-catalogue/')&&specifier.startsWith('@kanbien/design-catalogue'))errors.push('catalogue payload in production bootstrap');
  const allowed=owner==='shared'?/^(react(?:\/jsx-runtime)?)$/:owner==='brochure'?/^(react|@kanbien\/design-system|@kanbien\/platform-contracts\/frontend)$/:
   owner==='catalogue'?/^(react(?:\/jsx-runtime)?|node:.*|@kanbien\/design-system(?:\/compiler)?)$/:
   /^(?:@kanbien\/[a-z0-9-]+(?:\/(?:browser|frontend|styles\.css|inspection\.css))?|react(?:-dom\/client)?)$/;
  if(!allowed.test(specifier))errors.push('forbidden public dependency: '+specifier);
 }
 return errors;
}
export function chromeViolations(text){return /--ds-|\.ds-|data-ds-|@import/.test(text)?['inspection chrome overrides/imports specimen design']:[];}
