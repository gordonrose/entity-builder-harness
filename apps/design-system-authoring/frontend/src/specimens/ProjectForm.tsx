import {useId,useRef,useState} from 'react';
import {Button,FieldGrid,FieldBox,TextInput,TextArea,Checkbox,RadioGroup,Select,Heading,Text} from '@kanbien/design-system';
/** Application-owned demo only: field styling never owns validation or submission. */
export function ProjectForm(){
 const id=useId(),input=useRef<HTMLInputElement>(null);
 const [name,setName]=useState(''),[description,setDescription]=useState(''),[attempted,setAttempted]=useState(false),[complete,setComplete]=useState(false);
 const [visibility,setVisibility]=useState('private'),[working,setWorking]=useState('together'),[updates,setUpdates]=useState(false);
 const error=attempted&&!name.trim()?'Enter a project name.':undefined;
 return <form className="project-form" aria-label="Create a project demo" noValidate onSubmit={event=>{
  event.preventDefault();setAttempted(true);setComplete(false);
  if(!name.trim()){input.current?.focus();return;}
  setComplete(true);
 }}>
  <Heading level={2}>Create a project</Heading>
  <Text variant="helper">A local example using your saved field and button styles. Nothing is sent or stored.</Text>
  <FieldGrid aria-label="Project fields">
  <FieldBox><TextInput ref={input} id={'project-name-'+id} label="Project name" name="projectName" required helperText="Give the work a short, recognisable name." placeholder="A considered beginning" value={name} onChange={event=>{setName(event.target.value);setComplete(false);}} error={error}/></FieldBox>
  <FieldBox><TextArea label="Description" name="description" helperText="Optional. What would you like to make possible?" placeholder="Bring the first idea…" value={description} onChange={event=>setDescription(event.target.value)}/></FieldBox>
  <FieldBox><Select label="Project visibility" name="visibility" value={visibility} onChange={e=>{setVisibility(e.target.value);setComplete(false);}} options={[{value:'private',label:'Only me',description:'A private space to begin.',icon:'lock'},{value:'team',label:'The project team',description:'Work with invited collaborators.',icon:'team'},{value:'public',label:'Public preview',description:'Not available yet.',icon:'globe',disabled:true}]} helperText="Decide who can see the work."/></FieldBox>
  <FieldBox><RadioGroup label="How will you work?" name={'working-style-'+id} value={working} onValueChange={value=>{setWorking(value);setComplete(false);}} options={[{value:'solo',label:'On my own',description:'Room to think and develop the first idea.'},{value:'together',label:'With a small team',description:'Share a direction and build on it together.'}]} helperText="Choose one starting point. You can change your mind later."/></FieldBox>
  <FieldBox><Checkbox label="Send me project updates" name="updates" checked={updates} onChange={e=>{setUpdates(e.target.checked);setComplete(false);}} helperText="Optional. This demo never sends messages."/></FieldBox>
  </FieldGrid>
  <div className="ds-page-actions"><Button type="submit">Create project</Button><Button variant="secondary" onClick={()=>{setName('');setDescription('');setVisibility('private');setWorking('together');setUpdates(false);setAttempted(false);setComplete(false);input.current?.focus();}}>Clear form</Button></div>
  <p role={error?'alert':'status'}>{error?'The form needs a project name.':complete?'Demo complete. No project was created or sent.':''}</p>
 </form>;
}
