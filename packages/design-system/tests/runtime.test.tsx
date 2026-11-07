import test from "node:test";import assert from "node:assert/strict";
import {renderToStaticMarkup} from "react-dom/server";
import {defineDesignRegistry,DesignProvider,Heading,Text,LayoutInputError} from "../index.js";
const registry=defineDesignRegistry({schema:"kanbien.runtime-design-registry/v1",productId:"example-product",defaultDesign:"plain",designs:[{id:"plain",label:"Plain"},{id:"editorial",label:"Editorial"}]} as const);
test("product registry is detached/frozen and rejects unknown shapes, duplicates and unregistered defaults",()=>{
 assert.ok(Object.isFrozen(registry));assert.ok(Object.isFrozen(registry.designs));
 for(const mutate of [(r:any)=>{r.schema="other"},(r:any)=>{r.designs=[]},(r:any)=>{r.defaultDesign="missing"},(r:any)=>{r.designs.push(r.designs[0])},(r:any)=>{r.productId="SENSITIVE_CANARY;"},(r:any)=>{r.designs[0].label="<SENSITIVE_CANARY>"},(r:any)=>{r.css="SENSITIVE_CANARY"}]){
  const value=structuredClone(registry);mutate(value);assert.throws(()=>defineDesignRegistry(value),error=>error instanceof LayoutInputError&&!error.message.includes("SENSITIVE_CANARY"));
 }
});
test("shared provider scopes explicit product configuration and inherits it without catalogue knowledge",()=>{
 const html=renderToStaticMarkup(<DesignProvider registry={registry}><Heading level={1}>Content stays shared</Heading><DesignProvider design="editorial"><Text>Nested content</Text></DesignProvider></DesignProvider>);
 assert.equal((html.match(/data-ds-product="example-product"/g)??[]).length,2);assert.match(html,/data-ds-design="plain"/);assert.match(html,/data-ds-design="editorial"/);
 assert.throws(()=>renderToStaticMarkup(<DesignProvider><Text>Missing registry</Text></DesignProvider>),LayoutInputError);
 assert.throws(()=>renderToStaticMarkup(<DesignProvider registry={registry} design="SENSITIVE_CANARY"/>),error=>error instanceof LayoutInputError&&error.message==="design.unsupported");
 assert.throws(()=>renderToStaticMarkup(<DesignProvider registry={registry} {...({style:{"--ds-override":"bad"}} as any)}/>),LayoutInputError);
 assert.doesNotMatch(renderToStaticMarkup(<DesignProvider registry={registry} data-ds-product="SENSITIVE_CANARY" data-ds-design="SENSITIVE_CANARY"/>),/SENSITIVE_CANARY/);
});
