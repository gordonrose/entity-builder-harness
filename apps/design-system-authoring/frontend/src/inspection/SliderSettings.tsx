import {Button,Checkbox,Flex,Heading,SimpleSelect,Slider,Text,defaultSliderSettings,resolveFieldAppearance,validateFields,sliderMarkShapes,sliderMarkPositions,sliderStepLabelModes,sliderStepLabelPositions,sliderSelectedLabelStyles,sliderValueDisplays,sliderThumbShapes,sliderSizeRanges,type FieldPolicy,type SliderSettings} from '@kanbien/design-system';

const words={
 shape:{none:'Hidden',dot:'Dots',line:'Lines',notch:'Notches',segment:'Segmented track'},
 position:{track:'On the track',above:'Above the track',below:'Below the track'},
 show:{none:'None',ends:'Ends only',all:'All steps',selected:'Selected step only'},
 labelPosition:{above:'Above the track',below:'Below the track'},
 selected:{plain:'Plain',bold:'Bold',colour:'Coloured',bubble:'Bubble'},
 value:{hidden:'Hidden',label:'Beside the label',thumb:'Bubble above the thumb'},
 thumb:{circle:'Circle',square:'Square',pill:'Pill',bar:'Bar'},
} as const;
const choices=<T extends string>(values:readonly T[],labels:Readonly<Record<T,string>>)=>values.map(value=>({value,label:labels[value]}));
/** Editor increments; saved precision is still checked only by the slider settings validator. */
const sizeSteps={trackHeight:.0625,trackRoundness:.25,thumbSize:.125,stepLabelSize:.0625} as const;

/** This editor writes only fields.elements.slider.slider in the selected working document. */
export function SliderSettings({policy,change}:{policy:FieldPolicy;change:(value:FieldPolicy)=>void}){
 const slider=resolveFieldAppearance(policy,'slider').slider??defaultSliderSettings;
 const save=(next:SliderSettings)=>change(validateFields({...policy,elements:{...policy.elements,slider:{...policy.elements?.slider,slider:next}}}));
 const size=(label:string,key:keyof typeof sliderSizeRanges,value:number,unit:string,apply:(value:number)=>SliderSettings)=>{
  const [min,max]=sliderSizeRanges[key];
  return <Slider label={label} min={min} max={max} step={sizeSteps[key]} value={value} formatValue={v=>v+unit} onValueChange={v=>save(apply(v))}/>;
 };
 return <Flex direction="column" wrap="nowrap" gap="contentGap">
  <Text>Sliders take their colours from Global form settings. The settings below are saved for Slider only; sample values and wording are not design settings.</Text>
  <Heading level={3}>Steps</Heading>
  <SimpleSelect label="Step marks" value={slider.marks.shape} options={choices(sliderMarkShapes,words.shape)} onValueChange={value=>save({...slider,marks:{...slider.marks,shape:value as SliderSettings['marks']['shape']}})}/>
  <SimpleSelect label="Mark position" value={slider.marks.position} disabled={slider.marks.shape==='none'||slider.marks.shape==='segment'} options={choices(sliderMarkPositions,words.position)} onValueChange={value=>save({...slider,marks:{...slider.marks,position:value as SliderSettings['marks']['position']}})}/>
  <Text variant="helper">Marks are drawn for stepped sliders with up to 50 steps, and at any named values an app supplies.</Text>
  <Heading level={3}>Step text</Heading>
  <SimpleSelect label="Step text shown" value={slider.stepLabels.show} options={choices(sliderStepLabelModes,words.show)} onValueChange={value=>save({...slider,stepLabels:{...slider.stepLabels,show:value as SliderSettings['stepLabels']['show']}})}/>
  <SimpleSelect label="Step text position" value={slider.stepLabels.position} disabled={slider.stepLabels.show==='none'} options={choices(sliderStepLabelPositions,words.labelPosition)} onValueChange={value=>save({...slider,stepLabels:{...slider.stepLabels,position:value as SliderSettings['stepLabels']['position']}})}/>
  <SimpleSelect label="Selected step text" value={slider.stepLabels.selected} disabled={slider.stepLabels.show==='none'} options={choices(sliderSelectedLabelStyles,words.selected)} onValueChange={value=>save({...slider,stepLabels:{...slider.stepLabels,selected:value as SliderSettings['stepLabels']['selected']}})}/>
  {size('Step text size','stepLabelSize',slider.stepLabels.size,' em',v=>({...slider,stepLabels:{...slider.stepLabels,size:v}}))}
  <Heading level={3}>Current value</Heading>
  <SimpleSelect label="Current value display" value={slider.value} options={choices(sliderValueDisplays,words.value)} onValueChange={value=>save({...slider,value:value as SliderSettings['value']})}/>
  <Heading level={3}>Track and thumb</Heading>
  {size('Track height','trackHeight',slider.track.height,' rem',v=>({...slider,track:{...slider.track,height:v}}))}
  {size('Track roundness','trackRoundness',slider.track.roundness,'',v=>({...slider,track:{...slider.track,roundness:v}}))}
  <Checkbox label="Fill the track up to the thumb" checked={slider.track.fill} onChange={event=>save({...slider,track:{...slider.track,fill:event.currentTarget.checked}})}/>
  <SimpleSelect label="Thumb shape" value={slider.thumb.shape} options={choices(sliderThumbShapes,words.thumb)} onValueChange={value=>save({...slider,thumb:{...slider.thumb,shape:value as SliderSettings['thumb']['shape']}})}/>
  {size('Thumb size','thumbSize',slider.thumb.size,' rem',v=>({...slider,thumb:{...slider.thumb,size:v}}))}
  <Button variant="secondary" onClick={()=>{const elements={...policy.elements};delete elements.slider;change(validateFields({...policy,elements}));}}>Restore default slider settings</Button>
 </Flex>;
}
