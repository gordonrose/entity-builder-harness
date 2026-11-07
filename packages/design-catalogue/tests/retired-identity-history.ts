// Test-only projection of archived evidence. Never changes historical files or production input.
export function withoutRetiredIdentity(value:any):any {
  if(Array.isArray(value))return value.filter(item=>item!=="brand").map(withoutRetiredIdentity);
  if(!value||typeof value!=="object")return value;
  return Object.fromEntries(Object.entries(value).filter(([key])=>
    !["brand","brandWeight","brandSize","brandScope","brands"].includes(key)&&
    !key.startsWith("typography.brand.")&&!key.startsWith("--ds-typography-brand-"))
    .map(([key,child])=>[key,key==="rationale"&&typeof child==="string"?
      child.replace(/^Brand: .*? Banner: /s,"Banner: "):withoutRetiredIdentity(child)]));
}
