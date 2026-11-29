import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {renderToStaticMarkup} from 'react-dom/server';
import {resolveRuntimeColours,contrastRatio,colourRoles,type ColourRole,type HexColour} from '../colour/index.js';
import {ColourScope} from '../04.providers/ColourScope.js';
import {resolveActionInteraction, actionProcessingTypes} from '../index.js';
import {ActionsScope, ActionTarget, Button, IconButton, Link, defaultActionPolicy, actionHoverTypes, validateActions, actionVariables, compileActions, LayoutInputError} from '../index.js';
import {actionFocusGeometry,actionFocusVariables} from '../action-policy.js';
import {actionVariables as contractActionVariables,compileActions as contractCompileActions} from '@kanbien/design-system-contracts/design/actions';
import {actionStyles,actionStyleSchema} from '@kanbien/design-system-contracts/design/action-styles';

test('action targets preserve child controls and can attach to their existing container',()=>{
 let calls=0;
 const html=renderToStaticMarkup(<ActionTarget label="Inspect disabled field" onActivate={()=>calls++}><input disabled defaultValue="Unchanged"/></ActionTarget>);
 assert.match(html,/<div class="ds-action-target__content"><input/);
 assert.doesNotMatch(html,/inert|aria-hidden/);
 assert.match(html,/<button[^>]*aria-label="Inspect disabled field"[^>]*type="button"/);
 assert.doesNotMatch(html,/<button[^>]*>[\s\S]*<input/);
 assert.equal(calls,0);
 const container=renderToStaticMarkup(<ActionTarget asChild label="Edit sample" onActivate={()=>{}}><section className="sample"><h2>Sample</h2><input defaultValue="Editable"/></section></ActionTarget>);
 assert.match(container,/^<section class="sample ds-action-target">/);
 assert.match(container,/<input value="Editable"/);
 assert.doesNotMatch(container,/<button[^>]*>[\s\S]*<input/);
 for(const child of ['text',<></>])assert.throws(()=>renderToStaticMarkup(<ActionTarget asChild label="Safe" onActivate={()=>{}}>{child}</ActionTarget>),error=>error instanceof LayoutInputError&&error.message==='actions.props');
 const disabled=renderToStaticMarkup(<ActionTarget disabled label="Unavailable action" onActivate={()=>calls++}><span>Sample</span></ActionTarget>);
 assert.match(disabled,/<button[^>]*disabled=""/);
 for(const label of ['', ' ',null,42])assert.throws(()=>renderToStaticMarkup(<ActionTarget label={label as string} onActivate={()=>{}}>Sample</ActionTarget>),error=>error instanceof LayoutInputError&&error.message==='actions.label');
 assert.throws(()=>renderToStaticMarkup(<ActionTarget label="Safe" onActivate={null as any}>Sample</ActionTarget>),error=>error instanceof LayoutInputError&&error.message==='actions.props');
 assert.throws(()=>renderToStaticMarkup(<ActionTarget label="Safe" onActivate={()=>{}}>{null}</ActionTarget>),error=>error instanceof LayoutInputError&&error.message==='actions.props');
 assert.match(renderToStaticMarkup(<ActionTarget label="Safe" onActivate={()=>{}} {...({type:'submit'} as any)}>Sample</ActionTarget>),/type="button"/);
 assert.throws(()=>renderToStaticMarkup(<ActionTarget label="Safe" onActivate={()=>{}} {...({style:{color:'PRIVATE_CANARY'}} as any)}>Sample</ActionTarget>),error=>error instanceof LayoutInputError&&error.message==='actions.props');
});

test('the action renderer consumes the versioned fixed construction with policy token references',()=>{
  assert.equal(actionStyleSchema,'kanbien.action-construction/v1');
  const css=actionStyles();
  assert.equal(css,readFileSync(new URL('../06.patterns/actions/actions.css',import.meta.url),'utf8'));
  for(const name of ['--ds-action-height-small','--ds-action-height-medium','--ds-action-height-large','--ds-action-hover-shadow','--ds-action-processing-animation','--ds-action-focus-width']){
    assert.ok(css.includes('var('+name));
    assert.ok(Object.hasOwn(actionVariables(defaultActionPolicy),name)||Object.hasOwn(actionFocusVariables,name));
  }
});

