import {LayoutInputError} from '../../validation.js';
export const actionVariants = ['primary', 'secondary', 'quiet'] as const;
export const actionSizes = ['small', 'medium', 'large'] as const;
export type ActionVariant = typeof actionVariants[number];
export type ActionSize = typeof actionSizes[number];
export function actionClass(variant: ActionVariant, size: ActionSize, fullWidth: boolean, className?: string): string {
  if (!actionVariants.includes(variant) || !actionSizes.includes(size)) throw new LayoutInputError('actions.props');
  return ['ds-action', `ds-action--${variant}`, `ds-action--${size}`, fullWidth && 'ds-action--full', className].filter(Boolean).join(' ');
}
