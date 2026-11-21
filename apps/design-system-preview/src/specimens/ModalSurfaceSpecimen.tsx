import {useRef} from 'react';
import {Dialog,Surface,Button,Heading,Text,Grid,GridItem,defaultModalPolicy,type SurfacesPolicy} from '@kanbien/design-system';
import {ModalSettings} from '../inspection/ModalSettings';

export interface ModalDemoState{readonly open:boolean;readonly nested:boolean;readonly note:string;readonly long:boolean;readonly footer:boolean}
export function ModalSurfaceSpecimen({policy,change,roles,save,reset,notice,guide,state,changeState}:{policy:SurfacesPolicy;change:(p:SurfacesPolicy)=>void;roles:Readonly<Record<string,string>>;save:()=>void;reset:()=>void;notice:string;guide:boolean;state:ModalDemoState;changeState:(s:ModalDemoState)=>void}){
 const {open,note,long,footer}=state,trigger=useRef<HTMLButtonElement>(null),nestedTrigger=useRef<HTMLButtonElement>(null),setOpen=(value:boolean)=>changeState({...state,open:value,...(!value?{nested:false}:{})});
 return <section aria-label="Modal surface specimen" className="modal-surface-specimen">
  <Surface tone="page"><Heading level={2}>A focused place for one task</Heading><Text>A modal sits above the page. Its header, reading surface, dividers and actions use the selected design; the page behind it stays blocked until you close it.</Text>
   <label className="surfaces-check"><input type="checkbox" checked={long} onChange={e=>changeState({...state,long:e.target.checked})}/>Show long modal content</label>
   <label className="surfaces-check"><input type="checkbox" checked={footer} onChange={e=>changeState({...state,footer:e.target.checked})}/>Include modal footer</label>
   <Button ref={trigger} variant="secondary" aria-haspopup="dialog" aria-expanded={open} aria-controls="modal-surface-demo" onClick={()=>setOpen(true)}>Open modal surface</Button>
  </Surface>
  <Dialog id="modal-surface-demo" open={open} onOpenChange={setOpen} title="A little space to focus" description="Keep the task clear, with room for its details." triggerRef={trigger} footer={footer?<><Button variant="secondary" onClick={()=>setOpen(false)}>Keep working</Button><Button variant="secondary" onClick={()=>setOpen(false)}>Done</Button></>:undefined}>
   <Text>The title stays at the top, the body grows naturally and the footer has room for actions. Long content scrolls without moving you back into the page.</Text>
   <label className="modal-note">Project note<input aria-label="Project note" value={note} onChange={e=>changeState({...state,note:e.target.value})}/></label>
   <Grid gap={4} className="modal-layout-grid" data-show-boxes={guide}><GridItem span={{initial:24,md:12}}><Text variant="helper">One shared structure</Text><Text>Columns follow the real preview viewport.</Text></GridItem><GridItem span={{initial:24,md:12}}><Text variant="helper">Room for the details</Text><Text>Reading order follows your selected direction.</Text></GridItem></Grid>
   <details className="modal-appearance"><summary>Modal appearance</summary><ModalSettings policy={policy.modal??defaultModalPolicy} change={modal=>change({...policy,modal})} roles={roles}/><div className="surface-edit-actions"><Button variant="secondary" size="small" onClick={save}>Save to design</Button><Button variant="secondary" size="small" onClick={reset}>Reset draft</Button></div><p role="status">{notice||'Live draft. Save stores appearance, not this note or the open state.'}</p></details>
   <details><summary>Nested modal example</summary><Button ref={nestedTrigger} variant="secondary" onClick={()=>changeState({...state,nested:true})}>Open supporting detail</Button><Dialog open={open&&state.nested} onOpenChange={nested=>changeState({...state,nested})} title="A supporting detail" triggerRef={nestedTrigger}><Text>Only this top modal is interactive. Closing it returns you to the same task, without releasing the page behind it.</Text><Button variant="secondary" onClick={()=>changeState({...state,nested:false})}>Return to task</Button></Dialog></details>
   {long&&Array.from({length:12},(_,i)=><Text key={i}>Detail {i+1}. Keep useful content available as the screen narrows or text grows. The page behind remains in place, and this note stays yours when appearance changes.</Text>)}
  </Dialog>
 </section>;
}