test('runtime actions and product compilation consume the same contract construction',()=>{
  assert.equal(actionVariables,contractActionVariables);
  assert.equal(compileActions,contractCompileActions);
  assert.notEqual(actionVariables(defaultActionPolicy)['--ds-action-height-small'],actionVariables({...defaultActionPolicy,density:'compact'})['--ds-action-height-small']);
});

test('native actions use the same mandatory focus geometry with and without a scope',()=>{
  assert.equal(actionFocusVariables['--ds-action-focus-width'],actionFocusGeometry.width+'px');
  assert.equal(actionFocusVariables['--ds-action-focus-offset'],actionFocusGeometry.offset+'px');
  for(const content of [<Button>Save</Button>,<Link href="/">Home</Link>,<ActionsScope><Button>Scoped</Button></ActionsScope>]){
    const html=renderToStaticMarkup(content);
    for(const [name,value] of Object.entries(actionFocusVariables))assert.ok(html.includes(name+':'+value));
  }
});

test('action paint pairs the actual state surface with readable theme text without mutating the preset',()=>{
  const template=JSON.parse(readFileSync(new URL('../../../products/design-system-catalogue/design/design-one.settings.json',import.meta.url),'utf8'));
  const before=JSON.stringify(template);
  for(const theme of ['light','dark','desert'] as const){
    const roles=resolveRuntimeColours(template.colours,theme).roles;
    const read=(value:string,vars:Readonly<Record<string,string>>):string=>{
      const match=/^var\((--[\w-]+)(?:,(.*))?\)$/.exec(value);
      if(!match)return value==='transparent'?roles['surface.page']:value;
      const key=colourRoles.find(k=>'--ds-colour-'+k.replaceAll('.','-')===match[1]);
      return read(key?roles[key]:vars[match[1]!]??match[2]!,vars);
    };
    for(const policy of [template.actions,validateActions({...defaultActionPolicy,colours:Object.fromEntries(['rest','hover','pressed','unavailable','processing'].map(state=>[state,Object.fromEntries(['primary','secondary','quiet'].map(variant=>[variant,{surface:'surface.section',text:'surface.page'}]))]))})]){
      const vars=actionVariables(policy,roles);
      assert.deepEqual(vars,actionVariables(policy,roles));
      assert.equal(compileActions(policy,roles),Object.entries(vars).map(([k,v])=>`${k}:${v};`).join(''));
      for(const state of ['rest','hover','pressed','unavailable','processing']as const)for(const variant of ['primary','secondary','quiet']as const){
        const ink=read(vars[`--ds-action-paint-${state}-${variant}-text`],vars),surface=read(vars[`--ds-action-paint-${state}-${variant}-surface`],vars);
        assert.ok(contrastRatio(ink,surface)>=4.5,`${theme}/${state}/${variant}: ${ink} on ${surface}`);
      }
      assert.deepEqual(Object.keys(vars),Object.keys(actionVariables(defaultActionPolicy)));
    }
    const compatible=validateActions({...defaultActionPolicy,colours:{rest:{primary:{surface:'surface.page',text:'text.primary'}}}});
    assert.equal(actionVariables(compatible,roles)['--ds-action-paint-rest-primary-text'],'var(--ds-colour-text-primary)');
    const html=renderToStaticMarkup(<ColourScope definition={template.colours} theme={theme}><ActionsScope policy={template.actions}><ActionsScope policy={compatible}/></ActionsScope></ColourScope>);
    assert.ok(html.includes('--ds-action-paint-rest-primary-text:'+actionVariables(template.actions,roles)['--ds-action-paint-rest-primary-text']));
    assert.ok(html.includes('--ds-action-paint-rest-primary-text:var(--ds-colour-text-primary)'));
  }
  assert.equal(JSON.stringify(template),before);
});
test('action theme input is closed and safe, and unresolved compilers retain semantic references',()=>{
  const roles={}as Record<ColourRole,HexColour>;
  for(const key of colourRoles)roles[key]='#FFFFFF';
  for(const invalid of [null,{},[],{...roles,extra:'#FFFFFF'},{...roles,'surface.page':'PRIVATE_CANARY'}])assert.throws(()=>actionVariables(defaultActionPolicy,invalid as any),e=>e instanceof Error&&e.message==='Invalid colour configuration.');
  const vars=actionVariables({...defaultActionPolicy,colours:{rest:{primary:{text:'surface.page',surface:'surface.section'}}}});
  assert.equal(vars['--ds-action-paint-rest-primary-text'],'var(--ds-colour-surface-page)');
  assert.equal(vars['--ds-action-paint-rest-primary-surface'],'var(--ds-colour-surface-section)');
});

