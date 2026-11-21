// Generated region templates. Edit07.layout and02.semantic sources.
import type {RegionTemplate} from "../../region-sizing.types.js";
export const regionTemplates:readonly RegionTemplate[] = [
  {
    "id": "navigation-compact",
    "version": 1,
    "label": "Navigation / compact",
    "description": "A fixed navigation slot. Excess content remains available by scrolling; this is not menu interaction behaviour.",
    "parameters": [
      "size",
      "padding"
    ],
    "policy": {
      "mode": "fixed",
      "padding": "0.5rem",
      "size": "4rem"
    }
  },
  {
    "id": "section-content",
    "version": 1,
    "label": "Section / content-led",
    "description": "Natural content height with section spacing. Longer or enlarged content grows the section.",
    "parameters": [
      "padding"
    ],
    "policy": {
      "mode": "content",
      "padding": "2rem"
    }
  },
  {
    "id": "hero-half-screen",
    "version": 1,
    "label": "Hero / half screen",
    "description": "At least half the small viewport, with a 20rem floor and 60rem minimum-target cap. Content may grow beyond that target.",
    "parameters": [
      "percent",
      "floor",
      "cap",
      "padding"
    ],
    "policy": {
      "mode": "viewport-minimum",
      "padding": "2rem",
      "viewport": "small",
      "percent": 50,
      "floor": "20rem",
      "cap": "60rem"
    }
  },
  {
    "id": "hero-full-screen",
    "version": 1,
    "label": "Hero / full screen",
    "description": "A full small-viewport minimum, subject to the same target bounds; no content is clipped to fit.",
    "parameters": [
      "percent",
      "floor",
      "cap",
      "padding"
    ],
    "policy": {
      "mode": "viewport-minimum",
      "padding": "2rem",
      "viewport": "small",
      "percent": 100,
      "floor": "20rem",
      "cap": "60rem"
    }
  },
  {
    "id": "dashboard-row-standard",
    "version": 1,
    "label": "Dashboard row / standard",
    "description": "A shared 16rem minimum. This sizes a region; it does not implement a dashboard or force equal-height sibling content.",
    "parameters": [
      "size",
      "padding"
    ],
    "policy": {
      "mode": "minimum",
      "padding": "0.5rem",
      "size": "16rem"
    }
  },
  {
    "id": "panel-fill-available",
    "version": 1,
    "label": "Panel / fill available",
    "description": "Fill the definite parent allocation below an intrinsic header and above a footer; scroll the body instead of the shell.",
    "parameters": [
      "padding"
    ],
    "policy": {
      "mode": "fill-parent",
      "padding": "0.5rem"
    }
  },
  {
    "id": "overlay-contained",
    "version": 1,
    "label": "Overlay / contained sizing",
    "description": "Content height capped at 40rem and the dynamic viewport minus outer gutters. Scrolling is supported; modal focus/dismissal behaviour is not implemented.",
    "parameters": [
      "percent",
      "gutter",
      "cap",
      "padding"
    ],
    "policy": {
      "mode": "bounded",
      "padding": "0.5rem",
      "viewport": "dynamic",
      "percent": 100,
      "gutter": "1rem",
      "cap": "40rem"
    }
  }
];
