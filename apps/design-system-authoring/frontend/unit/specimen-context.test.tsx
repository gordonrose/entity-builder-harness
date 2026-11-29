import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import {readSpecimenContext} from '../src/specimens/specimen-context';
const settings=JSON.parse(readFileSync(new URL('../../../../products/design-system-catalogue/design/design-one.settings.json',import.meta.url),'utf8'));
const message={type:'kanbien.specimen-context/v1',kind:'region',version:2,design:'design-one',theme:'dark',settings,parameters:{template:'hero-half-screen'}};

test('preview messages preserve checked settings/theme/version and reject invalid identities',()=>{
 const checked=readSpecimenContext(message,'region',['design-one']);assert.ok(checked);
 assert.equal(checked.theme,'dark');assert.equal(checked.version,2);assert.deepEqual(checked.settings,settings);
 for(const patch of [{kind:'shell'},{version:0},{version:1.5},{theme:'private-canary'},{design:'unknown'},{settings:null},{extra:true}])
  assert.equal(readSpecimenContext({...message,...patch},'region',['design-one']),null);
 for(const value of [null,[],42,'private-canary'])assert.equal(readSpecimenContext(value,'region',['design-one']),null);
});
