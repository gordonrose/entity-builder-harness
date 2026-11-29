import type {PerformanceOperationDefinition} from '@kanbien/platform-contracts/frontend-performance';

/** This first adoption measures the forms workspace; absent operations remain missing. */
export const cataloguePerformanceOperations = Object.freeze([
 Object.freeze({name:'page.ready',category:'page',precision:'app-ready-estimate'}),
 Object.freeze({name:'settings.open',category:'action',precision:'app-ready-estimate'}),
 Object.freeze({name:'field.selection.change',category:'action',precision:'app-ready-estimate'}),
 Object.freeze({name:'design.switch',category:'action',precision:'app-ready-estimate'}),
 Object.freeze({name:'save.feedback',category:'action',precision:'app-ready-estimate'}),
 Object.freeze({name:'save.complete',category:'remote',precision:'app-completion'}),
 Object.freeze({name:'publish.feedback',category:'action',precision:'app-ready-estimate'}),
 Object.freeze({name:'publish.complete',category:'remote',precision:'app-completion'}),
] as const satisfies readonly PerformanceOperationDefinition[]);
export type CatalogueOperation = typeof cataloguePerformanceOperations[number]['name'];
