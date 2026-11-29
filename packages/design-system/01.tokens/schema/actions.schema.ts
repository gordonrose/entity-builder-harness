// Build-time schema adapter; runtime imports the pure policy directly.
export {validateActions, defaultActionPolicy, actionDensities, actionHoverTypes, type ActionPolicy, type ActionDensity, type ActionHover} from '../../action-policy.js';
export {actionUnavailableTypes, actionProcessingTypes, actionPressedTypes, type ActionUnavailable, type ActionProcessing, type ActionPressed} from '../../action-policy.js';
export {resolveActionInteraction, type ActionInteraction, type ActionUnavailableDetails, type ActionProcessingDetails} from '../../action-policy.js';
export {actionColourStates, actionColourParts, type ActionColours, type ActionColourState, type ActionColourPart, type ActionColourVariant} from '../../action-colours.js';
