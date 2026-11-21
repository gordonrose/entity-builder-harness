import test from "node:test";import assert from "node:assert/strict";
import {renderToStaticMarkup} from "react-dom/server";
import {DesignProvider,LayoutRegion,defineDesignRegistry,LayoutInputError,validateRegionSizing,regionSizingVariables} from "../index.js";
import {resolveRegionSizing,DesignConfigurationError,dimension} from "../compiler/index.js";
const fixed={mode:"fixed",size:"4rem",padding:"0.5rem"}as const;
const registry=defineDesignRegistry({schema:"kanbien.runtime-design-registry/v2",productId:"example",defaultDesign:"one",designs:[{id:"one",label:"One",regions:{nav:fixed,hero:{mode:"viewport-minimum",viewport:"small",percent:50,floor:"20rem",cap:"60rem",padding:"2rem"}}},{id:"two",label:"Two",regions:{nav:{...fixed,size:"6rem"}}}]}as const);
test("all six modes resolve deterministic closed variables without broadening legacy dimensions",()=>{
 for(const p of[fixed,{mode:"content",padding:"0rem"},{mode:"minimum",size:"16rem",padding:"1rem"},{mode:"fill-parent",padding:"0rem"},{mode:"viewport-minimum",viewport:"small",percent:50,floor:"20rem",cap:"60rem",padding:"2rem"},{mode:"bounded",viewport:"dynamic",percent:100,gutter:"1rem",cap:"40rem",padding:"0rem"}]){assert.deepEqual(validateRegionSizing(p),p);const v=regionSizingVariables(p);assert.equal(Object.keys(v).length,4);assert.deepEqual(v,regionSizingVariables(p));}
 assert.match(regionSizingVariables(registry.designs[0].regions.hero)["--ds-region-minimum"],/50svh/);assert.throws(()=>dimension("50svh","example"),DesignConfigurationError);
});
test("strict policies reject unknown modes, unsafe CSS, units, bounds and malformed relationships with fixed errors",()=>{
 for(const p of[{...fixed,size:"calc(100vh - 1px)"},{...fixed,size:"SENSITIVE_CANARY"},{...fixed,size:"50vh"},{...fixed,size:"0rem"},{...fixed,padding:"9rem"},{...fixed,extra:true},{...fixed,mode:"inverse"},{mode:"content"},{mode:"content",padding:"0rem",size:"1rem"},...[NaN,Infinity,-1,0,101,50.5].map(percent=>({mode:"viewport-minimum",viewport:"small",percent,floor:"20rem",cap:"60rem",padding:"0rem"})),{mode:"viewport-minimum",viewport:"small",percent:50,floor:"60rem",cap:"20rem",padding:"0rem"},{mode:"viewport-minimum",viewport:"small",percent:50,floor:"20px",cap:"60rem",padding:"0rem"},Object.assign(Object.create({polluted:true}),fixed)])assert.throws(()=>validateRegionSizing(p),e=>e instanceof LayoutInputError&&e.message==="layout.region");
});
test("build references are explicit and one-level, while numeric overrides still pass shared validation",()=>{
 const tokens={"region.height.nav":{$type:"dimension",$value:"4rem"}};assert.deepEqual(resolveRegionSizing({...fixed,size:"{region.height.nav}"},tokens).policy,fixed);
 for(const [p,t]of[[{...fixed,size:"{region.missing}"},tokens],[{...fixed,size:"{region.height.nav}"},{"region.height.nav":{$type:"dimension",$value:"{region.height.nav}"}}],[fixed,{"other.height":{$type:"dimension",$value:"4rem"}}]])assert.throws(()=>resolveRegionSizing(p,t),DesignConfigurationError);
});
test("registry v2 is detached/frozen, v1 stays closed and nested selected regions cannot leak",()=>{
 assert.ok(Object.isFrozen(registry.designs[0].regions.hero));
 const first=renderToStaticMarkup(<DesignProvider registry={registry}><LayoutRegion region="nav" aria-label="Navigation sizing">Text</LayoutRegion></DesignProvider>);
 const second=renderToStaticMarkup(<DesignProvider registry={registry} design="two"><LayoutRegion region="nav" aria-label="Navigation sizing">Text</LayoutRegion></DesignProvider>);
 assert.match(first,/--ds-region-size:4rem/);assert.match(second,/--ds-region-size:6rem/);assert.match(first,/tabindex="0"/);
 const old={schema:"kanbien.runtime-design-registry/v1",productId:"example",defaultDesign:"one",designs:[{id:"one",label:"One"}]}as const;assert.equal(defineDesignRegistry(old).schema,old.schema);
 assert.throws(()=>defineDesignRegistry({...registry,schema:"kanbien.runtime-design-registry/v1"}),LayoutInputError);
 assert.throws(()=>defineDesignRegistry({...registry,designs:[{id:"one",label:"One",regions:{constructor:fixed}}]}),LayoutInputError);
 assert.throws(()=>renderToStaticMarkup(<DesignProvider registry={registry}><DesignProvider registry={old}><LayoutRegion region="hero"/></DesignProvider></DesignProvider>),LayoutInputError);
});
test("LayoutRegion rejects unregistered roles, caller styles, unnamed scrolling and unsafe focus order",()=>{
 for(const props of[{region:"missing"},{region:"nav"},{region:"nav","aria-label":" "},{region:"nav","aria-label":"Named",style:{height:"1px"}},{region:"hero",tabIndex:1},{region:"hero",as:"script"}])assert.throws(()=>renderToStaticMarkup(<DesignProvider registry={registry}><LayoutRegion {...props as any}/></DesignProvider>),LayoutInputError);
 assert.match(renderToStaticMarkup(<DesignProvider registry={registry}><LayoutRegion as="header" region="hero">Hero</LayoutRegion></DesignProvider>),/^<div[^>]+><header/);
});
