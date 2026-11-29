import test from "node:test";
import assert from "node:assert/strict";
import { renderToStaticMarkup } from "react-dom/server";
import { DesignProvider, PageContainer, Grid, GridItem, LayoutInputError, type DesignId, type GridSpan, type ContainerWidth, type ContainerPlacement, type Composition } from "../index.js";

function rejected(run:()=>unknown, code:string) {
  assert.throws(run,error=>error instanceof LayoutInputError && error.code===code && !error.message.includes("SENSITIVE_CANARY"));
}
test("public components compose with stable scope and semantic attributes",()=>{
  const html=renderToStaticMarkup(<DesignProvider design="design-two"><PageContainer width="reading" placement="start"><Grid><GridItem span={16}>Main</GridItem><GridItem span={8}>Side</GridItem></Grid></PageContainer></DesignProvider>);
  assert.match(html,/data-ds-design="design-two"/);
  assert.match(html,/data-width="reading"/);
  assert.match(html,/--ds-item-span:16/);
  assert.ok(html.indexOf("Main")<html.indexOf("Side"));
  assert.doesNotMatch(html, /tokens.json|24px|40px/);
});
test("unchecked callers cannot select unsupported public options",()=>{
  rejected(()=>renderToStaticMarkup(<DesignProvider design={"SENSITIVE_CANARY" as DesignId}/>),"design.unsupported");
  rejected(()=>renderToStaticMarkup(<PageContainer width={"SENSITIVE_CANARY" as ContainerWidth}/>),"layout.width");
  rejected(()=>renderToStaticMarkup(<PageContainer placement={"SENSITIVE_CANARY" as ContainerPlacement}/>),"layout.placement");
  rejected(()=>renderToStaticMarkup(<Grid composition={"SENSITIVE_CANARY" as Composition}/>),"layout.composition");
  for(const span of [0,25,1.5,NaN,Infinity]) rejected(()=>renderToStaticMarkup(<GridItem span={span as GridSpan}/>),"layout.span");
  rejected(()=>renderToStaticMarkup(<Grid composition="two"><GridItem/></Grid>),"layout.child-count");
});

