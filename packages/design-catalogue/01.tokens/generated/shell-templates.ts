// Generated shell templates. Edit07.layout/shell-templates.json.
import type {ShellTemplate} from "../../shell-layout.types.js";
export const shellTemplates:readonly ShellTemplate[] = [
  {
    "id": "workspace",
    "version": 1,
    "label": "Workspace",
    "description": "Content-led title and sub-navigation, an eighth-width start navigation and a quarter-width end panel. Main fills the remaining body allocation.",
    "parameters": [
      "bars",
      "sides",
      "mainMinimum",
      "sideMinimum"
    ],
    "policy": {
      "schema": "kanbien.shell-layout/v1",
      "bars": {
        "title-bar": {
          "mode": "minimum",
          "padding": "0.75rem",
          "size": "3.5rem"
        },
        "sub-navigation": {
          "mode": "minimum",
          "padding": "0.5rem",
          "size": "2.5rem"
        },
        "bottom-navigation": null,
        "footer": {
          "mode": "content",
          "padding": "0.5rem"
        }
      },
      "sides": {
        "navigation-start": {
          "side": "start",
          "mode": "reflow",
          "width": "eighth"
        },
        "primary-panel": {
          "side": "end",
          "mode": "reflow",
          "width": "quarter"
        },
        "secondary-panel": null,
        "navigation-end": null
      },
      "mainMinimum": "20rem",
      "sideMinimum": "8rem"
    }
  },
  {
    "id": "editorial",
    "version": 1,
    "label": "Editorial",
    "description": "A generous title bar, natural footer and optional supplementary panels; an uncluttered full-width content starting point.",
    "parameters": [
      "bars",
      "sides",
      "mainMinimum",
      "sideMinimum"
    ],
    "policy": {
      "schema": "kanbien.shell-layout/v1",
      "bars": {
        "title-bar": {
          "mode": "minimum",
          "padding": "1rem",
          "size": "5rem"
        },
        "sub-navigation": null,
        "bottom-navigation": null,
        "footer": {
          "mode": "minimum",
          "padding": "0.75rem",
          "size": "3rem"
        }
      },
      "sides": {
        "navigation-start": null,
        "primary-panel": null,
        "secondary-panel": null,
        "navigation-end": null
      },
      "mainMinimum": "24rem",
      "sideMinimum": "8rem"
    }
  },
  {
    "id": "dashboard",
    "version": 1,
    "label": "Dashboard",
    "description": "A compact title bar, two sixth-width supporting panels and bottom navigation. Bars grow if text wraps; the middle uses the remaining height.",
    "parameters": [
      "bars",
      "sides",
      "mainMinimum",
      "sideMinimum"
    ],
    "policy": {
      "schema": "kanbien.shell-layout/v1",
      "bars": {
        "title-bar": {
          "mode": "minimum",
          "padding": "0.5rem",
          "size": "3rem"
        },
        "sub-navigation": null,
        "bottom-navigation": {
          "mode": "minimum",
          "padding": "0.5rem",
          "size": "3rem"
        },
        "footer": null
      },
      "sides": {
        "navigation-start": null,
        "primary-panel": {
          "side": "start",
          "mode": "reflow",
          "width": "sixth"
        },
        "secondary-panel": {
          "side": "end",
          "mode": "reflow",
          "width": "sixth"
        },
        "navigation-end": null
      },
      "mainMinimum": "20rem",
      "sideMinimum": "8rem"
    }
  },
  {
    "id": "workspace",
    "version": 2,
    "label": "Workspace",
    "description": "Content-led title and sub-navigation, an eighth-width start navigation and a quarter-width end panel. Main fills the remaining body allocation. Optional outer toolbar rails use1/24 or1/16 parent width.",
    "parameters": [
      "bars",
      "sides",
      "mainMinimum",
      "sideMinimum"
    ],
    "policy": {
      "schema": "kanbien.shell-layout/v2",
      "bars": {
        "title-bar": {
          "mode": "minimum",
          "padding": "0.75rem",
          "size": "3.5rem"
        },
        "sub-navigation": {
          "mode": "minimum",
          "padding": "0.5rem",
          "size": "2.5rem"
        },
        "bottom-navigation": null,
        "footer": {
          "mode": "content",
          "padding": "0.5rem"
        }
      },
      "sides": {
        "toolbar-start": null,
        "navigation-start": {
          "side": "start",
          "mode": "reflow",
          "width": "eighth"
        },
        "primary-panel": {
          "side": "end",
          "mode": "reflow",
          "width": "quarter"
        },
        "secondary-panel": null,
        "navigation-end": null,
        "toolbar-end": null
      },
      "mainMinimum": "20rem",
      "sideMinimum": "8rem"
    }
  },
  {
    "id": "editorial",
    "version": 2,
    "label": "Editorial",
    "description": "A generous title bar, natural footer and optional supplementary panels; an uncluttered full-width content starting point. Optional outer toolbar rails use1/24 or1/16 parent width.",
    "parameters": [
      "bars",
      "sides",
      "mainMinimum",
      "sideMinimum"
    ],
    "policy": {
      "schema": "kanbien.shell-layout/v2",
      "bars": {
        "title-bar": {
          "mode": "minimum",
          "padding": "1rem",
          "size": "5rem"
        },
        "sub-navigation": null,
        "bottom-navigation": null,
        "footer": {
          "mode": "minimum",
          "padding": "0.75rem",
          "size": "3rem"
        }
      },
      "sides": {
        "toolbar-start": null,
        "navigation-start": null,
        "primary-panel": null,
        "secondary-panel": null,
        "navigation-end": null,
        "toolbar-end": null
      },
      "mainMinimum": "24rem",
      "sideMinimum": "8rem"
    }
  },
  {
    "id": "dashboard",
    "version": 2,
    "label": "Dashboard",
    "description": "A compact title bar, two sixth-width supporting panels and bottom navigation. Bars grow if text wraps; the middle uses the remaining height. Optional outer toolbar rails use1/24 or1/16 parent width.",
    "parameters": [
      "bars",
      "sides",
      "mainMinimum",
      "sideMinimum"
    ],
    "policy": {
      "schema": "kanbien.shell-layout/v2",
      "bars": {
        "title-bar": {
          "mode": "minimum",
          "padding": "0.5rem",
          "size": "3rem"
        },
        "sub-navigation": null,
        "bottom-navigation": {
          "mode": "minimum",
          "padding": "0.5rem",
          "size": "3rem"
        },
        "footer": null
      },
      "sides": {
        "toolbar-start": null,
        "navigation-start": null,
        "primary-panel": {
          "side": "start",
          "mode": "reflow",
          "width": "sixth"
        },
        "secondary-panel": {
          "side": "end",
          "mode": "reflow",
          "width": "sixth"
        },
        "navigation-end": null,
        "toolbar-end": null
      },
      "mainMinimum": "20rem",
      "sideMinimum": "8rem"
    }
  },
  {
    "id": "workspace",
    "version": 3,
    "label": "Workspace",
    "description": "Content-led title and sub-navigation, an eighth-width start navigation and a quarter-width end panel. Main fills the remaining body allocation. Optional outer toolbar rails use1/24 or1/16 parent width.",
    "parameters": [
      "bars",
      "sides",
      "mainMinimum",
      "sideMinimum"
    ],
    "policy": {
      "schema": "kanbien.shell-layout/v3",
      "bars": {
        "title-bar": {
          "mode": "minimum",
          "padding": "0.75rem",
          "size": "3.5rem"
        },
        "sub-navigation": {
          "mode": "minimum",
          "padding": "0.5rem",
          "size": "2.5rem"
        },
        "bottom-navigation": null,
        "footer": {
          "mode": "content",
          "padding": "0.5rem"
        }
      },
      "sides": {
        "toolbar-start": null,
        "navigation-start": {
          "side": "start",
          "mode": "reflow",
          "width": "eighth"
        },
        "primary-panel": {
          "side": "end",
          "mode": "reflow",
          "width": "quarter"
        },
        "secondary-panel": null,
        "navigation-end": null,
        "toolbar-end": null
      },
      "mainMinimum": "20rem",
      "sideMinimum": "8rem"
    }
  },
  {
    "id": "editorial",
    "version": 3,
    "label": "Editorial",
    "description": "A generous title bar, natural footer and optional supplementary panels; an uncluttered full-width content starting point. Optional outer toolbar rails use1/24 or1/16 parent width.",
    "parameters": [
      "bars",
      "sides",
      "mainMinimum",
      "sideMinimum"
    ],
    "policy": {
      "schema": "kanbien.shell-layout/v3",
      "bars": {
        "title-bar": {
          "mode": "minimum",
          "padding": "1rem",
          "size": "5rem"
        },
        "sub-navigation": null,
        "bottom-navigation": null,
        "footer": {
          "mode": "minimum",
          "padding": "0.75rem",
          "size": "3rem"
        }
      },
      "sides": {
        "toolbar-start": null,
        "navigation-start": null,
        "primary-panel": null,
        "secondary-panel": null,
        "navigation-end": null,
        "toolbar-end": null
      },
      "mainMinimum": "24rem",
      "sideMinimum": "8rem"
    }
  },
  {
    "id": "dashboard",
    "version": 3,
    "label": "Dashboard",
    "description": "A compact title bar, two sixth-width supporting panels and bottom navigation. Bars grow if text wraps; the middle uses the remaining height. Optional outer toolbar rails use1/24 or1/16 parent width.",
    "parameters": [
      "bars",
      "sides",
      "mainMinimum",
      "sideMinimum"
    ],
    "policy": {
      "schema": "kanbien.shell-layout/v3",
      "bars": {
        "title-bar": {
          "mode": "minimum",
          "padding": "0.5rem",
          "size": "3rem"
        },
        "sub-navigation": null,
        "bottom-navigation": {
          "mode": "minimum",
          "padding": "0.5rem",
          "size": "3rem"
        },
        "footer": null
      },
      "sides": {
        "toolbar-start": null,
        "navigation-start": null,
        "primary-panel": {
          "side": "start",
          "mode": "reflow",
          "width": "sixth"
        },
        "secondary-panel": {
          "side": "end",
          "mode": "reflow",
          "width": "sixth"
        },
        "navigation-end": null,
        "toolbar-end": null
      },
      "mainMinimum": "20rem",
      "sideMinimum": "8rem"
    }
  },
  {
    "id": "editorial",
    "version": 4,
    "label": "Editorial",
    "description": "An uncluttered article starting point with optional reorderable panels and outer 1/24 or 1/32 toolbar rails.",
    "parameters": [
      "bars",
      "sides",
      "mainMinimum",
      "sideMinimum",
      "panelOrder"
    ],
    "policy": {
      "schema": "kanbien.shell-layout/v4",
      "bars": {
        "title-bar": {
          "mode": "minimum",
          "padding": "1rem",
          "size": "5rem"
        },
        "sub-navigation": null,
        "bottom-navigation": null,
        "footer": {
          "mode": "minimum",
          "padding": "0.75rem",
          "size": "3rem"
        }
      },
      "sides": {
        "toolbar-start": null,
        "navigation-start": null,
        "primary-panel": null,
        "secondary-panel": null,
        "navigation-end": null,
        "toolbar-end": null,
        "tertiary-panel": null
      },
      "mainMinimum": "24rem",
      "sideMinimum": "8rem",
      "panelOrder": [
        "primary-panel",
        "secondary-panel",
        "tertiary-panel"
      ]
    }
  },
  {
    "id": "dashboard",
    "version": 4,
    "label": "Dashboard",
    "description": "Three sixth-width supporting panels in a reorderable end band. Squeeze reserves main width; overlays follow the same sequence or cover the outer neighbour. Optional toolbar rails use 1/24 or 1/32.",
    "parameters": [
      "bars",
      "sides",
      "mainMinimum",
      "sideMinimum",
      "panelOrder"
    ],
    "policy": {
      "schema": "kanbien.shell-layout/v4",
      "bars": {
        "title-bar": {
          "mode": "minimum",
          "padding": "0.5rem",
          "size": "3rem"
        },
        "sub-navigation": null,
        "bottom-navigation": {
          "mode": "minimum",
          "padding": "0.5rem",
          "size": "3rem"
        },
        "footer": null
      },
      "sides": {
        "toolbar-start": null,
        "navigation-start": null,
        "primary-panel": {
          "side": "end",
          "mode": "reflow",
          "width": "sixth"
        },
        "secondary-panel": {
          "side": "end",
          "mode": "reflow",
          "width": "sixth"
        },
        "navigation-end": null,
        "toolbar-end": null,
        "tertiary-panel": {
          "side": "end",
          "mode": "reflow",
          "width": "sixth"
        }
      },
      "mainMinimum": "20rem",
      "sideMinimum": "8rem",
      "panelOrder": [
        "primary-panel",
        "secondary-panel",
        "tertiary-panel"
      ]
    }
  }
];
