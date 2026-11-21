import type {ComponentPropsWithRef} from 'react';
import {LayoutInputError} from '../../validation.js';

export type NativeButtonProps = Omit<ComponentPropsWithRef<'button'>, 'style' | 'dangerouslySetInnerHTML'> & {loading?: boolean};
export function NativeButton({loading = false, disabled = false, type = 'button', onClick, ...props}: NativeButtonProps) {
  if (Object.hasOwn(props, 'style') || Object.hasOwn(props, 'dangerouslySetInnerHTML')) throw new LayoutInputError('actions.props');
  return <button {...props} type={type} disabled={disabled} aria-busy={loading || undefined}
    aria-disabled={disabled || loading || undefined} data-loading={loading || undefined}
    onClick={event => {
      if (disabled || loading) { event.preventDefault(); event.stopPropagation(); return; }
      onClick?.(event);
    }}/>;
}
export type NativeLinkProps = Omit<ComponentPropsWithRef<'a'>, 'href' | 'style' | 'dangerouslySetInnerHTML'> & {href: string};
export function NativeLink({href, target, rel, ...props}: NativeLinkProps) {
  if (Object.hasOwn(props, 'style') || Object.hasOwn(props, 'dangerouslySetInnerHTML') ||
      typeof href !== 'string' || !href.trim() || /[\s\x00-\x1f\x7f]/.test(href) ||
      (/^[^/?#]*:/.test(href) && !/^(https?:|mailto:|tel:)/i.test(href))) throw new LayoutInputError('actions.href');
  return <a {...props} href={href} target={target}
    rel={target === '_blank' ? [...new Set([...(rel?.split(/\s+/) ?? []), 'noopener', 'noreferrer'])].join(' ') : rel}/>;
}
