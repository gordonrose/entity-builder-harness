import type {ReactNode} from 'react';
import {NativeButton, NativeLink, type NativeButtonProps, type NativeLinkProps} from '../../05.primitives/Action/Action.js';
import {actionClass, type ActionVariant, type ActionSize} from '../../06.patterns/actions/actions.js';
import {LayoutInputError} from '../../validation.js';

type Appearance = {variant?: ActionVariant; size?: ActionSize; fullWidth?: boolean};
export type ButtonProps = NativeButtonProps & Appearance & {children: ReactNode; startIcon?: ReactNode; endIcon?: ReactNode};
export function Button({variant = 'primary', size = 'medium', fullWidth = false, className, children, startIcon, endIcon, ...props}: ButtonProps) {
  return <NativeButton {...props} className={actionClass(variant, size, fullWidth, className)}>
    {props.loading && <span className="ds-action-indicator" aria-hidden="true">
      <span className="ds-action-spinner"/>
      <span className="ds-action-double-ring"/>
      <span className="ds-action-orbit"/>
      <span className="ds-action-bounce"><i/><i/><i/></span>
      <span className="ds-action-equalizer"><i/><i/><i/><i/></span>
    </span>}
    {!props.loading && startIcon != null && <span className="ds-action-icon" aria-hidden="true">{startIcon}</span>}
    <span className="ds-action-label">{children}</span>
    {endIcon != null && <span className="ds-action-icon" aria-hidden="true">{endIcon}</span>}
  </NativeButton>;
}
export type IconButtonProps = Omit<ButtonProps, 'aria-label' | 'fullWidth' | 'startIcon' | 'endIcon'> & {'aria-label': string};
export function IconButton({'aria-label': label, className, children, ...props}: IconButtonProps) {
  if (typeof label !== 'string' || !label.trim()) throw new LayoutInputError('actions.label');
  return <Button {...props} aria-label={label} className={['ds-action--icon', className].filter(Boolean).join(' ')}>
    <span aria-hidden="true">{children}</span>
  </Button>;
}
export type LinkProps = NativeLinkProps & Omit<Appearance, 'variant'> & {children: ReactNode; variant?: ActionVariant | 'inline'};
export function Link({variant = 'inline', size = 'medium', fullWidth = false, className, ...props}: LinkProps) {
  return <NativeLink {...props} className={variant === 'inline' ? ['ds-link', className].filter(Boolean).join(' ') : actionClass(variant, size, fullWidth, className)}/>;
}
