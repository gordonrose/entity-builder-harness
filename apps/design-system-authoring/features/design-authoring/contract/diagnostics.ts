import {defineDiagnostic,createDiagnosticRecord,captureDiagnosticRecord,requireDiagnosticRecord,type FailureKind} from '@kanbien/core/diagnostics';
const classifications={invalid:'validation',forbidden:'authorization',missing:'validation',conflict:'conflict','operation-failed':'unknown','stored-invalid':'data_integrity'} as const satisfies Record<string,FailureKind>;
const definitions=Object.fromEntries(Object.entries(classifications).map(([reason,failureKind])=>[reason,defineDiagnostic({code:'design-system-authoring.configuration.'+reason,version:1,classification:{failureKind,failureSource:'unknown',severity:'error',recovery:'manual_investigation'},detail:{type:'object',properties:{reason:{type:'enum',values:[reason]},effect:{type:'enum',values:['not-started','not-saved','not-published','not-returned','outcome-uncertain']}}}} as const)]));
export const designAuthoringDiagnosticCatalog={owner:'design-system-authoring.configuration',definitions:Object.values(definitions)} as const;
export function authoringRecord(reason:'invalid'|'forbidden'|'missing'|'conflict'|'operation-failed'|'stored-invalid',effect:'not-started'|'not-saved'|'not-published'|'not-returned'|'outcome-uncertain'){
 return requireDiagnosticRecord(designAuthoringDiagnosticCatalog.definitions,captureDiagnosticRecord(()=>{
  const record=createDiagnosticRecord(definitions[reason]!,{reason,effect});return record.ok?record.value:undefined;
 }));
}
