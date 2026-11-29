import test from "node:test";import assert from "node:assert/strict";import {renderToStaticMarkup} from "react-dom/server";
import {validatePageLayout,pageLayoutVariables,defineRuntimePageLayout,PageLayoutScope,PageSection,PageCard,DesignProvider,defineDesignRegistry,LayoutInputError,type PageLayoutPolicy} from "../index.js";
import {pageLayoutStyles} from '@kanbien/design-system-contracts/construction-styles';
import {layoutBreakpoints} from '../layout-primitives.js';
const policy:PageLayoutPolicy={schema:"kanbien.page-layout/v1",gutter:"2rem",columnGap:"2rem",rowGap:"1.5rem",readingMax:"40rem",wideMax:"88rem",sectionSpace:"4rem",cardPadding:"2rem",placement:"center",hero:{mode:"viewport-minimum",viewport:"small",percent:55,floor:"16rem",cap:"64rem",padding:"0rem"}};
const registry=defineDesignRegistry({schema:"kanbien.runtime-design-registry/v1",productId:"example",defaultDesign:"one",designs:[{id:"one",label:"One"}]}),definition=defineRuntimePageLayout({schema:"kanbien.runtime-page-layout/v1",productId:"example",designId:"one",direction:"neutral",variant:"campaign",policy});
test('narrow page cards cap selected padding with shared spacing at the shared breakpoint',()=>{
 const css=pageLayoutStyles();assert.ok(css.includes('@container ds-grid (max-width:'+layoutBreakpoints.xs+'rem)'));assert.ok(css.includes('padding:min(var(--ds-page-card-padding),var(--ds-spacing-content-gap))'));
});
test("page literal maps closed dimensions to existing layout variables and content-growing hero",()=>{
 const raw=JSON.parse(JSON.stringify(policy)),checked=validatePageLayout(raw);raw.hero.percent=10;assert.equal(checked.hero.percent,55);assert.ok(Object.isFrozen(checked.hero));
 const vars=pageLayoutVariables(checked);assert.equal(vars["--ds-container-padding-inline"],"2rem");assert.equal(vars["--ds-container-maximum-reading"],"40rem");assert.equal(vars["--ds-page-hero-minimum"],"clamp(16rem, 55svh, 64rem)");
});
test("page policy rejects arbitrary CSS, unsafe units, shape and cross-field constraints safely",()=>{
 for(const bad of[null,[],{...policy,extra:true},{...policy,schema:"v2"},{...policy,gutter:"SENSITIVE_CANARY"},{...policy,gutter:"20px"},{...policy,cardPadding:"9rem"},{...policy,readingMax:"31rem"},{...policy,wideMax:"121rem"},{...policy,sectionSpace:"1rem"},{...policy,placement:"right"},{...policy,hero:{...policy.hero,mode:"fixed"}},{...policy,hero:{...policy.hero,viewport:"dynamic"}},{...policy,hero:{...policy.hero,percent:101}},{...policy,hero:{...policy.hero,floor:"70rem"}},Object.assign(Object.create({bad:true}),policy)])assert.throws(()=>validatePageLayout(bad),e=>e instanceof LayoutInputError&&e.message==="layout.page");
});
test("selected scope uses shared sections/cards and rejects identity or style bypasses",()=>{
 const html=renderToStaticMarkup(<DesignProvider registry={registry}><PageLayoutScope definition={definition}><PageSection variant="hero"><h1>Same content</h1></PageSection><PageSection width="reading"><PageCard>Readable body</PageCard></PageSection></PageLayoutScope></DesignProvider>);
 assert.match(html,/data-ds-layout-direction="neutral"/);assert.match(html,/data-page-section="hero"/);assert.match(html,/data-placement="center"/);assert.match(html,/--ds-page-section-space:4rem/);
 for(const bad of[{...definition,productId:"other"},{...definition,designId:"two"},{...definition,extra:true}])assert.throws(()=>renderToStaticMarkup(<DesignProvider registry={registry}><PageLayoutScope definition={bad}>Body</PageLayoutScope></DesignProvider>),LayoutInputError);
 assert.throws(()=>renderToStaticMarkup(<PageSection>Missing scope</PageSection>),LayoutInputError);
 assert.throws(()=>renderToStaticMarkup(<DesignProvider registry={registry}><PageLayoutScope definition={definition} {...{style:{padding:1}} as any}/></DesignProvider>),LayoutInputError);
 assert.throws(()=>renderToStaticMarkup(<DesignProvider registry={registry}><PageLayoutScope definition={definition}><PageSection {...{style:{padding:1}} as any}/></PageLayoutScope></DesignProvider>),LayoutInputError);
});

test("hero text alignment is explicit, closed and independent of centered container placement",()=>{
 const render=(textAlign?:"start"|"center"|"end"|"left"|"right")=>renderToStaticMarkup(<DesignProvider registry={registry}><PageLayoutScope definition={definition}><PageSection variant="hero" textAlign={textAlign}><h1>Same content</h1></PageSection></PageLayoutScope></DesignProvider>);
 assert.match(render(),/data-page-text-align="start"/);assert.match(render(),/data-placement="center"/);
 for(const alignment of["start","center","end","left","right"] as const)assert.match(render(alignment),new RegExp('data-page-text-align="'+alignment+'"'));
 assert.throws(()=>render("justify" as any),e=>e instanceof LayoutInputError&&e.message==="layout.page");
 const normal=renderToStaticMarkup(<DesignProvider registry={registry}><PageLayoutScope definition={definition}><PageSection>Normal section</PageSection></PageLayoutScope></DesignProvider>);assert.doesNotMatch(normal,/data-page-text-align/);
});

test("story composition keeps reading content inside a common frame and remains opt-in",()=>{
 const render=(composition?:"story")=>renderToStaticMarkup(<DesignProvider registry={registry}><PageLayoutScope definition={definition} composition={composition}><PageSection variant="intro" width="reading"><h2>A section, not a second title</h2></PageSection><PageSection variant="closing">End</PageSection></PageLayoutScope></DesignProvider>);
 const story=render("story");assert.match(story,/data-page-composition="story"/);assert.match(story,/data-width="wide"/);assert.match(story,/data-page-width="reading"/);assert.match(story,/data-page-section="intro"/);assert.match(story,/data-page-section="closing"/);assert.match(render(),/data-width="reading"/);assert.doesNotMatch(render(),/data-page-composition/);assert.throws(()=>render("unknown" as any),e=>e instanceof LayoutInputError&&e.message==="layout.page");
});
