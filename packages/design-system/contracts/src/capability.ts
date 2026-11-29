/** Catalogue families, not token layers or claims that every family is migrated. */
export const capabilityFamilies=Object.freeze(['layout','surfaces-and-spaces','form-controls'] as const);
export type CapabilityFamily=typeof capabilityFamilies[number];

interface SettingDescription {
 readonly description:string;
 readonly required:boolean;
 /** Eligibility only: no variant persistence or override operation is implemented. */
 readonly variantOverride:boolean;
}
export type CapabilitySetting=SettingDescription&(
 |{readonly kind:'choice';readonly values:readonly (string|number|boolean)[]}
 |{readonly kind:'integer';readonly minimum:number;readonly maximum:number;readonly unit:string}
 |{readonly kind:'group';readonly settings:Readonly<Record<string,CapabilitySetting>>}
);
/** Static, serialisable discovery data. Owner validators remain authoritative. */
export interface CapabilityContract<Policy extends object> {
 readonly schema:'kanbien.component-capability/v1';
 readonly id:string;
 readonly version:number;
 readonly family:CapabilityFamily;
 readonly status:'pilot';
 readonly implementation:string;
 readonly policyOwner:string;
 readonly defaults:Readonly<Policy>;
 readonly settings:{readonly [Key in keyof Policy]-?:CapabilitySetting};
 readonly constraints:readonly {readonly id:string;readonly description:string}[];
 readonly invariants:readonly {readonly id:string;readonly description:string}[];
 readonly applicationInputs:readonly string[];
 readonly compatibilityInputs:readonly {readonly key:string;readonly treatment:string}[];
}

/** Detach/freeze descriptions without freezing their owners' arrays; no admission. */
export function freezeCapability<Value extends object>(value:Value):Readonly<Value>{
 const copy=Array.isArray(value)?value.map(nested=>nested&&typeof nested==='object'?freezeCapability(nested):nested):Object.fromEntries(Object.entries(value).map(([key,nested])=>[key,nested&&typeof nested==='object'?freezeCapability(nested):nested]));
 return Object.freeze(copy) as Readonly<Value>;
}
