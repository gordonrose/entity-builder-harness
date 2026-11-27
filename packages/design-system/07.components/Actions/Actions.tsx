import {actionComponentDefaults} from '../../actions.js';
import type {ReactNode} from 'react';
import {NativeButton, NativeLink, type NativeButtonProps, type NativeLinkProps} from '../../05.primitives/Action/Action.js';
import {actionClass, type ActionVariant, type ActionSize} from '../../06.patterns/actions/actions.js';
import {LayoutInputError} from '../../validation.js';
import {useControlSizing} from '../../04.providers/ControlSizingScope.js';
import {defaultControlSizingPolicy} from '@kanbien/design-system-contracts/foundations';

type Appearance = {variant?: ActionVariant; size?: ActionSize; fullWidth?: boolean};
export type ButtonProps = NativeButtonProps & Appearance & {children: ReactNode; startIcon?: ReactNode; endIcon?: ReactNode};
export function Button({variant = actionComponentDefaults.buttonVariant, size,controlSize, fullWidth = actionComponentDefaults.fullWidth, className, children, startIcon, endIcon, ...props}: ButtonProps) {
  const inherited=useControlSizing();
  return <NativeButton {...props} controlSize={controlSize===undefined?(inherited?size:undefined):controlSize} className={actionClass(variant, size??defaultControlSizingPolicy.defaultSize, fullWidth, className)}>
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
export function Link({variant = actionComponentDefaults.linkVariant, size,controlSize, fullWidth = actionComponentDefaults.fullWidth, className, ...props}: LinkProps) {
  const inherited=useControlSizing();
  return <NativeLink {...props} controlSize={controlSize===undefined?(inherited?size:undefined):controlSize} className={variant === 'inline' ? ['ds-link', className].filter(Boolean).join(' ') : actionClass(variant, size??defaultControlSizingPolicy.defaultSize, fullWidth, className)}/>;
}
