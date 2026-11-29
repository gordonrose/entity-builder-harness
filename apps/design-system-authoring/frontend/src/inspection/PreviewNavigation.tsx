import type {ReactNode} from 'react';
import {DesignProvider,FieldsScope,FieldGrid,FieldBox,SimpleSelect,TopNav} from '@kanbien/design-system';
import {ColourScope} from '@kanbien/design-system/colour/react';
import {DesignSystemControls,DesignSystemSelector} from '../authoring/DesignSystemControls';
import {usePreviewDesign} from '../colour/usePreviewDesign';
import {usePreviewFields} from './usePreviewFields';
import {useThemedPreviewColours as usePreviewColours} from '../authoring/PreviewTheme';
import '../authoring/design-system-controls.css';

const sections=[
  {value:'/',label:'Layout foundations'},
  {value:'/typography',label:'Typography'},
  {value:'/colour',label:'Colour'},
  {value:'/surfaces',label:'Spacing & Surfaces'},
  {value:'/navigation',label:'Navigation'},
  {value:'/forms',label:'Forms'},
];
export function PreviewNavigation({showDesignActions=true,showDesignSelector=true,presentation='controls',end}:{showDesignActions?:boolean;showDesignSelector?:boolean;presentation?:'controls'|'top-nav';end?:ReactNode}={}) {
  const path=window.location.pathname,fixture=path.startsWith('/__fixtures/');
  const {registry,design}=usePreviewDesign(),fields=usePreviewFields(),colours=usePreviewColours();
  const options=fixture?[
    sections[0]!,{value:'/__fixtures/typography',label:'Typography'},
    {value:'/__fixtures/art-direction',label:'Art direction'},
  ]:sections;
  const section=fixture?path:path.startsWith('/colour')?'/colour':
    ['/forms','/controls','/fields'].includes(path)?'/forms':
    ['/surfaces','/shadows'].includes(path)?'/surfaces':
    ['/typography','/art-direction'].includes(path)?'/typography':path;
  return <DesignProvider registry={registry} design={design} className="preview-navigation-scope">
    <ColourScope definition={colours} settings="local">
      <FieldsScope policy={fields.policy} settings="local">
        {presentation==='top-nav'?<TopNav label="Design sections" brand={{label:'Design catalogue',href:'/'}} items={options.map(option=>({id:option.value,label:option.label,href:option.value}))} currentId={section} end={end}/>:<nav className="preview-navigation" aria-label="Design specimens" data-design-actions={showDesignActions} data-design-selector={showDesignSelector}>
          <FieldGrid>
            <FieldBox kind="select" minSpan={fields.policy.layout?.minSpan??1}><SimpleSelect label="Design section" value={options.some(o=>o.value===section)?section:''}
              options={options} onValueChange={value=>window.location.assign(value)}/></FieldBox>
          </FieldGrid>
          {!fixture&&<>{showDesignSelector&&<FieldGrid><FieldBox kind="select" minSpan={fields.policy.layout?.minSpan??1}><DesignSystemSelector/></FieldBox></FieldGrid>}{showDesignActions&&<DesignSystemControls/>}</>}
        </nav>}
      </FieldsScope>
    </ColourScope>
  </DesignProvider>;
}
