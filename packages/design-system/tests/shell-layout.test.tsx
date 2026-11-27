import test from "node:test";import assert from "node:assert/strict";
import {renderToStaticMarkup} from "react-dom/server";
import {ApplicationShell,DesignProvider,defineDesignRegistry,validateShellLayout,resolveShellLayout,LayoutInputError,type ShellLayoutPolicy,type ShellSlot} from "../index.js";
const policy:ShellLayoutPolicy={schema:"kanbien.shell-layout/v1",mainMinimum:"20rem",sideMinimum:"8rem",bars:{"title-bar":{mode:"minimum",size:"3rem",padding:"0.5rem"},"sub-navigation":null,"bottom-navigation":null,footer:null},sides:{"navigation-start":{side:"start",mode:"reflow",width:"eighth"},"primary-panel":{side:"end",mode:"reflow",width:"quarter"},"secondary-panel":null,"navigation-end":null}};
const registry=defineDesignRegistry({schema:"kanbien.runtime-design-registry/v3",productId:"example",defaultDesign:"one",designs:[{id:"one",label:"One",regions:{},shells:{workspace:policy}},{id:"two",label:"Two",regions:{},shells:{workspace:{...policy,mainMinimum:"24rem"}}}]} as const);
const slots=Object.fromEntries(["title-bar","navigation-start","primary-panel","main"].map(slot=>[slot,{label:slot,content:<p>{slot}</p>}])) as any;
test('shell scroll allocations consume major content and minor navigation treatments',()=>{
 const html=renderToStaticMarkup(<DesignProvider registry={registry}><ApplicationShell shell="workspace" slots={slots}/></DesignProvider>);
 assert.match(html,/class="ds-shell-body ds-scrollbar--major"/);
 assert.match(html,/role="region" aria-label="Shell content"/);
 assert.match(html,/data-shell-slot="main"[^>]*class="ds-shell-region ds-scrollbar--major"/);
 for(const slot of ['navigation-start','primary-panel'])assert.match(html,new RegExp('data-shell-slot="'+slot+'"[^>]*class="ds-shell-region ds-scrollbar--minor"'));
 assert.match(html,/data-shell-slot="title-bar" class="ds-shell-bar ds-scrollbar--minor"/);
});
test("v2 adds exact rail fractions and wide panels without widening v1 or exhausting main",()=>{
 const base=validateShellLayout({...policy,schema:"kanbien.shell-layout/v2",sides:{"toolbar-start":null,...policy.sides,"toolbar-end":null}});
 for(const[width,tracks]of[["third",8],["half",12],["two-thirds",16],["three-quarters",18]] as const){
  const p={...base,sides:{...base.sides,"navigation-start":null,"primary-panel":{side:"end",mode:"reflow",width}}};
  assert.equal(resolveShellLayout(p).mainTracks,24-tracks);
  assert.throws(()=>validateShellLayout({...policy,sides:{...policy.sides,"primary-panel":p.sides["primary-panel"]}}),LayoutInputError);
 }
 const rail=resolveShellLayout({...base,sides:{...base.sides,"toolbar-start":{side:"start",mode:"reflow",width:"sixteenth"}}});assert.equal(rail.mainTracks,13.5);assert.equal(rail.placements["toolbar-start"]!.span,1.5);assert.equal(rail.breakpoint,64);assert.deepEqual(rail.order,["toolbar-start","navigation-start","main","primary-panel"]);
 for(const sides of[
  {...base.sides,"toolbar-start":{side:"end",mode:"reflow",width:"sixteenth"}},
  {...base.sides,"toolbar-start":{side:"start",mode:"overlay",width:"twenty-fourth"}},
  {...base.sides,"navigation-start":{side:"start",mode:"reflow",width:"sixteenth"}},
  {...base.sides,"primary-panel":{side:"end",mode:"reflow",width:"sixteenth"}},
  {...base.sides,"primary-panel":{side:"end",mode:"reflow",width:"three-quarters"}},
  {...base.sides,"primary-panel":{side:"end",mode:"overlay",width:"three-quarters"},"secondary-panel":{side:"start",mode:"overlay",width:"third"}},
 ])assert.throws(()=>validateShellLayout({...base,sides}),LayoutInputError);
 assert.throws(()=>validateShellLayout({...policy,sides:{...policy.sides,"toolbar-start":null}}),LayoutInputError);
 const r=defineDesignRegistry({...registry,designs:[{id:"one",label:"One",regions:{},shells:{workspace:rail.policy}}]});
 const html=renderToStaticMarkup(<DesignProvider registry={r}><ApplicationShell shell="workspace" slots={{...slots,"toolbar-start":{label:"Tools",content:<a href="#content">Tool</a>}}}/></DesignProvider>);
 assert.match(html,/data-shell-layout-version="2"/);assert.match(html,/--ds-shell-track-span:3;/);assert.doesNotMatch(html,/--ds-shell-track-span:1\.5/);
});
test("shell fractions share24 tracks and derive conservative readable breakpoints",()=>{
 const a=resolveShellLayout(policy);assert.equal(a.mainTracks,15);assert.equal(a.breakpoint,64);assert.equal(a.placements["primary-panel"]!.span,6);assert.equal(a.placements.main.start,4);assert.equal(a.placements["primary-panel"]!.start,19);
 const b=resolveShellLayout({...policy,sides:{...policy.sides,"primary-panel":{side:"end",mode:"overlay",width:"quarter"}}});assert.equal(b.mainTracks,21);assert.deepEqual(b.order,["navigation-start","main","primary-panel"]);
 const paired=resolveShellLayout({...policy,sides:{...policy.sides,"primary-panel":{side:"end",mode:"overlay",width:"quarter"},"secondary-panel":{side:"end",mode:"overlay",width:"sixth"}}});assert.equal(paired.placements["primary-panel"]!.offset,4);assert.equal(paired.placements["secondary-panel"]!.offset,0);
 for(const width of["eighth","sixth","quarter"]){const p=resolveShellLayout({...policy,sides:{...policy.sides,"primary-panel":{side:"start",mode:"reflow",width}}});assert.equal(p.placements["primary-panel"]!.span,{eighth:3,sixth:4,quarter:6}[width]);}
});
test("closed shell contract rejects malformed shape, CSS, versions, bounds and exhausted track budget safely",()=>{
 for(const bad of[null,[],{...policy,extra:true},{...policy,schema:"v2"},{...policy,mainMinimum:"calc(100vh)"},{...policy,mainMinimum:"15rem"},{...policy,sideMinimum:"17rem"},{...policy,bars:{...policy.bars,footer:{mode:"fixed",size:"3rem",padding:"0rem"}}},{...policy,sides:{...policy.sides,"primary-panel":{side:"SENSITIVE_CANARY",mode:"reflow",width:"quarter"}}},{...policy,sides:{...policy.sides,"navigation-start":{side:"end",mode:"reflow",width:"quarter"}}},{...policy,sides:Object.fromEntries(["navigation-start","primary-panel","secondary-panel","navigation-end"].map((s,i)=>[s,{side:i===3?"end":"start",mode:"reflow",width:"quarter"}]))},Object.assign(Object.create({bad:true}),policy)])assert.throws(()=>validateShellLayout(bad),e=>e instanceof LayoutInputError&&e.message==="layout.shell");
});
test("registry-v3 detaches/freezes selected shells without widening registry-v1/v2",()=>{
 const copy=JSON.parse(JSON.stringify(policy)),checked=defineDesignRegistry({...registry,designs:[{id:"one",label:"One",regions:{},shells:{workspace:copy}}]});
 copy.sides["primary-panel"]=null;assert.ok(checked.designs[0]!.shells!.workspace!.sides["primary-panel"]);assert.ok(Object.isFrozen(checked.designs[0]!.shells!.workspace!.bars["title-bar"]));
 for(const schema of["kanbien.runtime-design-registry/v1","kanbien.runtime-design-registry/v2"])assert.throws(()=>defineDesignRegistry({...registry,schema}),LayoutInputError);
 assert.throws(()=>defineDesignRegistry({...registry,designs:[{id:"one",label:"One",regions:{},shells:{constructor:policy}}]}),LayoutInputError);
});
test("ApplicationShell uses selected scopes, DOM order and named keyboard scrolling without modal claims",()=>{
 const html=renderToStaticMarkup(<DesignProvider registry={registry}><ApplicationShell shell="workspace" slots={slots}/></DesignProvider>);
 assert.match(html,/data-shell-breakpoint="64"/);assert.ok(html.indexOf('data-shell-slot="navigation-start"')<html.indexOf('data-shell-slot="main"'));assert.ok(html.indexOf('data-shell-slot="main"')<html.indexOf('data-shell-slot="primary-panel"'));
 assert.match(html,/aria-label="main" tabindex="0"/);assert.doesNotMatch(html,/aria-modal|role="dialog"/);
 const second=renderToStaticMarkup(<DesignProvider registry={registry} design="two"><ApplicationShell shell="workspace" slots={slots}/></DesignProvider>);assert.match(second,/data-ds-design="two"/);
});
test("shell rejects unregistered selection, unsafe focus/style and missing/unknown slots or names",()=>{
 for(const props of[{shell:"missing",slots},{shell:"workspace",slots,style:{height:"1px"}},{shell:"workspace",slots,tabIndex:1},{shell:"workspace",slots:{...slots,main:{label:" ",content:"main"}}},{shell:"workspace",slots:{...slots,typo:{label:"bad",content:"bad"}}},{shell:"workspace",slots:{main:slots.main}}])assert.throws(()=>renderToStaticMarkup(<DesignProvider registry={registry}><ApplicationShell {...props as any}/></DesignProvider>),LayoutInputError);
});

