import {colourRoles, type ColourRole} from './01.tokens/colour-roles.js';
import {LayoutInputError} from './validation.js';

export const actionColourStates = ['rest','hover','pressed','unavailable','processing'] as const;
export type ActionColourState = typeof actionColourStates[number];
export const actionColourParts = ['surface','text','border','inset'] as const;
export type ActionColourPart = typeof actionColourParts[number];
export type ActionColourVariant = 'primary'|'secondary'|'quiet';
type PartColours = Readonly<Partial<Record<ActionColourPart,ColourRole>>>;
type VariantColours = Readonly<Partial<Record<ActionColourVariant,PartColours>>>;
export type ActionColours = Readonly<Partial<Record<ActionColourState,VariantColours>>>;
export type ActionColourTokenName = `--ds-action-colour-${ActionColourState}-${ActionColourVariant}-${ActionColourPart}`;

/** Only semantic role references; raw colours and arbitrary CSS never enter here. */
export function validateActionColours(raw:unknown):ActionColours {
  const fail=():never=>{throw new LayoutInputError('actions.policy');};
  const record=(value:unknown,keys:readonly string[])=>{
    if(!value||typeof value!=='object'||![Object.prototype,null].includes(Object.getPrototypeOf(value)))return fail();
    const r=value as Record<string,unknown>;
    if(Object.keys(r).some(k=>!keys.includes(k)))return fail();
    return r;
  };
  const source=record(raw,actionColourStates);
  const result:Record<string,unknown>={};
  for(const [state,variants] of Object.entries(source)){
    const checked:Record<string,unknown>={};
    for(const [variant,parts] of Object.entries(record(variants,['primary','secondary','quiet']))){
      const values=record(parts,actionColourParts);
      if(Object.values(values).some(v=>!colourRoles.includes(v as ColourRole)))return fail();
      checked[variant]=Object.freeze({...values});
    }
    result[state]=Object.freeze(checked);
  }
  return Object.freeze(result) as ActionColours;
}

export function actionColourVariables(colours:ActionColours|undefined):Readonly<Record<ActionColourTokenName,string>> {
  const checked=colours===undefined?{}:validateActionColours(colours);
  const vars={} as Record<ActionColourTokenName,string>;
  for(const state of actionColourStates)for(const variant of ['primary','secondary','quiet'] as const)for(const part of actionColourParts){
    const role=checked[state]?.[variant]?.[part];
    // Guaranteed-invalid defaults restore CSS fallbacks and isolate nested scopes.
    vars[`--ds-action-colour-${state}-${variant}-${part}`]=role?`var(--ds-colour-${role.replaceAll('.','-')})`:'initial';
  }
  return Object.freeze(vars);
}
