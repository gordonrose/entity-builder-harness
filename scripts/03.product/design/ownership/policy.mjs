// agentic-artifact:
//   schema: agentic-artifact/v3
//   id: product.design.ownership.policy
//   version: 6
//   status: active
//   created_on: "2026-11-07"
//   updated_on: "2026-11-29"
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
import {readFileSync,existsSync,statSync} from 'node:fs';
import {parse as parseCSS} from 'postcss';
const contractTargets=new Map(Object.entries(JSON.parse(readFileSync(new URL('../../../../packages/design-system/contracts/package.json',import.meta.url),'utf8')).exports).map(([key,target])=>['@kanbien/design-system-contracts'+(key==='.'?'':key.slice(1)),new URL('../../../../packages/design-system/contracts/'+target,import.meta.url).href]));
const contractExports=new Set(contractTargets.keys());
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
 if(!file.startsWith('apps/design-system-authoring/frontend/src/')||!file.endsWith('.tsx'))return [];
 const legacy=new Set(['inspection/PaletteRolePicker.tsx','inspection/ActionColourPanel.tsx'].map(p=>'apps/design-system-authoring/frontend/src/'+p));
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
 const errors=[];const packageRoot=owner==='shared'||owner==='colour'||owner==='bundles'?'packages/design-system':owner==='colour-catalogue'?'packages/colour-catalogue':owner==='preview-authoring'?'apps/design-system-authoring/frontend':owner==='catalogue'?'packages/design-catalogue':owner==='brochure'?'apps/design-system-brochure':owner==='product'?file.split('/').slice(0,2).join('/'):undefined;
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
  if(owner==='product'&&!file.startsWith('products/design-system-catalogue/')&&specifier.startsWith('@kanbien/design-catalogue')&&specifier!=='@kanbien/design-catalogue/fonts.css')errors.push('catalogue payload in production bootstrap');
  if(owner==='frontend-tooling'){
   if(!/^(?:node:.*|vite|@kanbien\/platform-contracts\/frontend-performance|@kanbien\/platform-observability(?:\/frontend-performance-node)?)$/.test(specifier))errors.push('forbidden frontend tooling dependency: '+specifier);
   continue;
  }
  if(contractExports.has(specifier)&&['shared','colour','bundles','preview-authoring'].includes(owner)){if(owner!=='colour'||/\/(?:foundations|design\/(?:colour|02\.resolvers\/colour|01\.tokens(?:\/schema)?)\/[^/]+)$/.test(specifier))continue;}
  const allowed=owner==='colour'?/^@kanbien\/design-system-contracts\/foundations$/:owner==='shared'?/^(react(?:\/jsx-runtime)?|@kanbien\/design-system-contracts(?:\/(?:foundations|panel))?)$/:owner==='bundles'?/^(react(?:\/jsx-runtime)?|fflate)$/:owner==='brochure'?/^(react|@kanbien\/design-system(?:\/colour(?:\/react)?|\/bundles(?:\/react|\/styles\.css)?)?|@kanbien\/platform-contracts\/frontend)$/:
   owner==='colour-catalogue'?/^(node:.*|@kanbien\/design-system\/(?:compiler|colour))$/:
   owner==='preview-authoring'?/^(react(?:\/jsx-runtime)?|@kanbien\/design-catalogue(?:\/(?:selection|authoring|rendering|typography\.css))?|@kanbien\/colour-catalogue(?:\/.*)?|@kanbien\/design-system(?:\/colour)?|@kanbien\/platform-contracts\/frontend(?:-performance)?|@kanbien\/platform-frontend-browser\/observability)$/:
   owner==='catalogue'?/^(react(?:\/jsx-runtime)?|node:.*|@kanbien\/colour-catalogue(?:\/palettes)?|@kanbien\/design-system(?:\/(?:compiler|colour))?)$/:
   /^(?:@kanbien\/design-catalogue\/(?:fonts|runtime)\.css|@kanbien\/design-system-authoring-frontend\/(?:performance(?:\/operations)?|specimens)|@kanbien\/platform-frontend-browser\/observability|@kanbien\/platform-contracts\/frontend-performance|@kanbien\/[a-z0-9-]+(?:\/(?:browser|frontend|styles\.css|inspection\.css))?|@kanbien\/product-[a-z0-9-]+-design\/(?:registry|colours|tokens\.css|fonts\.css)|react(?:-dom\/client)?)$/;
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
 if(['pages/shell-lab.css','pages/region-sizing.css'].some(p=>file==='apps/design-system-authoring/frontend/src/'+p))return errors;
 for(const [,raw,body]of text.replace(/\/\*[\s\S]*?\*\//g,'').matchAll(/([^{}]+)\{([^{}]*)\}/g)){
  const selector=raw.trim().replace(/:not\([^)]*\)/g,'');
  if(!/\.ds-[\w-]+/.test(selector))continue;
  if(file==='apps/design-system-authoring/frontend/src/inspection/inspection.css'&&selector==='.typography-cell.enlarged .ds-list-scope')continue;
  if(/(?:^|;)\s*(?:font(?:-[\w-]+)?|color|background(?:-[\w-]+)?|border(?:-[\w-]+)?|box-shadow|text-decoration(?:-[\w-]+)?)\s*:/.test(body))errors.push('catalogue overrides shared component appearance: '+raw.trim());
 }
 return errors;
}