test("v3 exact1/32 rails and primary-relative overlays stay closed, bounded and logically anchored",()=>{
 const base=validateShellLayout({...policy,schema:"kanbien.shell-layout/v3",sides:{...policy.sides,"toolbar-start":null,"toolbar-end":{side:"end",mode:"reflow",width:"thirty-second"},"navigation-end":{side:"end",mode:"reflow",width:"eighth"},"secondary-panel":{side:"end",mode:"overlay",width:"quarter",overlayPlacement:"beside-primary"}}});
 const resolved=resolveShellLayout(base);assert.equal(resolved.placements["toolbar-end"]!.span,.75);assert.equal(resolved.placements["secondary-panel"]!.offset,9.75);assert.equal(resolved.mainTracks,11.25);
 const over=resolveShellLayout({...base,sides:{...base.sides,"secondary-panel":{...base.sides["secondary-panel"],overlayPlacement:"over-primary"}}});assert.equal(over.placements["secondary-panel"]!.offset,3.75);
 const start=resolveShellLayout({...base,sides:{...base.sides,"primary-panel":{...base.sides["primary-panel"],side:"start"},"secondary-panel":{...base.sides["secondary-panel"],side:"start"}}});assert.equal(start.placements["secondary-panel"]!.offset,9);
 for(const bad of[
  {...base,schema:"kanbien.shell-layout/v2"},
  {...base,sides:{...base.sides,"toolbar-end":{side:"end",mode:"reflow",width:"sixteenth"}}},
  {...base,sides:{...base.sides,"primary-panel":null}},
  {...base,sides:{...base.sides,"primary-panel":{...base.sides["primary-panel"],mode:"overlay"}}},
  {...base,sides:{...base.sides,"secondary-panel":{...base.sides["secondary-panel"],side:"start"}}},
  {...base,sides:{...base.sides,"secondary-panel":{...base.sides["secondary-panel"],mode:"reflow"}}},
  {...base,sides:{...base.sides,"secondary-panel":{...base.sides["secondary-panel"],overlayPlacement:"SENSITIVE_CANARY"}}},
  {...base,sides:{...base.sides,"secondary-panel":{...base.sides["secondary-panel"],width:"three-quarters"}}},
  {...base,sides:{...base.sides,"primary-panel":{...base.sides["primary-panel"],overlayPlacement:"over-primary"}}},
 ])assert.throws(()=>validateShellLayout(bad),e=>e instanceof LayoutInputError&&e.message==="layout.shell");
 const checked=defineDesignRegistry({...registry,designs:[{id:"one",label:"One",regions:{},shells:{workspace:base}}]});
 const content={...slots,"toolbar-end":{label:"End tools",content:"Tools"},"navigation-end":{label:"End navigation",content:"Navigation"},"secondary-panel":{label:"Secondary",content:"Secondary"}};
 const html=renderToStaticMarkup(<DesignProvider registry={checked}><ApplicationShell shell="workspace" slots={content}/></DesignProvider>);
 assert.match(html,/data-shell-layout-version="3"/);assert.match(html,/--ds-shell-track-span:3;/);assert.match(html,/data-shell-placement="beside-primary"/);assert.match(html,/--ds-shell-anchor-offset:40.625%/);
 assert.ok(Object.isFrozen(checked.designs[0]!.shells!.workspace!.sides["secondary-panel"]));
});

