import type {ReactNode} from 'react';
import {TextInput,TextArea,Checkbox,RadioGroup,Select,Heading,Text} from '@kanbien/design-system';
import {ProjectForm} from './ProjectForm';
type Edit=(label:string,trigger:HTMLButtonElement)=>void;
function Specimen({kind,title,label,children,onEdit}:{kind:'text'|'textarea'|'checkbox'|'radio'|'select';title:string;label:string;children:ReactNode;onEdit:Edit}){
 return <div className="field-inspect-target"><div className="field-inspect-visual" inert>{children}</div><button type="button" className="field-inspect-trigger" data-field-kind={kind} aria-label={'Edit '+title.toLowerCase()+' style: '+label} onClick={e=>onEdit(title,e.currentTarget)}/></div>;
}
export function FieldsSpecimen({onEdit}:{onEdit:(label:string,trigger:HTMLButtonElement)=>void}){
 return <>
  <header><Text variant="eyebrow">Fields / A clear place to begin</Text><Heading level={1}>Room for your next idea.</Heading><Text>Click a specimen to style matching fields. Try the live form below.</Text></header>
  <section className="controls-section" aria-labelledby="field-ordinary"><Heading level={2} id="field-ordinary">Text and longer thoughts</Heading>
   <div className="field-specimen-grid">
    <Specimen kind="text" title="Text input" label="Project name specimen" onEdit={onEdit}><TextInput label="Project name specimen" helperText="Labels stay visible; placeholders are only examples." placeholder="A considered beginning"/></Specimen>
    <Specimen kind="textarea" title="Text area" label="Description specimen" onEdit={onEdit}><TextArea label="Description specimen" helperText="The text area can grow as the thought grows." defaultValue="An idea worth exploring."/></Specimen>
   </div>
  </section>
  <section className="controls-section" aria-labelledby="field-choices"><Heading level={2} id="field-choices">Choose what comes next</Heading>
   <div className="field-specimen-grid">
    <Specimen kind="checkbox" title="Checkbox" label="Keep me updated specimen" onEdit={onEdit}><Checkbox label="Keep me updated specimen" defaultChecked helperText="An independent choice. Click its label or press Space in the live form."/></Specimen>
    <Specimen kind="radio" title="Radio group" label="Working style specimen" onEdit={onEdit}><RadioGroup label="Working style specimen" name="working-style-specimen" defaultValue="together" options={[{value:'solo',label:'A little space to think',description:'Gather your first ideas in a quieter space.'},{value:'together',label:'Room to work together',description:'Share a direction with the people around you.'}]} helperText="One choice within a named group."/></Specimen>
    <Specimen kind="select" title="Select" label="Visibility specimen" onEdit={onEdit}><Select label="Visibility specimen" defaultValue="private" options={[{value:'private',label:'Private project',description:'Visible only to you.',icon:'lock'},{value:'team',label:'Share with the team',description:'Work with invited collaborators.',icon:'team'},{value:'public',label:'Public preview',description:'Not available yet.',icon:'globe',disabled:true}]} helperText="Open the live form's menu to try its full construction."/></Specimen>
   </div>
  </section>
  <section className="controls-section" aria-labelledby="field-states"><Heading level={2} id="field-states">Clear states, not just different colours</Heading>
   <div className="field-specimen-grid">
    <Specimen kind="text" title="Invalid field" label="Required name specimen" onEdit={onEdit}><TextInput label="Required name specimen" required error="Enter a project name." helperText="Errors include an explanation, not only a border colour."/></Specimen>
    <Specimen kind="text" title="Read-only field" label="Reference specimen" onEdit={onEdit}><TextInput label="Reference specimen" readOnly defaultValue="PROJECT-001" helperText="Read-only values can still be focused and copied."/></Specimen>
    <Specimen kind="text" title="Disabled field" label="Unavailable field specimen" onEdit={onEdit}><TextInput label="Unavailable field specimen" disabled defaultValue="Not available yet" helperText="Disabled controls cannot be edited or focused."/></Specimen>
   </div>
  </section>
  <section className="controls-section ds-colour-raised"><ProjectForm/></section>
 </>;
}
