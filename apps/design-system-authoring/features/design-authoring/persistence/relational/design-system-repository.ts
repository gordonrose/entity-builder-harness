import {validateDesignSettings} from '@kanbien/design-system-contracts/settings';
import {validatePublishedDesignSystem,type PublishedDesignSystem} from '@kanbien/design-system-contracts/design-system';
import type {SavedDesignSystem,DesignSystemRepository} from '../../contract/design-system';
import {authoringError} from '../../contract/errors';
import type {DesignRelationalExecutor,DesignQueryExecutor} from './contracts';
function row(raw:Readonly<Record<string,unknown>>,id:string):SavedDesignSystem{try{
 const revision=Number(raw.revision);if(raw.design_system_id!==id||!Number.isSafeInteger(revision)||revision<1)throw Error();
 return {designSystemId:id,revision,settings:validateDesignSettings(raw.settings)};
}catch{throw authoringError('stored-invalid');}}
export function relationalDesignSystemRepository(executor:DesignRelationalExecutor):DesignSystemRepository{
 const load=async(db:DesignQueryExecutor,id:string,lock=false)=>{const r=await db.execute({text:'SELECT design_system_id,revision,settings FROM __SCHEMA__.design_system WHERE design_system_id=$1'+(lock?' FOR UPDATE':''),values:[id]});if(r.rows.length>1)throw authoringError('stored-invalid');return r.rows[0]?row(r.rows[0],id):null;};
 return {load:id=>load(executor,id),save:(input,actor,at)=>executor.transaction(async db=>{
  const values=[input.designSystemId,input.expectedRevision+1,JSON.stringify(input.settings),actor,at];
  const r=await db.execute(input.expectedRevision===0?{text:'INSERT INTO __SCHEMA__.design_system (design_system_id,revision,settings,updated_by,updated_at) VALUES ($1,$2,$3::jsonb,$4,$5) ON CONFLICT (design_system_id) DO NOTHING RETURNING design_system_id,revision,settings',values}:{text:'UPDATE __SCHEMA__.design_system SET revision=$2,settings=$3::jsonb,updated_by=$4,updated_at=$5 WHERE design_system_id=$1 AND revision=$6 RETURNING design_system_id,revision,settings',values:[...values,input.expectedRevision]});
  if(r.rowCount===0&&r.rows.length===0)return null;if(r.rowCount!==1||r.rows.length!==1)throw authoringError('stored-invalid');const saved=row(r.rows[0]!,input.designSystemId);
  if(saved.revision!==input.expectedRevision+1)throw authoringError('stored-invalid');
  const history=await db.execute({text:'INSERT INTO __SCHEMA__.design_system_revision (design_system_id,revision,settings,actor,changed_at) VALUES ($1,$2,$3::jsonb,$4,$5)',values:[saved.designSystemId,saved.revision,JSON.stringify(saved.settings),actor,at]});if(history.rowCount!==1)throw authoringError('stored-invalid');return saved;
 }),publish:(id,revision,actor,at)=>executor.transaction(async db=>{
  const saved=await load(db,id,true);if(!saved||saved.revision!==revision)return null;
  const doc:PublishedDesignSystem={schema:'kanbien.published-design-system/v1',designSystemId:id,version:revision,settings:saved.settings!};
  await db.execute({text:'INSERT INTO __SCHEMA__.published_design_system (design_system_id,version,document,published_by,published_at) VALUES ($1,$2,$3::jsonb,$4,$5) ON CONFLICT (design_system_id,version) DO NOTHING',values:[id,revision,JSON.stringify(doc),actor,at]});
  const r=await db.execute({text:'SELECT document FROM __SCHEMA__.published_design_system WHERE design_system_id=$1 AND version=$2',values:[id,revision]});try{if(r.rows.length!==1)throw Error();const stored=validatePublishedDesignSystem(r.rows[0]!.document);if(JSON.stringify(stored)!==JSON.stringify(doc))throw Error();return stored;}catch{throw authoringError('stored-invalid');}
 }),async readPublished(s){const r=await executor.execute({text:'SELECT document FROM __SCHEMA__.published_design_system WHERE design_system_id=$1 AND version=$2',values:[s.designSystemId,s.version]});if(!r.rows.length)return null;try{if(r.rows.length!==1)throw Error();const d=validatePublishedDesignSystem(r.rows[0]!.document);if(d.designSystemId!==s.designSystemId||d.version!==s.version)throw Error();return d;}catch{throw authoringError('stored-invalid');}}};
}