test("v4 panel permutations and mixed modes preserve band order and reserve only squeeze widths",()=>{
 const panels=["primary-panel","secondary-panel","tertiary-panel"] as const;
 const permutations=[...panels].flatMap(a=>panels.filter(b=>b!==a).map(b=>[a,b,panels.find(c=>c!==a&&c!==b)!]));
 const base={...policy,schema:"kanbien.shell-layout/v4",panelOrder:[...panels],sides:{"toolbar-start":null,"navigation-start":null,"navigation-end":null,"toolbar-end":null,"primary-panel":null,"secondary-panel":null,"tertiary-panel":null}};
 for(const panelOrder of permutations)for(const side of["start","end"])for(let mask=0;mask<8;mask++){
  const sides={...base.sides,...Object.fromEntries(panels.map((p,i)=>[p,{side,mode:mask&(1<<i)?"overlay":"reflow",width:"sixth"}]))},r=resolveShellLayout({...base,panelOrder,sides});
  assert.equal(r.mainTracks,24-panels.filter((_,i)=>!(mask&(1<<i))).length*4);
  assert.deepEqual(r.order.filter(s=>s!=="main"),panelOrder);
  panelOrder.forEach((p,i)=>assert.equal(r.placements[p]!.start,(side==="start"?0:12)+i*4+1));
 }
 const sides={...base.sides,"primary-panel":{side:"start",mode:"overlay",width:"sixth"},"secondary-panel":{side:"start",mode:"overlay",width:"sixth"},"tertiary-panel":{side:"start",mode:"reflow",width:"sixth"}};
 const mixed=resolveShellLayout({...base,panelOrder:["primary-panel","tertiary-panel","secondary-panel"],sides});
 assert.equal(mixed.mainTracks,20);assert.equal(mixed.placements["secondary-panel"]!.offset,8);assert.equal(mixed.placements["secondary-panel"]!.narrowOffset,4);
 assert.equal(resolveShellLayout({...base,sides:{...sides,"tertiary-panel":null}}).placements["secondary-panel"]!.offset,4);
 const checked=validateShellLayout({...base,sides});assert.ok(checked.schema==="kanbien.shell-layout/v4"&&Object.isFrozen(checked.panelOrder));
});
test("v4 overlap chains are bounded by actual extent, reject orphaned/unknown orders, and keep legacy shapes closed",()=>{
 const base={...policy,schema:"kanbien.shell-layout/v4",panelOrder:["primary-panel","secondary-panel","tertiary-panel"],sides:{"toolbar-start":null,"navigation-start":null,"navigation-end":null,"toolbar-end":null,"primary-panel":{side:"start",mode:"overlay",width:"half"},"secondary-panel":{side:"start",mode:"overlay",width:"half",overlayPlacement:"over-previous"},"tertiary-panel":{side:"start",mode:"overlay",width:"half",overlayPlacement:"over-previous"}}};
 const r=resolveShellLayout(base);assert.equal(r.mainTracks,24);for(const p of["primary-panel","secondary-panel","tertiary-panel"] as const)assert.equal(r.placements[p]!.offset,0);assert.equal(r.placements["tertiary-panel"]!.layer,3);
 for(const bad of[
  {...base,panelOrder:["primary-panel","primary-panel","tertiary-panel"]},
  {...base,panelOrder:["primary-panel","secondary-panel","SENSITIVE_CANARY"]},
  {...base,panelOrder:["primary-panel","secondary-panel"]},
  {...base,panelOrder:undefined},
  {...base,sides:{...base.sides,"primary-panel":null}},
  {...base,sides:{...base.sides,"secondary-panel":{...base.sides["secondary-panel"],mode:"reflow"}}},
  {...base,sides:{...base.sides,"secondary-panel":{...base.sides["secondary-panel"],overlayPlacement:"beside-primary"}}},
  {...base,sides:{...base.sides,"secondary-panel":{side:"start",mode:"overlay",width:"three-quarters"},"tertiary-panel":null}},
  {...policy,panelOrder:base.panelOrder},
  {...policy,sides:{...policy.sides,"tertiary-panel":null}},
 ])assert.throws(()=>validateShellLayout(bad),e=>e instanceof LayoutInputError&&e.message==="layout.shell");
 const registry4=defineDesignRegistry({...registry,designs:[{id:"one",label:"One",regions:{},shells:{workspace:r.policy}}]});
 const content={...slots,"secondary-panel":{label:"Second",content:"Second"},"tertiary-panel":{label:"Third",content:"Third"}};
 const html=renderToStaticMarkup(<DesignProvider registry={registry4}><ApplicationShell shell="workspace" slots={content}/></DesignProvider>);assert.match(html,/data-shell-layout-version="4"/);assert.match(html,/data-shell-slot="tertiary-panel"/);assert.match(html,/--ds-shell-layer:3/);
});
