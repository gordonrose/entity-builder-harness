import type {PerformanceOperationDefinition} from '@kanbien/platform-contracts/frontend-performance';
export const consumerPerformanceOperations=Object.freeze([
 Object.freeze({name:'page.ready',category:'page',precision:'app-ready-estimate'}),
] as const satisfies readonly PerformanceOperationDefinition[]);
