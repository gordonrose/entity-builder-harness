import type {ReactNode,MouseEvent} from 'react';
import {Box,Button,FieldsScope,IconButton,SecondaryNav,SimpleSelect,Text,type SecondaryNavAllocation,type SelectPresentation} from '@kanbien/design-system';
import {usePreviewDesign} from '../colour/usePreviewDesign';
import {useDesignSystem} from './DesignSystemWorkspace';
import {colourwayThemes} from '@kanbien/design-system/colour';
import {usePreviewTheme} from './PreviewTheme';
import {catalogueInputTime,useCatalogueCommit,useCataloguePerformance,useSelectionInput} from '../inspection/FrontendPerformance';
import './design-system-controls.css';
export function DesignSystemSelector({presentation='field'}:{presentation?:SelectPresentation}={}){const {design,selectDesign,registry}=usePreviewDesign(),working=useDesignSystem(),performance=useCataloguePerformance(),input=useSelectionInput('design');return <span style={{display:'contents'}} onClickCapture={event=>input.capture('design',event)} onKeyDownCapture={event=>input.capture('design',event)} onChangeCapture={event=>input.capture('design',event)}><SimpleSelect label="Design system" presentation={presentation} value={design} disabled={working.busy} onValueChange={value=>{const startedAt=input.take('design');if(value!==design)performance?.start('design.switch',startedAt,value);selectDesign(value);}}
 options={(working.systems.length?working.systems:registry.designs).map(d=>({value:d.id,label:d.label}))}/></span>;}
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
 const working=useDesignSystem(),performance=useCataloguePerformance();
 useCatalogueCommit('save.feedback','busy',working.busy);
 useCatalogueCommit('publish.feedback','busy',working.busy);
 const perform=(kind:'save'|'publish',event:MouseEvent)=>{
  const at=catalogueInputTime(event);performance?.start(kind+'.feedback' as 'save.feedback'|'publish.feedback',at,'busy');
  performance?.start(kind+'.complete' as 'save.complete'|'publish.complete',at);
  void working[kind]().then(ok=>{if(ok){performance?.commit(kind+'.complete' as 'save.complete'|'publish.complete');}else{
   performance?.fail(kind+'.complete' as 'save.complete'|'publish.complete');performance?.fail(kind+'.feedback' as 'save.feedback'|'publish.feedback');
  }});
 };
 if(presentation==='secondary'){
  const status=working.busy?'Working…':working.dirty?'Unsaved changes':working.revision?'Version '+working.revision:working.ready?'Not saved':'Loading…';
  return <><SecondaryNav label="Design system actions" allocation={secondaryAllocation} slots={{
   menu:menuToggle,
   theme:<FieldsScope><PreviewThemeSelector/></FieldsScope>,
   revision:<Text variant="helper" role="status" title={working.notice}>{status}</Text>,
   'design-system':<FieldsScope><DesignSystemSelector presentation="inline"/></FieldsScope>,
   save:<IconButton variant="secondary" aria-label="Save design system" title="Save design system" loading={working.busy} disabled={!working.ready||!working.captureReady||working.busy} onClick={event=>perform('save',event)}><SaveIcon/></IconButton>,
   publish:<Button variant="primary" disabled={!working.ready||working.busy||working.dirty||!working.revision} onClick={event=>perform('publish',event)}>Publish</Button>,
  }}/>{working.noticeKind==='detail'&&working.notice&&<Box role="alert" aria-label="Design system notice" paddingInline="surfaceInset" paddingBlock="controlGap"><Text variant="helper">{working.notice}</Text></Box>}</>;
 }
 return <div className="design-system-controls">
 <div className="design-system-buttons">
 <Button variant="secondary" size="small" aria-label="Save design system" disabled={!working.ready||!working.captureReady||working.busy} onClick={event=>perform('save',event)}>{working.busy?'Saving…':'Save'}</Button>
 <Button variant="secondary" size="small" disabled={!working.ready||working.busy||working.dirty||!working.revision} onClick={event=>perform('publish',event)}>Publish</Button>
 </div>
 <span role="status" className="design-system-save-status">{working.notice}</span>
 </div>;}
