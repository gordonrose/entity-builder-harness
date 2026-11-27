import {useEffect,useState} from 'react';
import {TextInput} from '@kanbien/design-system';
/** Numeric editing composed from the existing governed text control, with no native-widget substitute. */
export function FoundationNumberField({label,value,minimum,maximum,change,disabled=false}:{label:string;value:number;minimum:number;maximum:number;change:(value:number)=>void;disabled?:boolean}){
 const [text,setText]=useState(String(value));useEffect(()=>setText(String(value)),[value]);
 const valid=/^\d+$/.test(text)&&Number.isSafeInteger(Number(text))&&Number(text)>=minimum&&Number(text)<=maximum;
 return <TextInput label={label} inputMode="numeric" value={text} disabled={disabled} helperText={`${minimum}–${maximum}`} error={valid?undefined:`Enter a whole number from ${minimum} to ${maximum}.`} onChange={event=>{const next=event.target.value;setText(next);if(/^\d+$/.test(next)&&Number.isSafeInteger(Number(next))&&Number(next)>=minimum&&Number(next)<=maximum)change(Number(next));}} onBlur={()=>{if(!valid)setText(String(value));}}/>;
}
