import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {renderToStaticMarkup} from 'react-dom/server';
import {Box,Flex,Grid,GridItem,Container,Section,LayoutPrimitivesScope,DesignProvider,DesignSettingsScope,defineDesignRegistry,defaultLayoutPrimitivesPolicy,layoutPrimitivesVariables,validateLayoutPrimitives,layoutPropVariables,layoutBreakpoints,layoutPropNames} from '../index.js';
import {layoutPrimitiveStyles} from '../02.resolvers/layoutPrimitiveStyles.js';
import {spacingRoleVariable,spacingScaleVariables,spacingValueCSS} from '../spacing.js';
import {spaceAllocationVariables,resolveSpaceAllocation,initialAllocationSlot,measuredPixels,type SpaceAllocationPolicy} from '@kanbien/design-system-contracts/foundations';
import {actionFocusGeometry} from '../action-policy.js';
import {layoutPrimitiveStyles as contractLayoutStyles,layoutStyleRequirements} from '@kanbien/design-system-contracts/design/layout-styles';
test('layout build helper consumes the contract without copying fixed layout requirements',()=>{
 assert.equal(layoutPrimitiveStyles,contractLayoutStyles);
 assert.ok(Object.isFrozen(layoutStyleRequirements));
 assert.equal(layoutStyleRequirements.gapCapacity,48);
 assert.match(layoutPrimitiveStyles(),/column-gap:min\([^\n]+calc\(100cqi \/ 48\)\)/);
 assert.ok(layoutPrimitiveStyles().includes('box-sizing:'+layoutStyleRequirements.boxSizing));
});
test('allocation clearance follows action geometry without changing the slice budget',()=>{
 const policy:SpaceAllocationPolicy={schema:'kanbien.space-allocation/v1',axis:'inline',unit:'control',gap:0,slots:[
  {id:'empty',kind:'empty',preferred:22,minimum:0,priority:0},
  {id:'save',kind:'content',preferred:1,minimum:1,priority:1,control:'square'},
  {id:'publish',kind:'content',preferred:1,minimum:1,priority:1,control:'fill'},
 ]};
 const initial=initialAllocationSlot(policy.slots[1]!);assert.deepEqual(initial,{id:'save',span:1,mode:'full',size:0});assert.ok(Object.isFrozen(initial));
 assert.equal(measuredPixels(0),'0px');assert.equal(measuredPixels(12.5),'12.5px');
 for(const axis of ['inline','block'] as const){
  const vars=spaceAllocationVariables({...policy,axis});
  assert.equal(vars['--ds-allocation-padding-inline'],actionFocusGeometry.width+actionFocusGeometry.offset+'px');
  for(const edge of [vars['--ds-allocation-padding-block-start'],vars['--ds-allocation-padding-block-end']]){
   assert.ok(edge.includes('var(--ds-action-hover-offset,0px)'));
   assert.ok(edge.includes('var(--ds-action-pressed-offset,0px)'));
  }
  assert.equal(vars['--ds-allocation-justify'],'safe flex-end');
  assert.equal(vars['--ds-allocation-overflow'],'auto');
  assert.equal(resolveSpaceAllocation({...policy,axis},{available:72,unit:36,gap:0}).phase,'empty');
  assert.equal(resolveSpaceAllocation({...policy,axis},{available:71,unit:36,gap:0}).phase,'overflow');
 }
});
const registry=defineDesignRegistry({schema:'kanbien.runtime-design-registry/v1',productId:'sample-product',defaultDesign:'sample',designs:[{id:'sample',label:'Sample'}]});
test('spacing fallbacks, generated defaults and runtime scopes share one scale',()=>{
 const scale=spacingScaleVariables(),runtime=layoutPrimitivesVariables(defaultLayoutPrimitivesPolicy),css=layoutPrimitiveStyles();
 for(let i=0;i<=9;i++){assert.equal(runtime['--ds-space-'+i],scale['--ds-space-'+i]);assert.ok(css.includes('--ds-space-'+i+':'+scale['--ds-space-'+i]+';'));assert.equal(spacingValueCSS(i as 0),'var(--ds-space-'+i+','+scale['--ds-space-'+i]+')');}
});
test('semantic spacing is closed responsive detached and scoped without changing legacy policies',()=>{
 const raw={...defaultLayoutPrimitivesPolicy,roles:{surfaceInset:{initial:3 as const,md:6 as const},contentGap:2 as const}},p=validateLayoutPrimitives(raw);
 raw.roles.surfaceInset.md=9 as any;
 assert.equal((p.roles!.surfaceInset as {md:number}).md,6);assert.ok(Object.isFrozen(p.roles!.surfaceInset));
 assert.deepEqual(validateLayoutPrimitives(defaultLayoutPrimitivesPolicy),defaultLayoutPrimitivesPolicy);
 const v=layoutPrimitivesVariables(p);assert.equal(v['--ds-spacing-surface-inset-md'],'var(--ds-space-6,2rem)');
 assert.equal(v['--ds-spacing-surface-inset-xxl'],v['--ds-spacing-surface-inset-md']);
 assert.equal(v['--ds-spacing-caption-gap-md'],'var(--ds-space-2,0.5rem)');
 assert.equal(layoutPrimitivesVariables({...defaultLayoutPrimitivesPolicy,roles:{surfaceInset:2}})['--ds-spacing-surface-inset-md'],'var(--ds-space-2,0.5rem)');
 const refs=layoutPropVariables({gap:'contentGap',paddingInline:{initial:'surfaceInset',md:6}});
 assert.equal(refs['--ds-l-gap-initial'],'var(--ds-spacing-content-gap,var(--ds-space-4,1rem))');
 assert.equal(refs['--ds-l-padding-inline-md'],'var(--ds-space-6,2rem)');
 for(const roles of [null,undefined,[],{unknown:2},{contentGap:undefined},{contentGap:-1},{contentGap:10},{contentGap:NaN},{contentGap:'surfaceInset'},{contentGap:{md:2}},{contentGap:{initial:2,mobile:3}},{contentGap:{initial:2,md:undefined}},Object.create({contentGap:1})])assert.throws(()=>validateLayoutPrimitives({...defaultLayoutPrimitivesPolicy,roles}),/^LayoutInputError: layout.primitives$/);
 assert.throws(()=>layoutPropVariables({padding:'PRIVATE_CANARY'}),/^LayoutInputError: layout.primitives$/);
 assert.throws(()=>spacingRoleVariable('PRIVATE_CANARY' as any),/^LayoutInputError: layout.primitives$/);
 const html=renderToStaticMarkup(<LayoutPrimitivesScope policy={p}><Flex gap="contentGap"><Box padding="surfaceInset">One</Box></Flex><LayoutPrimitivesScope policy={defaultLayoutPrimitivesPolicy}><Box padding="surfaceInset">Two</Box></LayoutPrimitivesScope></LayoutPrimitivesScope>);
 assert.match(html,/--ds-spacing-surface-inset-md:var\(--ds-space-6,2rem\)/);assert.match(html,/--ds-spacing-surface-inset-md:var\(--ds-space-5,1.5rem\)/);assert.match(html,/One.*Two/);
});
test('layout policy is closed, finite, detached and deterministic',()=>{
 const input={...defaultLayoutPrimitivesPolicy,spaceUnit:.375,scaling:1.1},checked=validateLayoutPrimitives(input);input.spaceUnit=.5;
 assert.equal(checked.spaceUnit,.375);assert.ok(Object.isFrozen(checked));
 assert.equal(layoutPrimitivesVariables(checked)['--ds-space-4'],'1.65rem');
 assert.deepEqual(layoutPrimitivesVariables(checked),layoutPrimitivesVariables(checked));
 for(const bad of [null,[],{...checked,extra:true},{...checked,schema:'wrong'},{...checked,spaceUnit:NaN},{...checked,spaceUnit:.01},{...checked,scaling:Infinity},{...checked,scaling:1.3},Object.create({schema:'bad'})])assert.throws(()=>validateLayoutPrimitives(bad),/^LayoutInputError: layout.primitives$/);
});
test('responsive values require an initial value and reject unsafe or unsupported CSS',()=>{
 const vars=layoutPropVariables({paddingInlineStart:{initial:2,md:5,xxl:7},columns:{initial:1,md:3},maxInlineSize:'reading',minBlockSize:'75dvh'});
 assert.equal(vars['--ds-l-padding-inline-start-md'],'var(--ds-space-5,1.5rem)');
 assert.equal(vars['--ds-l-columns-md'],'repeat(3, minmax(0, 1fr))');
 assert.equal(vars['--ds-l-max-inline-size-initial'],'var(--ds-layout-container-reading-max)');
 for(const bad of [{padding:{md:2}},{padding:{initial:1,tablet:2}},{padding:undefined},{padding:NaN},{padding:10},{columns:0},{columns:25},{gap:-1},{direction:'row-reverse'},{position:'absolute'},{inlineSize:'calc(100% + 1px)'},{inlineSize:'500rem'},{blockSize:'101dvh'},{inlineSize:'-1px'},{unknown:'SENSITIVE_CANARY'}])assert.throws(()=>layoutPropVariables(bad),e=>e instanceof Error&&e.message==='layout.primitives'&&!e.message.includes('SENSITIVE_CANARY'));
});
test('native layout primitives preserve content and logical props without leaking React props into DOM',()=>{
 const html=renderToStaticMarkup(<LayoutPrimitivesScope><Container maxInlineSize="reading"><Section aria-label="Chapter"><Flex direction={{initial:'column',md:'row'}} gap={3}><Box paddingInlineStart={4}>First</Box><Box>Second</Box></Flex><Grid><GridItem span={{initial:24,md:12}}>Third</GridItem></Grid></Section></Container></LayoutPrimitivesScope>);
 assert.match(html,/<section[^>]+aria-label="Chapter"/);assert.match(html,/--ds-l-direction-md:row/);assert.match(html,/--ds-l-span-md:span 12/);
 assert.match(html,/First.*Second.*Third/);assert.doesNotMatch(html,/paddingInlineStart=|maxInlineSize=|direction="/);
 assert.throws(()=>renderToStaticMarkup(<Box {...({style:{color:'red'}} as any)}/>),/layout.primitives/);
 assert.throws(()=>renderToStaticMarkup(<Grid composition="two" columns={2}><GridItem/><GridItem/></Grid>),/layout.primitives/);
});
test('nested scopes inherit or explicitly override the selected spacing policy',()=>{
 const policy={...defaultLayoutPrimitivesPolicy,spaceUnit:.5};
 const html=renderToStaticMarkup(<LayoutPrimitivesScope policy={policy}><DesignProvider registry={registry}><LayoutPrimitivesScope><Box padding={4}/></LayoutPrimitivesScope><LayoutPrimitivesScope policy={defaultLayoutPrimitivesPolicy}><Box padding={4}/></LayoutPrimitivesScope></DesignProvider></LayoutPrimitivesScope>);
 assert.equal((html.match(/--ds-space-4:2rem/g)??[]).length,3);
 assert.match(html,/--ds-space-4:1rem/);
});
test('responsive stylesheet is generated from the public prop and breakpoint maps',()=>{
 const css=layoutPrimitiveStyles();assert.equal(readFileSync(new URL('../03.foundations/layout-primitives.css',import.meta.url),'utf8'),css);
 for(const [point,min]of Object.entries(layoutBreakpoints))if(point!=='initial')assert.ok(css.includes('@media(min-width:'+min+'rem)'));
 for(const prop of layoutPropNames)assert.ok(css.includes('[data-ds-layout~="'+prop+'"]'));
 assert.match(css,/--ds-l-padding-initial:initial/);assert.doesNotMatch(css,/font-family|#[0-9a-f]{6}|design-one/);
});
