import { createContext, useContext, useMemo, type CSSProperties, type HTMLAttributes } from 'react';
import { useSettingsPolicy } from './settingsContext.js';
import { defaultFieldPolicy, fieldVariables, validateFields, type FieldPolicy } from '../contracts.js';
import { FieldContext } from './fieldContext.js';
import { LayoutInputError } from '../contracts.js';

const Applied = createContext(false);

export function FieldsScope({
  policy = defaultFieldPolicy,
  settings = 'inherit',
  className,
  ...props
}: Omit<HTMLAttributes<HTMLDivElement>, 'style'> & {
  policy?: FieldPolicy;
  settings?: 'inherit' | 'local';
}) {
  if (Object.hasOwn(props, 'style')) throw new LayoutInputError('fields.props');

  const nested = useContext(Applied),
    baseline = useSettingsPolicy('fields', policy),
    effective = nested || settings === 'local' ? policy : baseline ?? policy;
  const variables = useMemo(() => fieldVariables(effective), [effective]);
  const validated = useMemo(() => validateFields(effective), [effective]);

  return (
    <Applied.Provider value={true}>
      <FieldContext.Provider value={validated}>
        <div
          {...props}
          className={['ds-fields', className].filter(Boolean).join(' ')}
          data-ds-field-policy={JSON.stringify(effective)}
          style={variables as CSSProperties}
        />
      </FieldContext.Provider>
    </Applied.Provider>
  );
}
