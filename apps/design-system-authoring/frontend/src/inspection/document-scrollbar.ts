type Style=Pick<CSSStyleDeclaration,'getPropertyValue'|'getPropertyPriority'|'setProperty'|'removeProperty'>;
type Root={style:Style;classList:Pick<DOMTokenList,'contains'|'add'|'remove'>};
type Declaration=readonly [key:string,value:string,priority:string];
const scrollbarClass='ds-scrollbar--major';

/** One mounted preview owns its document's major scrollbar until restoration. */
export function ownDocumentScrollbar(root:Root,variables:readonly string[]){
 const previous=variables.map(key=>[key,root.style.getPropertyValue(key),root.style.getPropertyPriority(key)] as const);
 const hadClass=root.classList.contains(scrollbarClass);
 const apply=(declarations:readonly Declaration[])=>{
  const changed=declarations.filter(([key,value,priority])=>root.style.getPropertyValue(key)!==value||root.style.getPropertyPriority(key)!==priority);
  for(const [key,value,priority] of changed){
   if(value)root.style.setProperty(key,value,priority);else root.style.removeProperty(key);
  }
 };
 return {
  update(computed:Pick<CSSStyleDeclaration,'getPropertyValue'>){
   const next=variables.map(key=>[key,computed.getPropertyValue(key).trim(),''] as const);
   apply(next);
   if(!root.classList.contains(scrollbarClass))root.classList.add(scrollbarClass);
  },
  restore(){
   apply(previous);
   if(hadClass&&!root.classList.contains(scrollbarClass))root.classList.add(scrollbarClass);
   else if(!hadClass&&root.classList.contains(scrollbarClass))root.classList.remove(scrollbarClass);
  }
 };
}
