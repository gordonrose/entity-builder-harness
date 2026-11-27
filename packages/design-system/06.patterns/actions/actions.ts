import {LayoutInputError} from '../../validation.js';
import {controlSizes} from '@kanbien/design-system-contracts/foundations';
import {actionVariants} from '../../action-policy.js';
export {actionVariants} from '../../action-policy.js';
export const actionSizes = controlSizes;
export type ActionVariant = typeof actionVariants[number];
export type ActionSize = typeof actionSizes[number];
export function actionClass(variant: ActionVariant, size: ActionSize, fullWidth: boolean, className?: string): string {
  if (!actionVariants.includes(variant) || !actionSizes.includes(size)) throw new LayoutInputError('actions.props');
  return ['ds-action', `ds-action--${variant}`, `ds-action--${size}`, fullWidth && 'ds-action--full', className].filter(Boolean).join(' ');
}
