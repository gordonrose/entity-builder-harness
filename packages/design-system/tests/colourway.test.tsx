import test from "node:test";import assert from "node:assert/strict";import {readFileSync} from "node:fs";import {renderToStaticMarkup} from "react-dom/server";
import {validateColourway,resolveColourway,defineRuntimeColourway,colourwayEngineVersion,colourRoles,ColourInputError,defineRuntimeColour,resolveColours} from "../colour/index.js";
import {ColourScope} from "../04.providers/ColourScope.js";
const source=JSON.parse(readFileSync(new URL("../../design-catalogue/01.tokens/06.colour/colourways/neutral-slate-copper.json",import.meta.url),"utf8")).colourway;
const definition=()=>defineRuntimeColourway({schema:"kanbien.runtime-colourway/v1",productId:"example",designId:"default",recipe:source.id,recipeVersion:1,engineVersion:colourwayEngineVersion,selection:{theme:"light"},colourway:source});
test("complete colourway preserves all authored roles and validates every theme, without substitution",()=>{
 const input=structuredClone(source),checked=validateColourway(input);input.themes.light["text.primary"]="#000000";assert.equal(checked.themes.light["text.primary"],"#1E2E38");assert.ok(Object.isFrozen(checked.themes.dark));
 for(const theme of["light","dark","desert"]){const result=resolveColourway(theme,checked);assert.deepEqual(result.roles,source.themes[theme]);assert.equal(result.pairs.length,26);assert.equal(Object.keys(result.variables).length,28);assert.equal(result.roles["action.primary.background"],source.themes[theme]["action.primary.background"]);assert.notEqual(result.roles["banner.background"],result.roles["accent.background"]);}
});
test("closed roles, unsafe values, incomplete themes and failed contrast/surface constraints reject instead of repairing",()=>{
 const variants=[null,[],{...source,extra:true},{...source,schema:"v2"},{...source,id:"other--palette"},{...source,themes:{light:source.themes.light}},{...source,themes:{...source.themes,light:{...source.themes.light,extra:"#000000"}}}];
 for(const [theme,role,value]of[["light","text.primary","SENSITIVE_CANARY"],["light","text.primary","#F8FAFB"],["dark","surface.page","#FFFFFF"],["desert","surface.page","#000000"]]){const c=structuredClone(source);c.themes[theme!][role!]=value;variants.push(c);}
 for(const raw of variants)assert.throws(()=>validateColourway(raw),e=>e instanceof ColourInputError&&e.code==="colour.invalid"&&!e.message.includes("SENSITIVE_CANARY"));
 assert.throws(()=>resolveColourway("system",source),ColourInputError);
});
test("runtime is selected literal data, strict version/identity/theme only, and shared scope applies exact roles",()=>{
 assert.throws(()=>renderToStaticMarkup(<ColourScope definition={null as any}/>),ColourInputError);
 const d=definition();assert.ok(Object.isFrozen(d.colourway.themes.light));const html=renderToStaticMarkup(<ColourScope definition={d}><p>Same content</p></ColourScope>);assert.match(html,/--ds-colour-text-primary:#1E2E38/);assert.match(html,/data-ds-colour-recipe="neutral--slate-copper"/);assert.doesNotMatch(html,/data-ds-colour-requested-primary/);assert.match(renderToStaticMarkup(<ColourScope definition={d} theme="dark"/>),/--ds-colour-text-primary:#E4EDF1/);
 for(const raw of[{...d,schema:"kanbien.runtime-colour/v5"},{...d,recipeVersion:2},{...d,engineVersion:"oklch-srgb-v7"},{...d,recipe:"neutral--other"},{...d,productId:"../unsafe"},{...d,selection:{theme:"light",primary:"#2563EB"}}])assert.throws(()=>defineRuntimeColourway(raw),ColourInputError);
 assert.throws(()=>renderToStaticMarkup(<ColourScope definition={d} primary="#2563EB"/>),ColourInputError);assert.throws(()=>renderToStaticMarkup(<ColourScope definition={d} {...{style:{color:"red"}} as any}/>),ColourInputError);
});
