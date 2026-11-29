import {FieldsScope,FieldGrid,FieldBox,SimpleSelect,Text,heightLimitTokens,heightLimitLabels,heightLimitDefinitions,validateHeightLimits,type HeightLimits} from '@kanbien/design-system';

export function HeightLimitsSettings({value,change,disabled=false}:{value:HeightLimits;change:(value:HeightLimits)=>void;disabled?:boolean}){
 const options=heightLimitTokens.map(value=>({value,label:heightLimitLabels[value],description:heightLimitDefinitions[value]}));
 return <FieldsScope><FieldGrid>{(['minimum','maximum'] as const).map(key=><FieldBox kind="select" key={key}>
  <SimpleSelect label={key==='minimum'?'Minimum height':'Maximum height'} value={value[key]} options={options} disabled={disabled} onValueChange={next=>change(validateHeightLimits({...value,[key]:next}))}/>
 </FieldBox>)}</FieldGrid><Text variant="helper">Available viewport reaches the screen edge. Available layout stops above reserved navigation and footers. Available container also leaves the surrounding padding visible. Content scrolls at the maximum; if the minimum cannot fit, the maximum wins. Fullscreen mobile overlays use full viewport bounds.</Text></FieldsScope>;
}
