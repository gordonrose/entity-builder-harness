import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {renderToStaticMarkup} from 'react-dom/server';
import {DesignSettingsScope,useDesignSettings} from '../04.providers/DesignSettingsScope.js';
import {validateSettingsAppearance,type DesignSettings} from '../contracts.js';

const settings=validateSettingsAppearance(JSON.parse(readFileSync(new URL('../../../products/design-system-catalogue/design/design-one.settings.json',import.meta.url),'utf8')));
type Scope=ReturnType<typeof useDesignSettings>;
function capture(props:{settings:DesignSettings|null;fonts?:Readonly<Record<string,string>>;revision?:number;origin?:'product'|'preset'}){
 const seen:Scope[]=[];
 function Probe(){seen.push(useDesignSettings());return null;}
 renderToStaticMarkup(<DesignSettingsScope {...props}><Probe/></DesignSettingsScope>);
 assert.equal(seen.length,1);return seen[0]!;
}

test('omitted fonts reuse one immutable empty default without sharing caller-supplied maps',()=>{
 const first=capture({settings}),second=capture({settings});
 assert.ok(first&&second);assert.equal(first.fonts,second.fonts);assert.ok(Object.isFrozen(first.fonts));assert.deepEqual(first.fonts,{});
 const supplied=Object.freeze({'Example Font':'"preset-example-font-1"'}),explicit=capture({settings,fonts:supplied});
 assert.ok(explicit);assert.equal(explicit.fonts,supplied);assert.notEqual(explicit.fonts,first.fonts);
});

test('scope keeps supplied revision and origin and validates replaced settings',()=>{
 const next=capture({settings:{...settings,name:'Replacement'},revision:4,origin:'product'});
 assert.ok(next);assert.equal(next.settings.name,'Replacement');assert.equal(next.revision,4);assert.equal(next.origin,'product');
 const defaults=capture({settings});assert.ok(defaults);assert.equal(defaults.revision,0);assert.equal(defaults.origin,'preset');
 assert.throws(()=>capture({settings:{...settings,actions:{...settings.actions,radius:'url(PRIVATE_CANARY)'}}}),error=>{
  assert.ok(error instanceof Error);assert.doesNotMatch(error.message,/PRIVATE_CANARY/);return true;
 });
});

test('null settings retain the existing explicit boundary',()=>{
 assert.equal(capture({settings:null}),null);
});
