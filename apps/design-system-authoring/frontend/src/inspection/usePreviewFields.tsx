import {createContext,useContext,type ReactNode} from 'react';
import {defaultFieldPolicy,validateFields} from '@kanbien/design-system';
import {useDesignSystem} from '../authoring/DesignSystemWorkspace';
function useFieldsState(){const system=useDesignSystem();return {policy:system.patch.fields??system.baseline?.fields??defaultFieldPolicy,identity:system.identity,notice:system.notice,save:(raw:Parameters<typeof validateFields>[0])=>{const value=validateFields(raw);system.update({fields:value});return value;}};}
const Context=createContext<ReturnType<typeof useFieldsState>|null>(null);
export function PreviewFieldsProvider({children}:{children:ReactNode}){const fields=useFieldsState();return <Context.Provider value={fields}><div style={{display:'contents'}} data-ds-field-policy={JSON.stringify(fields.policy)} data-ds-field-baseline={JSON.stringify(fields.policy)}>{children}</div></Context.Provider>;}
export function usePreviewFields(){const value=useContext(Context);if(!value)throw Error('Fields preview provider is missing');return value;}
