import {defaultActionPolicy,validateActions} from '@kanbien/design-system';
import {useDesignSystem} from '../authoring/DesignSystemWorkspace';
export function usePreviewActions(_product:string,_design:string){const system=useDesignSystem();return {policy:system.patch.actions??system.baseline?.actions??defaultActionPolicy,identity:system.identity,notice:system.notice,save:(raw:Parameters<typeof validateActions>[0])=>{const value=validateActions(raw);system.update({actions:value});return value;}};}
