import {createDiagnosticRecord,defineDiagnostic,captureDiagnosticRecord,requireDiagnosticRecord,type FailureKind} from '@kanbien/core/diagnostics';
import type {CoreError} from '@kanbien/core/shared';
const classifications={'selection-invalid':'validation',missing:'data_integrity',incompatible:'data_integrity','source-failed':'unknown'} as const satisfies Record<string,FailureKind>;
const definitions=Object.fromEntries(Object.entries(classifications).map(([reason,failureKind])=>[reason,defineDiagnostic({code:'published-designs.'+reason,version:1,classification:{failureKind,failureSource:'unknown',severity:'error',recovery:'manual_investigation'},detail:{type:'object',properties:{reason:{type:'enum',values:[reason]},effect:{type:'enum',values:['not-applied']}}}} as const)]));
export const platformDesignDiagnosticCatalog={owner:'published-designs',definitions:Object.values(definitions)} as const;
export function designLoadError(reason:'selection-invalid'|'missing'|'incompatible'|'source-failed'):CoreError{
 const diagnosticRecord=requireDiagnosticRecord(platformDesignDiagnosticCatalog.definitions,captureDiagnosticRecord(()=>{const record=createDiagnosticRecord(definitions[reason]!,{reason,effect:'not-applied'});return record.ok?record.value:undefined;}));
 return {code:'PUBLISHED_DESIGN_'+reason.toUpperCase().replaceAll('-','_'),defaultMessage:reason==='missing'?'The selected published design does not exist.':'The selected published design could not be applied.',diagnosticRecord};
}
