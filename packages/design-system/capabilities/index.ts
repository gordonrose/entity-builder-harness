export {capabilityFamilies,type CapabilityFamily,type CapabilitySetting,type CapabilityContract} from './contract.js';
import {panelCapability} from './surfaces-and-spaces/panel.js';
export {panelCapability,validatePanelSettings} from './surfaces-and-spaces/panel.js';
/** Empty groups are deliberately not claims of migrated layout/form contracts. */
export const capabilitiesByFamily=Object.freeze({
 layout:Object.freeze([]),
 'surfaces-and-spaces':Object.freeze([panelCapability]),
 'form-controls':Object.freeze([]),
});
