import {validateSettingsAppearance,settingsRecord,settingsFail,type DesignSettings,type SettingsColourSource} from '../settings.js';
import {defineRuntimeColour} from '../colour/runtime.js';
import {defineRuntimeColourway} from '../colour/colourways.js';
import {resolveComposerPreview,type ComposerTreatments} from '../colour/composer-runtime.js';
import type {HexColour} from '../01.tokens/colour-roles.js';
import {hexColour} from '../colour/values.js';
/** Complete archive/authoring admission delegates each responsibility to its owner. */
export function validateDesignSettings(raw:unknown):DesignSettings{
 try{
  const rawSource=(raw as DesignSettings|null)?.authoring?.colours;
  if(rawSource&&typeof rawSource==='object'&&Object.hasOwn(rawSource,'neutral'))hexColour(rawSource.neutral);
  const base=validateSettingsAppearance(raw),c=base.colours;
  const colours=c===null?null:c?.schema==='kanbien.runtime-colourway/v1'?defineRuntimeColourway(c):defineRuntimeColour(c);
  let source:SettingsColourSource|null=null;
  if(base.authoring.colours!==null){const s=settingsRecord(base.authoring.colours,['primary','secondary','accent','treatments',...(Object.hasOwn(base.authoring.colours,'neutral')?['neutral']:[])]),t=settingsRecord(s.treatments,['light','dark','desert']);
   if(Object.hasOwn(s,'neutral'))hexColour(s.neutral);
   for(const theme of ['light','dark','desert']as const)resolveComposerPreview(s.primary as HexColour,s.secondary as HexColour,s.accent as HexColour,theme,t[theme] as ComposerTreatments,s.neutral as HexColour|undefined);
   source=Object.freeze(JSON.parse(JSON.stringify(s)) as SettingsColourSource);
  }
  return Object.freeze({...base,colours,authoring:Object.freeze({...base.authoring,colours:source})});
 }catch{return settingsFail();}
}
