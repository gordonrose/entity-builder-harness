import { useId, type ReactNode } from 'react';
import { NativeTextInput, type NativeTextInputProps } from '../../05.primitives/TextControl/TextControl.js';
import { FieldFrame } from '../../06.patterns/fields/FieldFrame.js';
import { LayoutInputError } from '../../contracts.js';
import { useFieldAppearance } from '../../04.providers/fieldContext.js';
import { ControlSizingOverride as FieldControlSizing } from '../../04.providers/ControlSizingScope.js';
import { attributes, type FieldText, type Managed } from './fieldHelpers.js';

export type TextInputProps = Omit<NativeTextInputProps, Managed> & FieldText & {
  icon?: ReactNode;
  iconPosition?: 'start' | 'end';
};

export function TextInput({ controlSize, ...props }: TextInputProps) {
  return (
    <FieldControlSizing size={controlSize}>
      <TextInputControl {...props} />
    </FieldControlSizing>
  );
}

function TextInputControl({
  label,
  helperText,
  error,
  id,
  className,
  'aria-describedby': described,
  required,
  icon,
  iconPosition = 'start',
  ...props
}: Omit<TextInputProps, 'controlSize'>) {
  const generated = useId(),
    fieldId = id ?? 'field-' + generated;
  const attrs = attributes(props, fieldId, label, helperText, error, described, className);
  const policy = useFieldAppearance('text');
  if (!['start', 'end'].includes(iconPosition)) throw new LayoutInputError('fields.props');

  return (
    <FieldFrame
      kind="text"
      id={fieldId}
      label={label}
      required={required}
      helperText={helperText}
      error={error}
    >
      <span
        className="ds-text-field-surface"
        data-field-icon={icon ? iconPosition : undefined}
      >
        <NativeTextInput
          {...props}
          {...attrs}
          placeholder={
            policy.labelPlacement === 'replacement' || policy.floatingLabel || policy.disappearingLabel
              ? (props.placeholder || ' ')
              : props.placeholder
          }
          required={required}
        />
        {icon && <span className="ds-field__icon" aria-hidden="true">{icon}</span>}
      </span>
    </FieldFrame>
  );
}
