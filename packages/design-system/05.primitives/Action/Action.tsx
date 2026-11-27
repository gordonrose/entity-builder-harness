import type {ComponentPropsWithRef,CSSProperties} from 'react';
import {LayoutInputError} from '../../validation.js';
import {controlSizingVariables,type ControlSizeSelection} from '@kanbien/design-system-contracts/foundations';
import {useControlSizing} from '../../04.providers/ControlSizingScope.js';
import {actionFocusVariables} from '../../action-policy.js';

export type NativeButtonProps = Omit<ComponentPropsWithRef<'button'>, 'style' | 'dangerouslySetInnerHTML'> & {loading?: boolean;controlSize?:ControlSizeSelection|undefined};
export function NativeButton({loading = false, disabled = false, type = 'button', onClick,controlSize, ...props}: NativeButtonProps) {
  const sizing=useControlSizing(controlSize);
  if (Object.hasOwn(props, 'style') || Object.hasOwn(props, 'dangerouslySetInnerHTML')) throw new LayoutInputError('actions.props');
  return <button {...props} data-ds-control-size={sizing?.size} style={{...actionFocusVariables,...(sizing?controlSizingVariables(sizing):{})} as CSSProperties} type={type} disabled={disabled} aria-busy={loading || undefined}
    aria-disabled={disabled || loading || undefined} data-loading={loading || undefined}
    onClick={event => {
      if (disabled || loading) { event.preventDefault(); event.stopPropagation(); return; }
      onClick?.(event);
    }}/>;
}
export type NativeLinkProps = Omit<ComponentPropsWithRef<'a'>, 'href' | 'style' | 'dangerouslySetInnerHTML'> & {href: string;controlSize?:ControlSizeSelection|undefined};
export function NativeLink({href, target, rel,controlSize, ...props}: NativeLinkProps) {
  const sizing=useControlSizing(controlSize);
  if (Object.hasOwn(props, 'style') || Object.hasOwn(props, 'dangerouslySetInnerHTML') ||
      typeof href !== 'string' || !href.trim() || /[\s\x00-\x1f\x7f]/.test(href) ||
      (/^[^/?#]*:/.test(href) && !/^(https?:|mailto:|tel:)/i.test(href))) throw new LayoutInputError('actions.href');
  return <a {...props} data-ds-control-size={sizing?.size} style={{...actionFocusVariables,...(sizing?controlSizingVariables(sizing):{})} as CSSProperties} href={href} target={target}
    rel={target === '_blank' ? [...new Set([...(rel?.split(/\s+/) ?? []), 'noopener', 'noreferrer'])].join(' ') : rel}/>;
}
