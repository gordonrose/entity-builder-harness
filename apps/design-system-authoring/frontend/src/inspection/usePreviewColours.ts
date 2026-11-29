import {useDesignSystem} from '../authoring/DesignSystemWorkspace';
import {usePreviewDesign} from '../colour/usePreviewDesign';
import {sessionColourDefinition,validateSessionColours} from '../colour-session';
export function usePreviewColours(){const system=useDesignSystem(),{registry,design,template}=usePreviewDesign();return system.patch.colours??system.baseline?.colours??template?.colours??sessionColourDefinition(validateSessionColours({schema:'kanbien.preview-colours/v1',productId:registry.productId,designId:design,primary:'#EB7E00',secondary:'#D4EAFF',accent:'#002E51',theme:'light',treatments:{light:{},dark:{},desert:{}}},registry.productId,design));}
