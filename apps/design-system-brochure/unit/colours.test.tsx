import test from "node:test";import assert from "node:assert/strict";
import {renderToStaticMarkup} from "react-dom/server";
import {defineDesignRegistry} from "@kanbien/design-system";
import {ColourScope} from "@kanbien/design-system/colour/react";
import {defineRuntimeColour,resolveColours,ColourInputError} from "@kanbien/design-system/colour";
import {DesignSystemBrochure} from "../src/DesignSystemBrochure.js";
import {colourDefinitions} from "../../../products/kanbien-platform/design/generated/colours.js";
const raw={schema:"kanbien.runtime-colour/v1",productId:"example",designId:"plain",recipe:"neutral--quiet",recipeVersion:1,engineVersion:"oklch-srgb-v4",
 selection:{primary:"#2563EB",secondary:null,theme:"light"},policy:{primaryChroma:.16,secondaryChroma:.11,neutralChroma:.008,secondaryHueOffset:30,referenceHue:265,surfaceTone:0,treatment:"quiet"}};
const definition=defineRuntimeColour(raw);
const registry=defineDesignRegistry({schema:"kanbien.runtime-design-registry/v1",productId:"example",defaultDesign:"plain",designs:[{id:"plain",label:"Plain"}]});
test("runtime definition is detached, versioned and closed; invalid inputs use fixed errors",()=>{
 assert.ok(Object.isFrozen(definition));assert.ok(Object.isFrozen(definition.policy));assert.ok(Object.isFrozen(definition.selection));
 assert.notEqual(definition.policy,raw.policy);assert.notEqual(definition.selection,raw.selection);
 assert.equal(Object.isFrozen(raw.policy),false);assert.equal(Object.isFrozen(raw.selection),false);
 for(const patch of [{engineVersion:"unknown"},{recipeVersion:2},{designId:"SENSITIVE_CANARY/invalid"},{schema:"other"},{extra:true},
  {selection:{...raw.selection,theme:"dark"}},{policy:{...raw.policy,neutralChroma:100}}])
  assert.throws(()=>defineRuntimeColour({...raw,...patch}),e=>e instanceof ColourInputError&&!e.message.includes("SENSITIVE_CANARY"));
});
test("shared colour scope applies only resolved variables and rejects raw style or invalid primary",()=>{
 const result=resolveColours({...definition.selection,primary:"#FF0000"},definition.policy);
 const markup=renderToStaticMarkup(<ColourScope definition={definition} primary="#FF0000"><p>Retained article</p></ColourScope>);
 assert.match(markup,/data-ds-colour-primary="#FF0000"/);assert.match(markup,/Retained article/);
 for(const [key,value]of Object.entries(result.variables))assert.ok(markup.includes(key+":"+value));
 assert.throws(()=>renderToStaticMarkup(<ColourScope definition={definition} {...{style:{color:"red"}} as any}/>),ColourInputError);
 assert.throws(()=>renderToStaticMarkup(<ColourScope definition={definition} primary={"invalid" as any}/>),ColourInputError);
 assert.equal(definition.selection.primary,"#2563EB");
});
test("version2 inverse definitions render through the real product consumer and shared scope",()=>{
 const inverse=defineRuntimeColour({...raw,recipe:"neutral--inverse-contrast",recipeVersion:2,policy:{...raw.policy,
  schema:"kanbien.colour-policy/v2",strategy:"inverse-contrast",application:"inverse",accentChroma:.08,accentHueOffset:150,
  accentUsage:"subtle",highlightChroma:.1,shadowChroma:.3}});
 const markup=renderToStaticMarkup(<DesignSystemBrochure registry={registry} productName="Example" fontLicensesUrl="/notices.txt" colourDefinitions={[inverse]}/>);
 assert.match(markup,/data-ds-colour-recipe="neutral--inverse-contrast"/);
 assert.match(markup,/--ds-colour-surface-page:#2563EB/);assert.match(markup,/--ds-colour-text-primary:#FFFFFF/);
 assert.match(markup,/ds-colour-accent-subtle/);
 assert.throws(()=>defineRuntimeColour({...inverse,recipeVersion:1}),ColourInputError);
 assert.throws(()=>defineRuntimeColour({...raw,engineVersion:"oklch-srgb-v1"}),ColourInputError);
});
test("brochure binds definitions to its product registry and retains explicit colourless compatibility",()=>{
 const props={registry,productName:"Example",fontLicensesUrl:"/notices.txt"};
 assert.match(renderToStaticMarkup(<DesignSystemBrochure {...props} colourDefinitions={[definition]}/>),/data-ds-colour-recipe="neutral--quiet"/);
 for(const definitions of [[definition,definition],[{...definition,productId:"foreign"}],[{...definition,designId:"unregistered"}]])
  assert.throws(()=>renderToStaticMarkup(<DesignSystemBrochure {...props} colourDefinitions={definitions}/>),ColourInputError);
 const legacy=renderToStaticMarkup(<DesignSystemBrochure {...props}/>);
 assert.match(legacy,/This design has no runtime colour configuration/);assert.match(legacy,/type="color"[^>]*disabled/);
});
test("theme scope rejects unsupported overrides and renders only product-selected dark roles",()=>{
 const themed=colourDefinitions.find(d=>d.designId==="kanbien-historical")!;
 const result=resolveColours({...themed.selection,theme:"dark"},themed.policy);
 const markup=renderToStaticMarkup(<ColourScope definition={themed} theme="dark"><p>Same text</p></ColourScope>);
 assert.match(markup,/data-ds-colour-theme="dark"/);for(const [key,value]of Object.entries(result.variables))assert.ok(markup.includes(key+":"+value));
 assert.throws(()=>renderToStaticMarkup(<ColourScope definition={definition} theme="dark"/>),ColourInputError);
 assert.throws(()=>renderToStaticMarkup(<ColourScope definition={themed} theme={"unknown"as any}/>),ColourInputError);
});
test("Desert scope uses product-selected surfaces and the brochure exposes its explicit capability",()=>{
 const themed=colourDefinitions.find(d=>d.designId==="kanbien-historical")!,result=resolveColours({...themed.selection,theme:"desert"},themed.policy);
 const markup=renderToStaticMarkup(<ColourScope definition={themed} theme="desert"><p>Same text</p></ColourScope>);
 assert.match(markup,/data-ds-colour-theme="desert"/);for(const[key,value]of Object.entries(result.variables))assert.ok(markup.includes(key+":"+value));
 const product=defineDesignRegistry({schema:"kanbien.runtime-design-registry/v1",productId:themed.productId,defaultDesign:themed.designId,designs:[{id:themed.designId,label:"History"}]});
 assert.match(renderToStaticMarkup(<DesignSystemBrochure registry={product} productName="Example" fontLicensesUrl="/notices.txt" colourDefinitions={[themed]}/>),/<option value="desert">Desert<\/option>/);
 assert.doesNotMatch(renderToStaticMarkup(<DesignSystemBrochure registry={registry} productName="Example" fontLicensesUrl="/notices.txt" colourDefinitions={[definition]}/>),/<option value="desert">/);
 assert.throws(()=>renderToStaticMarkup(<ColourScope definition={definition} theme="desert"/>),ColourInputError);
});
