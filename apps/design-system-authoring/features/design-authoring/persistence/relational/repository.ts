import {validatePublishedDesign,resolvePanelOverrides,panelBaselineReference,type PublishedDesign} from '@kanbien/design-system-contracts';
import {authoringError} from '../../contract/errors';
import type {DesignAuthoringRepository} from '../repository';
import type {DesignRelationalExecutor,DesignQueryExecutor} from './contracts';
import {configurationFromRow} from './mapping';
/** Only static SQL uses the schema token. Scope, IDs, settings and actors are bind values. */
export function relationalDesignAuthoringRepository(executor:DesignRelationalExecutor):DesignAuthoringRepository{
 const read=async(db:DesignQueryExecutor,key:{scope:string;designId:string},lock=false)=>{
  const result=await db.execute({text:'SELECT scope,design_id,revision,capability_version,baseline,settings FROM __SCHEMA__.design_configuration WHERE scope=$1 AND design_id=$2'+(lock?' FOR UPDATE':''),values:[key.scope,key.designId]});
  if(result.rows.length>1)throw authoringError('stored-invalid');return result.rows[0]?configurationFromRow(result.rows[0],key):null;
 };
 return {
  load:key=>read(executor,key),
  save:(input,actor,at)=>executor.transaction(async db=>{
   const values=[input.scope,input.designId,input.expectedRevision+1,input.capabilityVersion,JSON.stringify(input.baseline),JSON.stringify(input.settings),actor,at];
   const result=await db.execute(input.expectedRevision===0?{
    text:'INSERT INTO __SCHEMA__.design_configuration (scope,design_id,revision,capability_version,baseline,settings,updated_by,updated_at) VALUES ($1,$2,$3,$4,$5::jsonb,$6::jsonb,$7,$8) ON CONFLICT (scope,design_id) DO NOTHING RETURNING scope,design_id,revision,capability_version,baseline,settings',values,
   }:{text:'UPDATE __SCHEMA__.design_configuration SET revision=$3,capability_version=$4,baseline=$5::jsonb,settings=$6::jsonb,updated_by=$7,updated_at=$8 WHERE scope=$1 AND design_id=$2 AND revision=$9 RETURNING scope,design_id,revision,capability_version,baseline,settings',values:[...values,input.expectedRevision]});
   if(result.rowCount===0&&result.rows.length===0)return null;
   if(result.rowCount!==1||result.rows.length!==1)throw authoringError('stored-invalid');
   const value=configurationFromRow(result.rows[0]!,input);
   if(value.revision!==input.expectedRevision+1)throw authoringError('stored-invalid');
   const history=await db.execute({text:'INSERT INTO __SCHEMA__.design_revision (scope,design_id,revision,settings,baseline,actor,changed_at) VALUES ($1,$2,$3,$4::jsonb,$5::jsonb,$6,$7)',values:[value.scope,value.designId,value.revision,JSON.stringify(value.settings),JSON.stringify(value.baseline),actor,at]});
   if(history.rowCount!==1)throw authoringError('stored-invalid');
   return value;
  }),
  publish:(input,actor,at)=>executor.transaction(async db=>{
   const current=await read(db,input,true);if(!current||current.revision!==input.expectedRevision)return null;
   // Revision versions are immutable. Repeated publication of the same revision is idempotent.
   const document:PublishedDesign={schema:'kanbien.published-design/v1',scope:current.scope,designId:current.designId,version:current.revision,capability:'surface.side-panel',capabilityVersion:1,baseline:panelBaselineReference,settings:current.settings};
   await db.execute({text:'INSERT INTO __SCHEMA__.published_design (scope,design_id,version,document,published_by,published_at) VALUES ($1,$2,$3,$4::jsonb,$5,$6) ON CONFLICT (scope,design_id,version) DO NOTHING',values:[document.scope,document.designId,document.version,JSON.stringify(document),actor,at]});
   const result=await db.execute({text:'SELECT document FROM __SCHEMA__.published_design WHERE scope=$1 AND design_id=$2 AND version=$3',values:[document.scope,document.designId,document.version]});
   if(result.rows.length!==1)throw authoringError('stored-invalid');try{const published=validatePublishedDesign(result.rows[0]!.document);if(published.scope!==document.scope||published.designId!==document.designId||published.version!==document.version||JSON.stringify(resolvePanelOverrides(published.settings))!==JSON.stringify(resolvePanelOverrides(document.settings)))throw authoringError('stored-invalid');return published;}catch{throw authoringError('stored-invalid');}
  }),
  async readPublished(selection){const result=await executor.execute({text:'SELECT document FROM __SCHEMA__.published_design WHERE scope=$1 AND design_id=$2 AND version=$3',values:[selection.scope,selection.designId,selection.version]});if(result.rows.length>1)throw authoringError('stored-invalid');if(!result.rows[0])return null;try{return validatePublishedDesign(result.rows[0].document);}catch{throw authoringError('stored-invalid');}},
 };
}
