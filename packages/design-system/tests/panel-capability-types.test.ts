import {panelCapability,capabilitiesByFamily,type CapabilityContract,type CapabilityFamily} from '@kanbien/design-system/capabilities';
import {defaultSidePanelPolicy,type SidePanelPolicy} from '../contracts.js';
const capability:CapabilityContract<SidePanelPolicy>=panelCapability;void capability;
const family:CapabilityFamily='surfaces-and-spaces';void family;void capabilitiesByFamily;
// @ts-expect-error The discovery object is immutable.
panelCapability.settings.side.values[0]='end';
// @ts-expect-error Fixed interactions are not settings.
panelCapability.settings.focusTrap;
// @ts-expect-error Application state is not policy.
const open:SidePanelPolicy={...defaultSidePanelPolicy,open:true};void open;
// @ts-expect-error Capabilities do not add presentation modes to existing policies.
const invented:SidePanelPolicy={...defaultSidePanelPolicy,mode:'diagonal-slide'};void invented;
// @ts-expect-error Families are closed.
const other:CapabilityFamily='anything';void other;