/** CSS values must be references or calculations of references, never local defaults. */
function settingsCSSValue(raw){
 let value=raw.replace(/\/\*[\s\S]*?\*\//g,'').trim(),references=0;
 for(let start=value.indexOf('var(');start!==-1;start=value.indexOf('var(')){
  let depth=1,end=start+4;
  for(;end<value.length&&depth;end++){if(value[end]==='(')depth++;else if(value[end]===')')depth--;}
  if(depth)return false;
  const body=value.slice(start+4,end-1),comma=body.indexOf(','),name=(comma<0?body:body.slice(0,comma)).trim();
  if(!/^--[a-zA-Z_][\w-]*$/.test(name)||comma>=0&&!settingsCSSValue(body.slice(comma+1)))return false;
  references++;value=value.slice(0,start)+' '+value.slice(end);
 }
 // Function names/operators do not supply choices; their operands still must be settings.
 return references>0&&!value.replace(/\b(?:calc|min|max|clamp|round|mod|rem|abs|sign|sqrt|pow|hypot|log|exp|sin|cos|tan|asin|acos|atan|atan2)\s*\(/g,'(').replace(/[\s()+*/,-]/g,'');
}
const dimensionLiteral=/(?:\d*\.)?\d+(?:rem|em|px|ch|ex|cap|ic|lh|rlh|vw|vh|vi|vb|vmin|vmax|dvw|dvh|dvi|dvb|svw|svh|lvw|lvh|cqw|cqh|cqi|cqb|cqmin|cqmax|cm|mm|in|pt|pc|ms|s|deg|rad|turn|dpi|dppx|%)\b|\d+%/i;
/** Generated values need executable contract provenance, not a path/comment exemption. */
export async function ownedPresentationCSSViolations(file,text,{loadContract=url=>import(url)}={}){
 if(!text.startsWith('/* Generated from '))return presentationCSSViolations(file,text);
 const claim=/^\/\* Generated from (@kanbien\/design-system-contracts(?:\/[\w./-]+)?)#([A-Za-z_]\w*); do not edit\. \*\/(?:\r?\n|$)/.exec(text);
 const fail=reason=>[`design.value.generated-${reason} at 1:1: generated CSS must exactly match its public contract producer`];
 if(!claim||!contractTargets.has(claim[1]))return fail('owner');
 let expected;
 try{
  const producer=(await loadContract(contractTargets.get(claim[1])))[claim[2]];
  if(typeof producer!=='function')return fail('producer');
  expected=producer();
 }catch{return fail('producer');}
 if(typeof expected!=='string'||text!==expected)return fail('output');
 try{parseCSS(text,{from:file});}catch{return fail('syntax');}
 return [];
}
/** The existing guard scans renderer CSS, not the token/settings definitions it consumes. */
export function presentationCSSViolations(file,text){
 const errors=[],report=(node,code,message)=>errors.push(`${code} at ${node.source?.start?.line??1}:${node.source?.start?.column??1}: ${message}`);
 let source;try{source=parseCSS(text,{from:file});}catch(error){return [`design.value.css-syntax at ${error.line??1}:${error.column??1}: cannot establish value ownership until CSS parses`];}
 source.walkDecls(node=>{if(!settingsCSSValue(node.value)||node.important)report(node,'design.value.css','component declaration must consume governed settings; move values/defaults to their contract or token owner');});
 source.walkAtRules(node=>{
  if(['media','container'].includes(node.name.toLowerCase())&&(dimensionLiteral.test(node.params)||/\b(?:min-|max-)?(?:width|height|inline-size|block-size|aspect-ratio|resolution)\s*:\s*\d/i.test(node.params)))report(node,'design.value.condition','responsive threshold must come from its shared settings owner, not a component-local condition');
 });return errors;
}

const presentationProperty=/^(?:--[\w-]+|.*(?:width|height|inline[-]?size|block[-]?size|padding|margin|gap|inset|radius|shadow|opacity|colour|color|typography|border|backdrop|breakpoint|scrollbar|scrolling|placement|alignment)|(?:main|side)Minimum|(?:padding|margin|inset|border|outline|background|overflow|overscroll|flex|grid|align|justify|animation|transition|transform|stroke)[\w-]*|font(?:Family|Size|Weight|Style|Kerning|Variant[\w-]*|Stretch|FeatureSettings|VariationSettings|-[\w-]+)?|place(?:Content|Items|Self|-(?:content|items|self))|(?:textAlign|textDecoration|textTransform|textIndent|textShadow|textOverflow|textWrap|letterSpacing|lineHeight|wordSpacing|boxSizing|display|position|top|right|bottom|left|zIndex|order|filter|cursor|objectFit|tone|toneSteps|variant|size|side|mode|visible|sticky|collapsible))$/i;
/** Bounded syntax/data-flow rejection, not proof of arbitrary helper semantics. */
export function presentationSourceViolations(file,text,{readSource=path=>existsSync(path)&&statSync(path).isFile()?readFileSync(path,'utf8'):undefined}={}){
 const contexts=new Map(),errors=new Set();
 const owner=path=>/[/\\]packages[/\\]design-system[/\\](?:contracts[/\\]src|01\.tokens)[/\\]/.test(resolve(path));
 const context=(path,body)=>{
  path=resolve(path);if(contexts.has(path))return contexts.get(path);
  const source=ts.createSourceFile(path,body,ts.ScriptTarget.Latest,true,/\.[jt]sx$/.test(path)?ts.ScriptKind.TSX:ts.ScriptKind.TS),options={noLib:true,noResolve:true},host=ts.createCompilerHost(options);
  host.getSourceFile=name=>name===path?source:undefined;
  const checker=ts.createProgram([path],options,host).getTypeChecker(),assignments=new Map();
  function assigned(node){if(ts.isBinaryExpression(node)&&node.operatorToken.kind===ts.SyntaxKind.EqualsToken&&ts.isIdentifier(node.left)){const symbol=checker.getSymbolAtLocation(node.left);assignments.set(symbol,[...(assignments.get(symbol)??[]),node.right]);}ts.forEachChild(node,assigned);}assigned(source);
  const result={path,source,checker,assignments};contexts.set(path,result);return result;
 };
 const root=context(file,text),unwrap=node=>ts.isParenthesizedExpression(node)||ts.isAsExpression(node)||ts.isNonNullExpression(node)||ts.isTypeAssertionExpression(node)||ts.isSatisfiesExpression(node)?unwrap(node.expression):node;
 const property=node=>ts.isIdentifier(node)||ts.isStringLiteralLike(node)?node.text:undefined;
 function moduleSource(from,specifier){
  if(contractExports.has(specifier))return {owned:true};
  if(!specifier.startsWith('.'))return undefined;
  const base=resolve(dirname(from.path),specifier),stem=base.replace(/\.[cm]?jsx?$/,'');
  for(const path of [...new Set([stem+'.ts',stem+'.tsx',base,base+'.ts',base+'.tsx',base+'/index.ts',base+'/index.tsx'])]){
   const body=readSource(path);if(body!==undefined)return owner(path)?{owned:true}:{ctx:context(path,body)};
  }
 }
 function exported(ctx,name,seen=new Set()){
  const key=ctx.path+':'+name;if(seen.has(key))return undefined;seen=new Set(seen).add(key);
  for(const node of ctx.source.statements){
   if(ts.isVariableStatement(node)&&node.modifiers?.some(mod=>mod.kind===ts.SyntaxKind.ExportKeyword))for(const declaration of node.declarationList.declarations)if(ts.isIdentifier(declaration.name)&&declaration.name.text===name&&declaration.initializer)return {ctx,node:declaration.initializer};
   if(ts.isExportAssignment(node)&&name==='default')return {ctx,node:node.expression};
   if(ts.isExportDeclaration(node)&&node.moduleSpecifier&&ts.isStringLiteralLike(node.moduleSpecifier)){
    const member=node.exportClause&&ts.isNamedExports(node.exportClause)?node.exportClause.elements.find(item=>item.name.text===name):undefined;
    if(node.exportClause&&!member)continue;
    const target=moduleSource(ctx,node.moduleSpecifier.text);if(target?.owned)return target;
    if(target?.ctx){const value=exported(target.ctx,member?(member.propertyName??member.name).text:name,seen);if(value)return value;}
   }
   if(ts.isExportDeclaration(node)&&!node.moduleSpecifier&&node.exportClause&&ts.isNamedExports(node.exportClause)){
    const member=node.exportClause.elements.find(item=>item.name.text===name);if(member)return {ctx,node:member.propertyName??member.name};
   }
  }
 }
 function inline(raw,ctx=root,seen=new Set()){
  const node=unwrap(raw);if(seen.has(node))return false;seen=new Set(seen).add(node);
  if(ts.isStringLiteralLike(node))return !settingsCSSValue(node.text);
  if(ts.isNumericLiteral(node)||[ts.SyntaxKind.TrueKeyword,ts.SyntaxKind.FalseKeyword,ts.SyntaxKind.NullKeyword].includes(node.kind))return true;
  if(ts.isConditionalExpression(node))return inline(node.whenTrue,ctx,seen)||inline(node.whenFalse,ctx,seen);
  if(ts.isIdentifier(node)){
   const symbol=ts.isShorthandPropertyAssignment(node.parent)&&node.parent.name===node?ctx.checker.getShorthandAssignmentValueSymbol(node.parent):ctx.checker.getSymbolAtLocation(node),declarations=symbol?.declarations??[];
   if((ctx.assignments.get(symbol)??[]).some(value=>inline(value,ctx,seen)))return true;
   for(const declaration of declarations){
    if((ts.isVariableDeclaration(declaration)||ts.isBindingElement(declaration)||ts.isParameter(declaration))&&declaration.initializer&&inline(declaration.initializer,ctx,seen))return true;
    if(ts.isImportSpecifier(declaration)||ts.isImportClause(declaration)){
     const parent=ts.isImportSpecifier(declaration)?declaration.parent.parent.parent:declaration.parent;
     if(!ts.isImportDeclaration(parent)||!ts.isStringLiteralLike(parent.moduleSpecifier))return true;
     const target=moduleSource(ctx,parent.moduleSpecifier.text);if(target?.owned)continue;
     const name=ts.isImportSpecifier(declaration)?(declaration.propertyName??declaration.name).text:'default',value=target?.ctx&&exported(target.ctx,name);
     if(!value||!value.owned&&inline(value.node,value.ctx,seen))return true;
    }
   }return false;
  }
  if(ts.isPropertyAccessExpression(node)||ts.isElementAccessExpression(node)){
   const name=ts.isPropertyAccessExpression(node)?node.name.text:node.argumentExpression&&property(node.argumentExpression),base=unwrap(node.expression);
   if(ts.isIdentifier(base)){
    const declarations=ctx.checker.getSymbolAtLocation(base)?.declarations??[];
    for(const declaration of declarations){
     if((ts.isImportSpecifier(declaration)||ts.isImportClause(declaration))&&inline(base,ctx,seen))return true;
     if(ts.isNamespaceImport(declaration)){
      const target=moduleSource(ctx,declaration.parent.parent.moduleSpecifier.text);if(target?.owned)continue;
      const value=name&&target?.ctx&&exported(target.ctx,name);if(!value||!value.owned&&inline(value.node,value.ctx,seen))return true;
     }
     if(ts.isVariableDeclaration(declaration)&&declaration.initializer){
      const init=unwrap(declaration.initializer);
      if(ts.isObjectLiteralExpression(init)&&name){const entry=init.properties.find(item=>ts.isPropertyAssignment(item)&&property(item.name)===name);if(entry&&inline(entry.initializer,ctx,seen))return true;}
      // A helper's arguments are not its returned object's members (DOM refs,
      // for example, start as null). Computed return provenance needs review;
      // literal objects and their aliases still have inspectable members.
      else if(ts.isConditionalExpression(init)){
       // A null alternative has no member; it cannot become a property's paint.
       if([init.whenTrue,init.whenFalse].some(value=>value.kind!==ts.SyntaxKind.NullKeyword&&inline(value,ctx,seen)))return true;
      }else if(!ts.isCallExpression(init)&&inline(init,ctx,seen))return true;
     }
    }
   }return false; // Supplied settings/inputs: their actual provenance is a review obligation.
  }
  if(ts.isTemplateExpression(node)){
   const css=node.head.text+node.templateSpans.map(span=>'var(--dynamic)'+span.literal.text).join('');
   const reference=node.head.text+node.templateSpans.map(span=>'resolved'+span.literal.text).join('');
   return !settingsCSSValue(css)&&!settingsCSSValue(reference)||node.templateSpans.some(span=>inline(span.expression,ctx,seen));
  }
  if(ts.isCallExpression(node)){
   // Math and primitive conversions preserve operands. An arbitrary call does
   // not: a context key, dependency list or DOM ref is not the returned paint.
   // Computed helper return provenance remains a mandatory source-review duty.
   if(ts.isPropertyAccessExpression(node.expression)&&ts.isIdentifier(node.expression.expression)&&node.expression.expression.text==='Math')return node.arguments.some(argument=>inline(argument,ctx,seen));
   if(ts.isIdentifier(node.expression)&&['String','Number','parseFloat','parseInt'].includes(node.expression.text))return node.arguments[0]?inline(node.arguments[0],ctx,seen):false;
   return node.arguments.some(argument=>{
    const value=unwrap(argument);
    if(ts.isStringLiteralLike(value)&&!dimensionLiteral.test(value.text)||ts.isArrayLiteralExpression(value)||ts.isArrowFunction(value)||ts.isFunctionExpression(value)||[ts.SyntaxKind.TrueKeyword,ts.SyntaxKind.FalseKeyword,ts.SyntaxKind.NullKeyword].includes(value.kind))return false;
    return inline(value,ctx,seen);
   });
  }
  if(ts.isObjectLiteralExpression(node))return node.properties.some(entry=>ts.isPropertyAssignment(entry)?inline(entry.initializer,ctx,seen):ts.isShorthandPropertyAssignment(entry)?inline(entry.name,ctx,seen):ts.isSpreadAssignment(entry)?inline(entry.expression,ctx,seen):false);
  if(ts.isArrayLiteralExpression(node))return node.elements.some(element=>inline(element,ctx,seen));
  if(ts.isBinaryExpression(node)){
   if([ts.SyntaxKind.EqualsEqualsToken,ts.SyntaxKind.EqualsEqualsEqualsToken,ts.SyntaxKind.ExclamationEqualsToken,ts.SyntaxKind.ExclamationEqualsEqualsToken,ts.SyntaxKind.LessThanToken,ts.SyntaxKind.LessThanEqualsToken,ts.SyntaxKind.GreaterThanToken,ts.SyntaxKind.GreaterThanEqualsToken].includes(node.operatorToken.kind))return false;
   return inline(node.left,ctx,seen)||inline(node.right,ctx,seen);
  }
  if(ts.isPrefixUnaryExpression(node))return inline(node.operand,ctx,seen);
  return false;
 }
 const report=(node,kind)=>{const pos=root.source.getLineAndCharacterOfPosition(node.getStart(root.source));errors.add(`design.value.${kind} at ${pos.line+1}:${pos.character+1}: presentation value/default has no governed settings owner; consume component or inherited shared settings`);};
 const inspectValue=(node,kind)=>{if(inline(node))report(node,kind);};
 function visit(node){
  if(ts.isTypeNode(node))return;
  if(ts.isPropertyAssignment(node)&&presentationProperty.test(property(node.name)??''))inspectValue(node.initializer,'inline');
  if(ts.isShorthandPropertyAssignment(node)&&presentationProperty.test(node.name.text))inspectValue(node.name,'inline');
  // Names alone are not style sinks: `height` can hold a measured result object.
  // Locals (including clamps/defaults) are followed when a presentation property
  // or DOM/style attribute actually consumes them. Parameter defaults stay checked.
  if((ts.isParameter(node)||ts.isBindingElement(node))&&ts.isIdentifier(node.name)&&node.initializer&&presentationProperty.test(node.name.text))inspectValue(node.initializer,'inline');
  if(ts.isJsxAttribute(node)&&node.initializer&&(node.name.getText(root.source)==='style'||presentationProperty.test(node.name.getText(root.source))))inspectValue(ts.isJsxExpression(node.initializer)?node.initializer.expression??node.initializer:node.initializer,'inline');
  if(ts.isStringLiteralLike(node)&&dimensionLiteral.test(node.text))report(node,'dimension');
  if(ts.isTemplateExpression(node)&&dimensionLiteral.test(node.head.text+node.templateSpans.map(span=>span.literal.text).join('')))inspectValue(node,'dimension');
  if(ts.isBinaryExpression(node)&&node.operatorToken.kind>=ts.SyntaxKind.FirstAssignment&&node.operatorToken.kind<=ts.SyntaxKind.LastAssignment&&/\.style(?:\.|\[)/.test(node.left.getText(root.source)))inspectValue(node.right,'inline');
  if(ts.isCallExpression(node)&&ts.isPropertyAccessExpression(node.expression)&&node.expression.name.text==='setProperty'&&node.arguments[1])inspectValue(node.arguments[1],'inline');
  ts.forEachChild(node,visit);
 }
 if(root.source.parseDiagnostics.length)return ['design.value.source-syntax at 1:1: cannot establish value ownership until component source parses'];
 visit(root.source);return [...errors];
}

/** Audit actual emitted imports so type-only catalogue references remain harmless. */
export function frontendStartupViolations(file,text){
 const emitted=ts.transpileModule(text,{fileName:file,compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ESNext,jsx:ts.JsxEmit.ReactJSX}}).outputText;
 return sourceImports(emitted,file).flatMap(path=>path===null?['startup imports must be literal']:path==='@kanbien/design-catalogue'?['startup must use a narrow catalogue entry']:[]);
}
