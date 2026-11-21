// agentic-artifact:
//   schema: agentic-artifact/v3
//   id: product.design.ownership.policy
//   version: 4
//   status: active
//   created_on: "2026-11-07"
//   updated_on: "2026-11-21"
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
import {createHash} from 'node:crypto';
/** Historical source manifests are data, never imported or executed as code. */
export function sourceSnapshotViolations(text){
 let snapshot;try{snapshot=JSON.parse(text);}catch{return ['source snapshot is not valid JSON'];}
 if(!snapshot||typeof snapshot!=='object'||!Array.isArray(snapshot.files)||snapshot.files.length===0)return ['source snapshot requires a nonempty files list'];
 const errors=[],seen=new Set();
 const confined=path=>typeof path==='string'&&path.length>0&&!isAbsolute(path)&&!/[\\\x00]/.test(path)&&!path.split('/').some(part=>!part||part==='.'||part==='..');
 for(const [index,file]of snapshot.files.entries()){
  if(!file||typeof file!=='object'||!confined(file.path)||typeof file.content!=='string'||typeof file.sha256!=='string'||!/^([a-f0-9]{64})$/.test(file.sha256)){errors.push('invalid source snapshot record '+index);continue;}
  if(seen.has(file.path))errors.push('duplicate source snapshot path at record '+index);seen.add(file.path);
  if(Object.hasOwn(file,'target')&&file.target!==null&&!confined(file.target))errors.push('invalid source snapshot target at record '+index);
  if(createHash('sha256').update(file.content,'utf8').digest('hex')!==file.sha256)errors.push('source snapshot content hash mismatch at record '+index);
 }
 return errors;
}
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
/** Bounded migration exceptions: the existing action editor, not new templates. */
export function paletteEditorViolations(file,text){
 if(!file.startsWith('apps/design-system-preview/src/')||!file.endsWith('.tsx'))return [];
 const legacy=new Set(['inspection/PaletteRolePicker.tsx','inspection/ActionColourPanel.tsx'].map(p=>'apps/design-system-preview/src/'+p));
 if(legacy.has(file))return [];
 const errors=[];
 if(sourceImports(text,file).some(path=>path&&/(?:^|\/)PaletteRolePicker(?:\.[jt]sx?)?$/.test(path)))errors.push('legacy colour picker: use PaletteTonePicker or its role/surface adapters');
 const source=ts.createSourceFile(file,text,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
 function walk(node){
  if(ts.isJsxElement(node)&&node.openingElement.tagName.getText(source)==='select'&&/\b(?:colourRoles|surfaceToneRoles)\b|\broles\s*\[/.test(node.getText(source)))errors.push('inline palette select: reuse the grouped preview picker');
  if(ts.isCallExpression(node)&&ts.isPropertyAccessExpression(node.expression)&&node.expression.name.text==='map'&&node.expression.expression.getText(source)==='colourRoles'&&/<(?:Button|button|select)\b/.test(node.getText(source)))errors.push('inline palette role list: reuse the grouped preview picker');
  ts.forEachChild(node,walk);
 }walk(source);return errors;
}
/** Bounded AST guard: local aliases of DOM-discovered ancestors cannot own paint. */
export function ancestorPresentationViolations(file,text){
 if(!/parentElement|parentNode|closest\s*\(/.test(text))return [];
 const name=resolve(file),source=ts.createSourceFile(name,text,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
 const options={noLib:true,noResolve:true},host=ts.createCompilerHost(options);
 host.getSourceFile=path=>path===name?source:undefined;
 const checker=ts.createProgram([name],options,host).getTypeChecker(),bindings=new Map(),errors=[];
 const add=(node,value)=>{const symbol=checker.getSymbolAtLocation(node);if(symbol)bindings.set(symbol,[...(bindings.get(symbol)??[]),value]);};
 function discover(node){
  if(ts.isVariableDeclaration(node)&&ts.isIdentifier(node.name)&&node.initializer)add(node.name,node.initializer);
  if(ts.isBinaryExpression(node)&&node.operatorToken.kind===ts.SyntaxKind.EqualsToken&&ts.isIdentifier(node.left))add(node.left,node.right);
  ts.forEachChild(node,discover);
 }discover(source);
 const key=node=>ts.isPropertyAccessExpression(node)?node.name.text:ts.isElementAccessExpression(node)&&node.argumentExpression&&ts.isStringLiteralLike(node.argumentExpression)?node.argumentExpression.text:undefined;
 const unwrap=node=>ts.isParenthesizedExpression(node)||ts.isAsExpression(node)||ts.isNonNullExpression(node)||ts.isTypeAssertionExpression(node)?unwrap(node.expression):node;
 function derived(raw,presentation=false,seen=new Set()){
  const node=unwrap(raw);if(seen.has(node))return false;const next=new Set(seen).add(node);
  if(ts.isIdentifier(node))return (bindings.get(checker.getSymbolAtLocation(node))??[]).some(value=>derived(value,presentation,next));
  if(ts.isConditionalExpression(node))return derived(node.whenTrue,presentation,next)||derived(node.whenFalse,presentation,next);
  if(ts.isBinaryExpression(node))return derived(node.left,presentation,next)||derived(node.right,presentation,next);
  const property=key(node);
  if(property!==undefined){
   if(presentation&&['style','classList','className'].includes(property))return derived(node.expression,false,next);
   if(!presentation&&['parentElement','parentNode'].includes(property))return true;
   return derived(node.expression,presentation,next);
  }
  return !presentation&&ts.isCallExpression(node)&&key(node.expression)==='closest';
 }
 function inspect(node){
  let forbidden=ts.isBinaryExpression(node)&&node.operatorToken.kind>=ts.SyntaxKind.FirstAssignment&&node.operatorToken.kind<=ts.SyntaxKind.LastAssignment&&derived(node.left,true);
  if(ts.isCallExpression(node)){
   const method=key(node.expression),target=ts.isPropertyAccessExpression(node.expression)||ts.isElementAccessExpression(node.expression)?node.expression.expression:undefined;
   if(target&&['setProperty','removeProperty','add','remove','toggle','replace'].includes(method)&&derived(target,true))forbidden=true;
   if(target&&['setAttribute','removeAttribute'].includes(method)&&node.arguments[0]&&ts.isStringLiteralLike(node.arguments[0])&&['style','class'].includes(node.arguments[0].text)&&derived(target))forbidden=true;
   if(node.expression.getText(source)==='Object.assign'&&node.arguments[0]&&derived(node.arguments[0],true))forbidden=true;
  }
  if(forbidden){const pos=source.getLineAndCharacterOfPosition(node.getStart(source));errors.push(`ancestor presentation mutation at ${pos.line+1}:${pos.character+1}: use an explicit owner ref/context/callback`);}
  ts.forEachChild(node,inspect);
 }inspect(source);return errors;
}
/** Export tooling accepts explicit saved inputs, never discovers an app specimen. */
export function bundleCaptureViolations(file,text){
 const errors=[],source=ts.createSourceFile(file,text,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
 function visit(node){
  if(ts.isCallExpression(node)&&ts.isPropertyAccessExpression(node.expression)&&/^(querySelector|querySelectorAll|getElementById|getElementsByClassName|getElementsByTagName)$/.test(node.expression.name.text))errors.push('bundle capture discovers DOM: register an explicit saved-settings source');
  if(ts.isNewExpression(node)&&ts.isIdentifier(node.expression)&&node.expression.text==='MutationObserver')errors.push('bundle capture observes DOM changes instead of explicit saved settings');
  if(ts.isStringLiteralLike(node)&&['design-system-catalogue','design-one','design-two'].includes(node.text))errors.push('bundle tooling contains a product/design fallback');
  ts.forEachChild(node,visit);
 }visit(source);return errors;
}
export function sourceViolations(owner,file,text){
 const errors=[];const packageRoot=owner==='shared'||owner==='colour'||owner==='bundles'?'packages/design-system':owner==='colour-catalogue'?'packages/colour-catalogue':owner==='preview-authoring'?'apps/design-system-preview':owner==='catalogue'?'packages/design-catalogue':owner==='brochure'?'apps/design-system-brochure':owner==='product'?file.split('/').slice(0,2).join('/'):undefined;
 for(const specifier of sourceImports(text,file)){
  if(specifier===null){errors.push('computed import/require');continue;}
  if(owner==='manifest'&&specifier!=='@kanbien/platform-contracts/frontend'){errors.push('browser manifest imports implementation');continue;}
  if(specifier.startsWith('.')){
   if(packageRoot){const path=relative(resolve(packageRoot),resolve(dirname(file),specifier));if(path.startsWith('..')||isAbsolute(path))errors.push('private cross-package relative import');}
   if(owner==='shared'&&/compiler|02\.resolvers|schema\/|\.json$/.test(specifier))errors.push('build-only shared runtime dependency');
   if(owner==='colour'&&/compiler|registry|04\.providers|05\.primitives|\.json$/.test(specifier))errors.push('non-pure colour dependency');
   if(owner==='brochure'&&relative(resolve('apps/design-system-brochure/src'),resolve(dirname(file),specifier)).startsWith('colour/'))errors.push('authoring dependency in brochure runtime');
   continue;
  }
  if(owner==='product'&&!file.startsWith('products/design-system-catalogue/')&&specifier.startsWith('@kanbien/design-catalogue'))errors.push('catalogue payload in production bootstrap');
  const allowed=owner==='colour'?/$a/:owner==='shared'?/^(react(?:\/jsx-runtime)?)$/:owner==='bundles'?/^(react(?:\/jsx-runtime)?|fflate)$/:owner==='brochure'?/^(react|@kanbien\/design-system(?:\/colour(?:\/react)?|\/bundles(?:\/react|\/styles\.css)?)?|@kanbien\/platform-contracts\/frontend)$/:
   owner==='colour-catalogue'?/^(node:.*|@kanbien\/design-system\/(?:compiler|colour))$/:
   owner==='preview-authoring'?/^(react(?:\/jsx-runtime)?|@kanbien\/design-catalogue|@kanbien\/colour-catalogue(?:\/.*)?|@kanbien\/design-system(?:\/colour)?|@kanbien\/platform-contracts\/frontend)$/:
   owner==='catalogue'?/^(react(?:\/jsx-runtime)?|node:.*|@kanbien\/colour-catalogue(?:\/palettes)?|@kanbien\/design-system(?:\/(?:compiler|colour))?)$/:
   /^(?:@kanbien\/[a-z0-9-]+(?:\/(?:browser|frontend|styles\.css|inspection\.css))?|react(?:-dom\/client)?)$/;
  if(!allowed.test(specifier))errors.push('forbidden public dependency: '+specifier);
 }
 if(owner==='shared')errors.push(...ancestorPresentationViolations(file,text));
 if(owner==='bundles')errors.push(...bundleCaptureViolations(file,text));
 return errors;
}
export function chromeViolations(text){return /--ds-|\.ds-|data-ds-|@import/.test(text)?['inspection chrome overrides/imports specimen design']:[];}

/** Bounded CSS guard, not a cascade proof. Layout and explicit inspection remain app-owned. */
export function specimenStyleViolations(file,text){
 const errors=[];
 // Retained legacy geometry fixtures, not active themed component demonstrations.
 if(['pages/shell-lab.css','pages/region-sizing.css'].some(p=>file==='apps/design-system-preview/src/'+p))return errors;
 for(const [,raw,body]of text.replace(/\/\*[\s\S]*?\*\//g,'').matchAll(/([^{}]+)\{([^{}]*)\}/g)){
  const selector=raw.trim().replace(/:not\([^)]*\)/g,'');
  if(!/\.ds-[\w-]+/.test(selector))continue;
  if(file==='apps/design-system-preview/src/inspection/inspection.css'&&selector==='.typography-cell.enlarged .ds-list-scope')continue;
  if(/(?:^|;)\s*(?:font(?:-[\w-]+)?|color|background(?:-[\w-]+)?|border(?:-[\w-]+)?|box-shadow|text-decoration(?:-[\w-]+)?)\s*:/.test(body))errors.push('catalogue overrides shared component appearance: '+raw.trim());
 }
 return errors;
}
