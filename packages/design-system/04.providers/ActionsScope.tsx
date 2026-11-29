import {createContext,useContext,useMemo, type CSSProperties, type HTMLAttributes} from 'react';
import {useSettingsPolicy} from './settingsContext.js';
import {defaultActionPolicy, type ActionPolicy} from '../action-policy.js';
import {actionVariables} from '../actions.js';
import {LayoutInputError} from '../validation.js';
import {ColourContext} from './colourContext.js';

/** A complete local policy isolates nested scopes. Omission uses shared defaults. */
const Applied=createContext(false);
export function ActionsScope({policy = defaultActionPolicy, className, settings='inherit', ...props}:
  Omit<HTMLAttributes<HTMLDivElement>, 'style'> & {policy?: ActionPolicy;settings?:'inherit'|'local'}) {
  if (Object.hasOwn(props, 'style')) throw new LayoutInputError('actions.policy');
  const nested=useContext(Applied),baseline=useSettingsPolicy('actions',policy),effective=nested||settings==='local'?policy:baseline;
  const colours=useContext(ColourContext);
  const variables = useMemo(() => actionVariables(effective,colours), [effective,colours]);
  return <Applied.Provider value={true}><div {...props} data-ds-action-policy={JSON.stringify(effective)} className={['ds-actions', className].filter(Boolean).join(' ')} style={variables as CSSProperties}/></Applied.Provider>;
}