test('action policies are closed, bounded, detached and deterministic', () => {
  const raw = {...defaultActionPolicy};
  const validated = validateActions(raw); raw.radius = '1rem';
  assert.equal(validated.radius, '0.5rem'); assert.ok(Object.isFrozen(validated));
  assert.deepEqual(actionVariables(validated), actionVariables({...defaultActionPolicy}));
  assert.equal(compileActions(validated), Object.entries(actionVariables(validated)).map(([k,v]) => `${k}:${v};`).join(''));
  assert.equal(actionVariables({...defaultActionPolicy, density:'compact'})['--ds-action-height-small'], '2rem');
  for (const invalid of [null, {}, {...defaultActionPolicy, radius:'calc(1rem)'}, {...defaultActionPolicy, radius:'3rem'},
    {...defaultActionPolicy, borderWidth:'0rem'}, {...defaultActionPolicy, density:'tiny'}, {...defaultActionPolicy, injected:'PRIVATE_CANARY'}]) {
    assert.throws(() => validateActions(invalid), e => e instanceof LayoutInputError && e.message === 'actions.policy');
  }
});
test('action colours reference only design roles and isolate complete nested maps',()=>{
  const raw={...defaultActionPolicy,colours:{rest:{primary:{surface:'accent.background',text:'accent.foreground',border:'border.control'}},pressed:{secondary:{surface:'banner.background'}}}};
  const p=validateActions(raw);raw.colours.rest.primary.surface='surface.page';
  assert.equal(p.colours?.rest?.primary?.surface,'accent.background');
  assert.ok(Object.isFrozen(p.colours?.rest?.primary));
  const vars=actionVariables(p),defaults=actionVariables(defaultActionPolicy);
  assert.equal(vars['--ds-action-colour-rest-primary-surface'],'var(--ds-colour-accent-background)');
  assert.equal(vars['--ds-action-colour-pressed-secondary-surface'],'var(--ds-colour-banner-background)');
  assert.equal(defaults['--ds-action-colour-rest-primary-surface'],'initial');
  assert.equal(Object.keys(vars).filter(k=>k.startsWith('--ds-action-colour-')).length,60);
  assert.deepEqual(Object.keys(vars),Object.keys(defaults));
  assert.deepEqual(vars,actionVariables(p));
  for(const colours of [undefined,null,[],{selected:{}},{rest:{unknown:{}}},{rest:{primary:{color:'text.primary'}}},{rest:{primary:{surface:'#fff'}}},{rest:{primary:{text:'var(--injected)'}}},{hover:{primary:undefined}},{rest:{primary:{border:undefined}}}])
    assert.throws(()=>validateActions({...defaultActionPolicy,colours}),e=>e instanceof LayoutInputError&&e.message==='actions.policy');
});
test('default inset edge is optional, bounded and isolated by complete scope variables',()=>{
  assert.equal(validateActions(defaultActionPolicy).restInset,undefined);
  for(const restInset of [0,.5,2,4]){
    const p=validateActions({...defaultActionPolicy,restInset});
    assert.equal(p.restInset,restInset);
    assert.equal(actionVariables(p)['--ds-action-rest-inset-width'],`${restInset}px`);
    assert.match(compileActions(p),new RegExp('--ds-action-rest-inset-width:'+restInset+'px;'));
    assert.deepEqual(Object.keys(actionVariables(p)),Object.keys(actionVariables(defaultActionPolicy)));
  }
  for(const restInset of [undefined,null,NaN,Infinity,-1,4.5,'2px',true])assert.throws(()=>validateActions({...defaultActionPolicy,restInset}),/actions.policy/);
  const html=renderToStaticMarkup(<ActionsScope policy={{...defaultActionPolicy,restInset:3}}><ActionsScope/></ActionsScope>);
  assert.match(html,/--ds-action-rest-inset-width:3px/);assert.match(html,/--ds-action-rest-inset-width:0px/);
});
test('all indicators retain complete deterministic variables and animated/static choices',()=>{
  for(const processing of actionProcessingTypes){
    const policy={...defaultActionPolicy,processing};
    const vars=actionVariables(policy);
    assert.deepEqual(Object.keys(vars),Object.keys(actionVariables(defaultActionPolicy)));
    assert.deepEqual(vars,actionVariables(policy));
    const staticVars=actionVariables({...policy,processingDetails:{size:1.5,duration:2,animated:false,outline:2}});
    assert.equal(staticVars['--ds-action-indicator-animation'],'none');
    assert.equal(staticVars['--ds-action-processing-animation'],'none');
    const html=renderToStaticMarkup(<ActionsScope policy={policy}><IconButton loading aria-label="Save">+</IconButton></ActionsScope>);
    assert.match(html,/class="ds-action-indicator" aria-hidden="true"/);assert.match(html,/aria-label="Save"/);
  }
});
test('inset edge colours are semantic, independent and reset in nested scopes',()=>{
  const policy=validateActions({...defaultActionPolicy,colours:{rest:{primary:{inset:'border.control'}},pressed:{primary:{inset:'accent.background',text:'banner.foreground',border:'border.control'}}}});
  const vars=actionVariables(policy),defaults=actionVariables(defaultActionPolicy);
  assert.equal(vars['--ds-action-colour-rest-primary-inset'],'var(--ds-colour-border-control)');
  assert.equal(defaults['--ds-action-colour-rest-primary-inset'],'initial');
  assert.equal(vars['--ds-action-colour-rest-secondary-inset'],'initial');
  assert.equal(vars['--ds-action-colour-pressed-primary-inset'],'var(--ds-colour-accent-background)');
  assert.equal(vars['--ds-action-colour-pressed-primary-text'],'var(--ds-colour-banner-foreground)');
  assert.equal(vars['--ds-action-colour-pressed-secondary-inset'],'initial');
  assert.equal(defaults['--ds-action-colour-pressed-primary-inset'],'initial');
  assert.equal(vars['--ds-action-pressed-inset-width'],'2px');
  assert.equal(vars['--ds-action-pressed-hard-shadow-depth'],'0px');
  assert.equal(actionVariables({...defaultActionPolicy,pressed:'none',hover:'outline',colours:{hover:{primary:{inset:'border.control'}}}})['--ds-action-colour-pressed-primary-inset'],'var(--ds-colour-border-control)');
  for(const state of ['rest','pressed'])for(const inset of ['#ff0000','var(--injected)',undefined,null])assert.throws(()=>validateActions({...defaultActionPolicy,colours:{[state]:{primary:{inset}}}}),/actions.policy/);
  const html=renderToStaticMarkup(<ActionsScope policy={policy}><ActionsScope/></ActionsScope>);
  assert.match(html,/--ds-action-colour-pressed-primary-inset:var\(--ds-colour-accent-background\)/);
  assert.match(html,/--ds-action-colour-pressed-primary-inset:initial/);
});
test('composable effects are bounded, detached and generate a complete independent map',()=>{
  const effects={colour:true,underline:2,outline:3,shadow:4,movement:-3};
  const raw={...defaultActionPolicy,hoverEffects:effects,pressedEffects:{...effects,movement:3},processingDetails:{size:1.5,duration:2,animated:false,outline:2},unavailableDetails:{border:'solid',width:4}};
  const validated=validateActions(raw); effects.outline=1;
  assert.equal(validated.hoverEffects?.outline,3); assert.ok(Object.isFrozen(validated.hoverEffects));
  const vars=actionVariables(validated);
  assert.equal(vars['--ds-action-hover-shadow'],'inset 0 0 0 3px currentColor,0 4px 0 currentColor');
  assert.equal(vars['--ds-action-hover-inset-width'],'3px');
  assert.equal(vars['--ds-action-hover-hard-shadow-depth'],'4px');
  assert.equal(vars['--ds-action-pressed-offset'],'3px');
  assert.equal(vars['--ds-action-processing-animation'],'none');
  assert.equal(vars['--ds-action-unavailable-border-width'],'4px');
  assert.deepEqual(Object.keys(vars),Object.keys(actionVariables(defaultActionPolicy)));
  assert.deepEqual(vars,actionVariables(validated));
  assert.deepEqual(resolveActionInteraction(validated,'hover'),validated.hoverEffects);
  assert.equal(resolveActionInteraction({...defaultActionPolicy,hover:'lift'},'hover').movement,-2);
  assert.equal(resolveActionInteraction(defaultActionPolicy,'pressed').underline,1);
  for(const bad of [undefined,null,{}, {...effects,shadow:Infinity},{...effects,outline:5},{...effects,movement:-5},{...effects,colour:'yes'},{...effects,css:'PRIVATE_CANARY'}])
    assert.throws(()=>validateActions({...defaultActionPolicy,hoverEffects:bad}),e=>e instanceof LayoutInputError&&e.message==='actions.policy');
  for(const bad of [{size:2,duration:2,animated:true,outline:0},{size:1,duration:.1,animated:true,outline:0},{size:1,duration:1,animated:1,outline:0}])
    assert.throws(()=>validateActions({...defaultActionPolicy,processingDetails:bad}),/actions.policy/);
  for(const bad of [{border:'hidden',width:2},{border:'solid',width:0},{border:'solid',width:NaN}])
    assert.throws(()=>validateActions({...defaultActionPolicy,unavailableDetails:bad}),/actions.policy/);
  const html=renderToStaticMarkup(<ActionsScope policy={validated}><ActionsScope/></ActionsScope>);
  assert.match(html,/--ds-action-processing-scale:1.5/); assert.match(html,/--ds-action-processing-scale:1;/);
});
test('optional hover normalizes legacy policies and generates closed treatments', () => {
  const {hover: omitted, ...legacy} = defaultActionPolicy;
  assert.equal(validateActions(legacy).hover, 'standard');
  for (const hover of actionHoverTypes) {
    const vars = actionVariables({...legacy, hover});
    assert.equal(vars['--ds-action-hover-offset'], hover === 'lift' ? '-0.125rem' : '0rem');
    assert.equal(vars['--ds-action-hover-decoration'], ['standard','underline'].includes(hover) ? 'underline' : 'none');
    assert.equal(vars['--ds-action-hover-shadow'], hover === 'lift' ? '0 3px 0 currentColor' : hover === 'outline' ? 'inset 0 0 0 1px currentColor' : 'none');
    assert.equal(vars['--ds-action-hover-primary-background'].includes('primary-hover'), hover === 'standard');
  }
  for (const hover of ['arbitrary', null, undefined, 1]) {
    assert.throws(() => validateActions({...legacy, hover}), /actions.policy/);
  }
});
test('text icons are decorative, ordered and replaced by the spinner without losing the label', () => {
  const html = renderToStaticMarkup(<Button startIcon={<svg data-icon="start"/>} endIcon={<svg data-icon="end"/>}>Apply</Button>);
  assert.equal((html.match(/class="ds-action-icon" aria-hidden="true"/g) ?? []).length, 2);
  assert.ok(html.indexOf('data-icon="start"') < html.indexOf('Apply'));
  assert.ok(html.indexOf('Apply') < html.indexOf('data-icon="end"'));
  assert.doesNotMatch(html, /startIcon|endIcon/);
  const busy = renderToStaticMarkup(<Button loading startIcon={<svg data-icon="start"/>}>Apply</Button>);
  assert.match(busy, /ds-action-spinner/); assert.match(busy, /Apply/);
  assert.doesNotMatch(busy, /data-icon="start"/);
});
test('state appearance defaults are backwards compatible, closed and deterministic', () => {
  const legacy = {schema:'kanbien.actions/v1', radius:'0.5rem', borderWidth:'0.125rem', density:'comfortable'};
  assert.deepEqual(validateActions(legacy), defaultActionPolicy);
  for (const key of ['unavailable','processing','pressed']) {
    for (const value of [undefined,null,'PRIVATE_CANARY',1]) {
      assert.throws(()=>validateActions({...legacy,[key]:value}), e=>e instanceof LayoutInputError && e.message==='actions.policy');
    }
  }
  for (const unavailable of ['muted','outline','preserve']) for (const processing of ['spinner','dots','bar']) for (const pressed of ['inset','depress','colour','none']) {
    const policy = {...legacy,unavailable,processing,pressed};
    const vars = actionVariables(policy);
    assert.deepEqual(vars,actionVariables(policy));
    assert.deepEqual(Object.keys(vars),Object.keys(actionVariables(defaultActionPolicy)));
    assert.equal(vars['--ds-action-processing-width'],processing==='spinner'?'1em':processing==='dots'?'0.25em':'1.25em');
    assert.equal(vars['--ds-action-unavailable-border-style'],unavailable==='outline'?'dotted':'dashed');
    assert.equal(vars['--ds-action-pressed-offset'],pressed==='depress'?'0.125rem':pressed==='none'?'var(--ds-action-hover-offset)':'0rem');
  }
  const html = renderToStaticMarkup(<ActionsScope policy={{...defaultActionPolicy,processing:'dots',pressed:'depress',unavailable:'outline'}}><ActionsScope/></ActionsScope>);
  assert.match(html,/--ds-action-processing-width:0.25em/); assert.match(html,/--ds-action-processing-width:1em/);
  assert.match(html,/--ds-action-unavailable-border-style:dotted/); assert.match(html,/--ds-action-unavailable-border-style:dashed/);
});
test('button uses native semantics and safe default type, disabled and busy states', () => {
  assert.match(renderToStaticMarkup(<Button>Apply</Button>), /type="button"/);
  assert.match(renderToStaticMarkup(<Button type="submit">Submit</Button>), /type="submit"/);
  assert.match(renderToStaticMarkup(<Button disabled>Unavailable</Button>), /disabled=""/);
  const busy = renderToStaticMarkup(<Button loading>Save</Button>);
  assert.match(busy, /aria-busy="true"/); assert.match(busy, /aria-disabled="true"/);
  assert.doesNotMatch(busy, /\sdisabled=""/); assert.match(busy, /aria-hidden="true"/);
  assert.match(renderToStaticMarkup(<IconButton aria-label="Add idea">+</IconButton>), /aria-label="Add idea"/);
  assert.throws(() => renderToStaticMarkup(<IconButton aria-label=" ">+</IconButton>), /actions.label/);
  assert.throws(() => renderToStaticMarkup(<Button {...({variant:'arbitrary'} as any)}>Bad</Button>), /actions.props/);
  assert.throws(() => renderToStaticMarkup(<Button {...({style:{color:'red'}} as any)}>Bad</Button>), /actions.props/);
});
test('links remain anchors, require safe hrefs and protect new browsing contexts', () => {
  for (const href of ['#details','/controls','../next','https://example.org','mailto:hello@example.org','tel:+123']) {
    assert.match(renderToStaticMarkup(<Link href={href}>Read</Link>), /^<a /);
  }
  for (const href of ['', 'javascript:alert(1)', 'data:text/html,bad', 'java\nscript:alert(1)']) {
    assert.throws(() => renderToStaticMarkup(<Link href={href}>Read</Link>), /actions.href/);
  }
  const html = renderToStaticMarkup(<Link href="https://example.org" target="_blank" rel="external" variant="primary">Read</Link>);
  assert.match(html, /rel="external noopener noreferrer"/); assert.match(html, /ds-action--primary/); assert.doesNotMatch(html, /role="button"/);
});
test('nested scopes emit complete independent builder variables and reject style injection', () => {
  const html = renderToStaticMarkup(<ActionsScope policy={{...defaultActionPolicy, radius:'2rem', hover:'lift'}}><Button>Outer</Button><ActionsScope><Button>Inner</Button></ActionsScope></ActionsScope>);
  assert.match(html, /--ds-action-radius:2rem/); assert.match(html, /--ds-action-radius:0.5rem/);
  assert.equal((html.match(/--ds-action-height-medium:/g) ?? []).length, 2);
  assert.match(html, /--ds-action-hover-offset:-0.125rem/); assert.match(html, /--ds-action-hover-offset:0rem/);
  assert.throws(() => renderToStaticMarkup(<ActionsScope {...({style:{color:'red'}} as any)}/>), /actions.policy/);
});
