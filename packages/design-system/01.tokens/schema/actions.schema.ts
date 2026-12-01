// Build-time schema adapter; runtime imports the pure policy directly.
export {validateActions, defaultActionPolicy, actionDensities, actionHoverTypes, type ActionPolicy, type ActionDensity, type ActionHover} from '../../contracts.js';
export {actionUnavailableTypes, actionProcessingTypes, actionPressedTypes, type ActionUnavailable, type ActionProcessing, type ActionPressed} from '../../contracts.js';
export {resolveActionInteraction, type ActionInteraction, type ActionUnavailableDetails, type ActionProcessingDetails} from '../../contracts.js';
export {actionColourStates, actionColourParts, type ActionColours, type ActionColourState, type ActionColourPart, type ActionColourVariant} from '../../contracts.js';
