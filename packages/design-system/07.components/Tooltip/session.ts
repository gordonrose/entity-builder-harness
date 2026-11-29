/** Browsing warmth belongs to a document, not a component or a global window. */
export function createTooltipSession(now:()=>number){
 let active:{key:object;close:()=>void}|undefined,warmUntil=-Infinity;
 return {
  delay(openDelay:number){return active||now()<warmUntil?0:openDelay;},
  activate(key:object,close:()=>void){const previous=active;active={key,close};if(previous&&previous.key!==key)previous.close();},
  release(key:object,resetDelay:number){if(active?.key===key){active=undefined;warmUntil=now()+resetDelay;}},
 };
}
const sessions=new WeakMap<Document,ReturnType<typeof createTooltipSession>>();
export function tooltipSession(document:Document){
 let session=sessions.get(document);
 if(!session){session=createTooltipSession(()=>document.defaultView!.performance.now());sessions.set(document,session);}
 return session;
}
