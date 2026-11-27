/**
 * A UI-independent optimistic revision operation for catalogue-owned drafts.
 * Storage and transport stay with their callers; this only protects the
 * accepted value from a stale overwrite.
 */
export interface RevisionedValue<T> {
 readonly revision:number;
 readonly value:T;
}

export type RevisionSave<T>=
 | Readonly<{kind:'saved';current:RevisionedValue<T>}>
 | Readonly<{kind:'conflict';current:RevisionedValue<T>}>;

function revision(value:number){
 if(!Number.isSafeInteger(value)||value<0)throw new Error('authoring.revision');
 return value;
}

export function revisionedValue<T>(value:T,currentRevision=0):RevisionedValue<T>{
 return Object.freeze({revision:revision(currentRevision),value});
}

/** Validate the candidate before assigning a strictly next saved revision. */
export function saveRevision<T>(current:RevisionedValue<T>,baseRevision:number,draft:unknown,validate:(value:unknown)=>T):RevisionSave<T>{
 revision(baseRevision);
 if(baseRevision!==current.revision)return Object.freeze({kind:'conflict',current});
 return Object.freeze({kind:'saved',current:revisionedValue(validate(draft),current.revision+1)});
}
