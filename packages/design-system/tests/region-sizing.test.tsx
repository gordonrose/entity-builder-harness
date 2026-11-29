import test from "node:test";import assert from "node:assert/strict";
import {renderToStaticMarkup} from "react-dom/server";
import {DesignProvider,LayoutRegion,defineDesignRegistry,LayoutInputError,validateRegionSizing,regionSizingVariables} from "../index.js";
import {resolveRegionSizing,DesignConfigurationError,dimension} from "../compiler/index.js";
import {heightLimitTokens,defaultHeightLimits,validateHeightLimits,resolveHeightLimits,heightAllocationLimits,HeightLimitsError,HeightRegion} from '../index.js';
test('height tokens share one closed foundation and maximum wins every pair',()=>{
 const input={viewportHeight:800,viewportTop:0,containerTop:200,contentHeight:1200};
 for(const minimum of heightLimitTokens)for(const maximum of heightLimitTokens){
  const limits=validateHeightLimits({minimum,maximum}),result=resolveHeightLimits(limits,input);
  assert.ok(Object.isFrozen(limits));assert.ok(result.height<=result.maximum);assert.ok(result.minimum<=result.maximum);
 }
 assert.equal(resolveHeightLimits(defaultHeightLimits,input).height,600);
 assert.equal(resolveHeightLimits({...defaultHeightLimits,maximum:'viewport'},input).height,800);
 assert.equal(resolveHeightLimits({...defaultHeightLimits,maximum:'content'},input).height,1200);
 assert.equal(resolveHeightLimits(defaultHeightLimits,{...input,containerTop:350}).height,450);
 assert.equal(resolveHeightLimits(defaultHeightLimits,{...input,contentHeight:120}).height,120);
 assert.equal(resolveHeightLimits({minimum:'viewport',maximum:'available-viewport'},input).minimum,600);
 assert.equal(resolveHeightLimits(defaultHeightLimits,{...input,containerTop:-100}).available,800);
 assert.equal(resolveHeightLimits(defaultHeightLimits,{...input,viewportTop:50}).available,650);
 assert.equal(resolveHeightLimits(defaultHeightLimits,{...input,containerTop:900}).available,0);
 for(const limits of [{minimum:'content'},null,{minimum:'content',maximum:'SENSITIVE_CANARY'},{...defaultHeightLimits,pixels:600}])assert.throws(()=>validateHeightLimits(limits),cause=>{assert.ok(cause instanceof HeightLimitsError);assert.equal(JSON.stringify(cause.issues).includes('SENSITIVE_CANARY'),false);return true;});
 for(const patch of [{viewportHeight:NaN},{contentHeight:-1}])assert.throws(()=>resolveHeightLimits(defaultHeightLimits,{...input,...patch}),HeightLimitsError);
});
test('HeightRegion consumes the public foundation and an explicit shared scrollbar without accepting raw styles',()=>{
 const props={limits:defaultHeightLimits,scrollbar:'minor' as const,'aria-label':'Height limits'};
 const markup=renderToStaticMarkup(<HeightRegion {...props}><p>Content</p></HeightRegion>);
 assert.match(markup,/data-height-minimum="content"/);assert.match(markup,/data-height-maximum="available-viewport"/);assert.match(markup,/ds-scrollbar--minor/);
 const unsafe={...props,style:{height:'123px'}} as any;
 assert.throws(()=>renderToStaticMarkup(<HeightRegion {...unsafe}/>),LayoutInputError);
});
test('layout reserves navigation while container also reserves padding without counting the top inset twice',()=>{
 const measurement={viewportHeight:800,viewportTop:0,containerTop:200,elementTop:200,contentHeight:120,layoutTop:100,layoutBottom:720,containerInsetTop:24,containerInsetBottom:24};
 const at=(token:typeof heightLimitTokens[number],input=measurement)=>resolveHeightLimits({minimum:token,maximum:token},input);
 assert.equal(at('viewport').height,800);assert.equal(at('available-viewport').height,600);
 assert.equal(at('available-layout').height,520);assert.equal(at('available-container').height,496);
 const tallerNavigation={...measurement,layoutBottom:660};
 assert.equal(at('available-layout',tallerNavigation).height,460);assert.equal(at('available-container',tallerNavigation).height,436);
 assert.equal(at('available-viewport',tallerNavigation).height,600);
 const top={...measurement,containerTop:124,elementTop:124};
 assert.equal(at('available-container',top).origin,124);assert.equal(at('available-container',top).height,572);
 assert.equal(at('available-layout',{...measurement,elementTop:740}).height,0);
 assert.equal(resolveHeightLimits({minimum:'viewport',maximum:'available-container'},measurement).minimum,496);
 assert.deepEqual(heightAllocationLimits({minimum:'content',maximum:'available-container'}),{minimum:'content',maximum:'available-container'});
 assert.deepEqual(heightAllocationLimits({minimum:'content',maximum:'content'}),defaultHeightLimits);
 for(const patch of [{layoutBottom:NaN},{containerInsetTop:-1},{containerInsetBottom:Infinity}])assert.throws(()=>resolveHeightLimits(defaultHeightLimits,{...measurement,...patch}),HeightLimitsError);
});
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
