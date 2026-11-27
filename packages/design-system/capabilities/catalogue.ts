import {panelHeaderCapability,tooltipSurfaceCapability,tooltipCapability} from '@kanbien/design-system-contracts';
import {panelCapability} from './surfaces-and-spaces/panel.js';
import {sideMenuPanelCapability} from './surfaces-and-spaces/side-menu-panel.js';
import {menuCapability} from './surfaces-and-spaces/menu.js';
import {navigationSurfaceCapability} from './surfaces-and-spaces/navigation-surface.js';
import {heightLimitCapability} from './layout/height-limits.js';
import {scrollBoundaryCapability} from './layout/scroll-boundary.js';

/** Only implemented entries are advertised; one height foundation is not all layouts. */
export const capabilitiesByFamily=Object.freeze({
 layout:Object.freeze([heightLimitCapability,scrollBoundaryCapability]),
 'surfaces-and-spaces':Object.freeze([panelCapability,sideMenuPanelCapability,menuCapability,navigationSurfaceCapability,panelHeaderCapability,tooltipSurfaceCapability,tooltipCapability]),
 'form-controls':Object.freeze([]),
});
