import {defaultShadowPolicy,validateShadows} from '@kanbien/design-system';
import {useDesignSystem} from '../authoring/DesignSystemWorkspace';
export function usePreviewShadows(_product:string,_design:string){const system=useDesignSystem();return {policy:system.patch.shadows??system.baseline?.shadows??defaultShadowPolicy,notice:system.notice,setPolicy:(raw:Parameters<typeof validateShadows>[0])=>{const value=validateShadows(raw);system.update({shadows:value});return value;}};}
