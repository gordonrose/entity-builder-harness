import type {ReactNode} from 'react';
import {Box,Button,FieldsScope,IconButton,SecondaryNav,SimpleSelect,Text,type SecondaryNavAllocation,type SelectPresentation} from '@kanbien/design-system';
import {usePreviewDesign} from '../colour/usePreviewDesign';
import {useDesignSystem} from './DesignSystemWorkspace';
import {colourwayThemes} from '@kanbien/design-system/colour';
import {usePreviewTheme} from './PreviewTheme';
import './design-system-controls.css';
export function DesignSystemSelector({presentation='field'}:{presentation?:SelectPresentation}={}){const {design,selectDesign,registry}=usePreviewDesign(),working=useDesignSystem();return <SimpleSelect label="Design system" presentation={presentation} value={design} disabled={working.busy} onValueChange={selectDesign}
 options={(working.systems.length?working.systems:registry.designs).map(d=>({value:d.id,label:d.label}))}/>;}
export function PreviewThemeSelector({label='Theme'}:{label?:string}={}){const preview=usePreviewTheme();return <SimpleSelect label={label} presentation="inline" value={preview.theme} options={colourwayThemes.map(value=>({value,label:value==='light'?'Default':value==='dark'?'Dark':'Desert'}))} onValueChange={preview.selectTheme} helperText={preview.notice||undefined}/>;}
// Application composition: the allocator knows these IDs and spans, not what
// saving, publishing, a revision or the displayed messages mean.
export const secondaryAllocation:SecondaryNavAllocation={schema:'kanbien.space-allocation/v1',axis:'inline',slots:[
 {id:'menu',kind:'content',preferred:1,minimum:1,priority:1,control:'square'},
 {id:'theme',kind:'content',preferred:4,minimum:4,priority:1},
 {id:'spare',kind:'empty',preferred:10,minimum:0,priority:0},
 {id:'revision',kind:'content',preferred:2,minimum:1,compactAt:1,priority:0},
 {id:'design-system',kind:'content',preferred:4,minimum:4,priority:1},
 {id:'save',kind:'content',preferred:1,minimum:1,priority:1,control:'square'},
 {id:'publish',kind:'content',preferred:2,minimum:2,priority:2,control:'fill'},
]};
export function SaveIcon(){return <svg viewBox="0 0 24 24" fill="currentColor" focusable="false" aria-hidden="true"><path d="M3 3h14l4 4v14H3V3Zm4 2v5h10V5H7Zm0 10v4h10v-4H7Z"/></svg>;}
export function MenuIcon(){return <svg viewBox="0 0 24 24" fill="currentColor" focusable="false" aria-hidden="true"><path d="M3 5h18v2H3V5Zm0 6h18v2H3v-2Zm0 6h18v2H3v-2Z"/></svg>;}
export function DesignSystemControls({presentation='inline',menuToggle}:{presentation?:'inline'|'secondary';menuToggle?:ReactNode}={}){
 const working=useDesignSystem();
 if(presentation==='secondary'){
  const status=working.busy?'Working…':working.dirty?'Unsaved changes':working.revision?'Version '+working.revision:working.ready?'Not saved':'Loading…';
  return <><SecondaryNav label="Design system actions" allocation={secondaryAllocation} slots={{
   menu:menuToggle,
   theme:<FieldsScope><PreviewThemeSelector/></FieldsScope>,
   revision:<Text variant="helper" role="status" title={working.notice}>{status}</Text>,
   'design-system':<FieldsScope><DesignSystemSelector presentation="inline"/></FieldsScope>,
   save:<IconButton variant="secondary" aria-label="Save design system" title="Save design system" loading={working.busy} disabled={!working.ready||working.busy} onClick={()=>void working.save()}><SaveIcon/></IconButton>,
   publish:<Button variant="primary" disabled={!working.ready||working.busy||working.dirty||!working.revision} onClick={()=>void working.publish()}>Publish</Button>,
  }}/>{working.noticeKind==='detail'&&working.notice&&<Box role="alert" aria-label="Design system notice" paddingInline="surfaceInset" paddingBlock="controlGap"><Text variant="helper">{working.notice}</Text></Box>}</>;
 }
 return <div className="design-system-controls">
 <div className="design-system-buttons">
 <Button variant="secondary" size="small" aria-label="Save design system" disabled={!working.ready||working.busy} onClick={()=>void working.save()}>{working.busy?'Saving…':'Save'}</Button>
 <Button variant="secondary" size="small" disabled={!working.ready||working.busy||working.dirty||!working.revision} onClick={()=>void working.publish()}>Publish</Button>
 </div>
 <span role="status" className="design-system-save-status">{working.notice}</span>
 </div>;}
