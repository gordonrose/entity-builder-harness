import {messageDescriptor,type CoreError} from '@kanbien/core/shared';
import type {ValidationIssue} from '@kanbien/core/validation';
import {PanelPolicyError} from '@kanbien/design-system-contracts';
import {authoringRecord} from './diagnostics';
export type AuthoringReason='invalid'|'forbidden'|'missing'|'conflict'|'operation-failed'|'stored-invalid';
export interface AuthoringError extends CoreError {readonly reason:AuthoringReason;readonly issues?:readonly ValidationIssue[]}
const messages={invalid:'The design settings or request are invalid.',forbidden:'You cannot perform this operation on this design target.',missing:'Save the design before publishing it.',conflict:'The saved revision changed. Your draft is retained; reload before saving again.','operation-failed':'The operation failed; check saved state before trying again.','stored-invalid':'Stored design data could not be safely read.'} as const;
export function authoringError(reason:AuthoringReason,issues?:readonly ValidationIssue[],effect?:Parameters<typeof authoringRecord>[1]):AuthoringError{
 const knownEffect=effect??(reason==='operation-failed'?'outcome-uncertain':reason==='stored-invalid'?'not-returned':reason==='conflict'?'not-saved':reason==='missing'?'not-published':'not-started');
 return {...messageDescriptor({code:'DESIGN_AUTHORING_'+reason.toUpperCase().replaceAll('-','_'),defaultMessage:messages[reason],messageKey:'design.authoring.'+reason}),reason,diagnosticRecord:authoringRecord(reason,knownEffect),...(issues?{issues}:{})};
}
export function asAuthoringError(cause:unknown):AuthoringError{
 if(cause instanceof PanelPolicyError)return authoringError('invalid',cause.issues);
 if(cause&&typeof cause==='object'&&'reason' in cause&&'code'in cause&&typeof cause.code==='string'&&cause.code.startsWith('DESIGN_AUTHORING_'))return cause as AuthoringError;
 // Keep the original failure for internal investigation, outside the safe HTTP projection.
 return {...authoringError('operation-failed'),cause};
}
