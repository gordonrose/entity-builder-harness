// Generated selected runtime policies only; no authoring catalogue.
import {defineRuntimeColour} from "@kanbien/design-system/colour";
export const colourDefinitions = [
  {
    "schema": "kanbien.runtime-colour/v5",
    "productId": "kanbien-platform",
    "designId": "kanbien-default",
    "recipe": "neutral--same-hue",
    "recipeVersion": 4,
    "engineVersion": "oklch-srgb-v7",
    "selection": {
      "primary": "#2563EB",
      "secondary": null,
      "theme": "light"
    },
    "policy": {
      "schema": "kanbien.colour-policy/v6",
      "themes": {
        "light": {
          "schema": "kanbien.colour-policy/v4",
          "direction": "neutral",
          "strategy": "same-hue",
          "defaultFamily": "neutral-slate",
          "palettes": [
            {
              "id": "neutral-slate",
              "label": "Slate and copper",
              "primaryAnchors": [
                "#355C7D"
              ],
              "secondaryAnchors": [
                "#336E70"
              ],
              "accentAnchors": [
                "#B87538"
              ],
              "neutral": "#EEF2F6",
              "surfaces": {
                "page": "#EEF2F6",
                "section": "#DCE5EE",
                "raised": "#FFFFFF",
                "banner": "#355C7D"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.15,
              "shadowChroma": 0.4
            },
            {
              "id": "neutral-sage",
              "label": "Balanced sage",
              "primaryAnchors": [
                "#526256"
              ],
              "secondaryAnchors": [
                "#6E704E"
              ],
              "accentAnchors": [
                "#9A586C"
              ],
              "neutral": "#E9EFE5",
              "surfaces": {
                "page": "#E9EFE5",
                "section": "#D4E0CD",
                "raised": "#F8FBF4",
                "banner": "#526256"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.15,
              "shadowChroma": 0.4
            },
            {
              "id": "neutral-clay",
              "label": "Quiet clay",
              "primaryAnchors": [
                "#9A6249"
              ],
              "secondaryAnchors": [
                "#9A8051"
              ],
              "accentAnchors": [
                "#4F6F8F"
              ],
              "neutral": "#F2E7D6",
              "surfaces": {
                "page": "#F2E7D6",
                "section": "#E5D1B5",
                "raised": "#FFFAF0",
                "banner": "#9A6249"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.15,
              "shadowChroma": 0.4
            }
          ],
          "compositions": [
            {
              "family": "neutral-clay",
              "request": "#DC2626",
              "palette": {
                "id": "neutral-clay-red",
                "label": "Quiet clay / Graphite",
                "primaryAnchors": [
                  "#59311F"
                ],
                "secondaryAnchors": [
                  "#654F25"
                ],
                "accentAnchors": [
                  "#266CAA"
                ],
                "neutral": "#F2E7D6",
                "surfaces": {
                  "page": "#F2E7D6",
                  "section": "#E5D1B5",
                  "raised": "#FFFAF0",
                  "banner": "#59311F"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.12,
                "shadowChroma": 0.35
              }
            },
            {
              "family": "neutral-clay",
              "request": "#EA580C",
              "palette": {
                "id": "neutral-clay-orange",
                "label": "Quiet clay / Slate glaze",
                "primaryAnchors": [
                  "#73442E"
                ],
                "secondaryAnchors": [
                  "#776037"
                ],
                "accentAnchors": [
                  "#387DBC"
                ],
                "neutral": "#F2E7D6",
                "surfaces": {
                  "page": "#F2E7D6",
                  "section": "#E5D1B5",
                  "raised": "#FFFAF0",
                  "banner": "#73442E"
                },
                "lightness": [
                  0.99,
                  0.910833,
                  0.831667,
                  0.7525,
                  0.673333,
                  0.594167,
                  0.515,
                  0.41625,
                  0.3175,
                  0.21875,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.145,
                "shadowChroma": 0.4125
              }
            },
            {
              "family": "neutral-clay",
              "request": "#D97706",
              "palette": {
                "id": "neutral-clay-amber",
                "label": "Quiet clay / Mineral print",
                "primaryAnchors": [
                  "#8F583F"
                ],
                "secondaryAnchors": [
                  "#8B7243"
                ],
                "accentAnchors": [
                  "#498ECE"
                ],
                "neutral": "#F2E7D6",
                "surfaces": {
                  "page": "#F2E7D6",
                  "section": "#E5D1B5",
                  "raised": "#FFFAF0",
                  "banner": "#8F583F"
                },
                "lightness": [
                  0.99,
                  0.923333,
                  0.856667,
                  0.79,
                  0.723333,
                  0.656667,
                  0.59,
                  0.4725,
                  0.355,
                  0.2375,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.17,
                "shadowChroma": 0.475
              }
            },
            {
              "family": "neutral-clay",
              "request": "#EAB308",
              "palette": {
                "id": "neutral-clay-yellow",
                "label": "Quiet clay / Soft paper",
                "primaryAnchors": [
                  "#AB6C50"
                ],
                "secondaryAnchors": [
                  "#A1844F"
                ],
                "accentAnchors": [
                  "#5A9FE1"
                ],
                "neutral": "#F2E7D6",
                "surfaces": {
                  "page": "#F2E7D6",
                  "section": "#E5D1B5",
                  "raised": "#FFFAF0",
                  "banner": "#AB6C50"
                },
                "lightness": [
                  0.99,
                  0.935833,
                  0.881667,
                  0.8275,
                  0.773333,
                  0.719167,
                  0.665,
                  0.52875,
                  0.3925,
                  0.25625,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.195,
                "shadowChroma": 0.5375
              }
            },
            {
              "family": "neutral-sage",
              "request": "#65A30D",
              "palette": {
                "id": "neutral-sage-lime",
                "label": "Balanced sage / Graphite",
                "primaryAnchors": [
                  "#2A4432"
                ],
                "secondaryAnchors": [
                  "#545629"
                ],
                "accentAnchors": [
                  "#9F4765"
                ],
                "neutral": "#E9EFE5",
                "surfaces": {
                  "page": "#E9EFE5",
                  "section": "#D4E0CD",
                  "raised": "#F8FBF4",
                  "banner": "#2A4432"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.12,
                "shadowChroma": 0.35
              }
            },
            {
              "family": "neutral-sage",
              "request": "#16A34A",
              "palette": {
                "id": "neutral-sage-green",
                "label": "Balanced sage / Mineral print",
                "primaryAnchors": [
                  "#546F5B"
                ],
                "secondaryAnchors": [
                  "#777A4C"
                ],
                "accentAnchors": [
                  "#C36885"
                ],
                "neutral": "#E9EFE5",
                "surfaces": {
                  "page": "#E9EFE5",
                  "section": "#D4E0CD",
                  "raised": "#F8FBF4",
                  "banner": "#546F5B"
                },
                "lightness": [
                  0.99,
                  0.923333,
                  0.856667,
                  0.79,
                  0.723333,
                  0.656667,
                  0.59,
                  0.4725,
                  0.355,
                  0.2375,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.17,
                "shadowChroma": 0.475
              }
            },
            {
              "family": "neutral-sage",
              "request": "#0D9488",
              "palette": {
                "id": "neutral-sage-teal",
                "label": "Balanced sage / Porcelain",
                "primaryAnchors": [
                  "#819E88"
                ],
                "secondaryAnchors": [
                  "#9DA070"
                ],
                "accentAnchors": [
                  "#E989A6"
                ],
                "neutral": "#E9EFE5",
                "surfaces": {
                  "page": "#E9EFE5",
                  "section": "#D4E0CD",
                  "raised": "#F8FBF4",
                  "banner": "#819E88"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.22,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "neutral-slate",
              "request": "#0891B2",
              "palette": {
                "id": "neutral-slate-cyan",
                "label": "Slate and copper / Graphite",
                "primaryAnchors": [
                  "#224059"
                ],
                "secondaryAnchors": [
                  "#1A5D60"
                ],
                "accentAnchors": [
                  "#995504"
                ],
                "neutral": "#EEF2F6",
                "surfaces": {
                  "page": "#EEF2F6",
                  "section": "#DCE5EE",
                  "raised": "#FFFFFF",
                  "banner": "#224059"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.12,
                "shadowChroma": 0.35
              }
            },
            {
              "family": "neutral-slate",
              "request": "#2563EB",
              "palette": {
                "id": "neutral-slate-blue",
                "label": "Slate and copper / Slate glaze",
                "primaryAnchors": [
                  "#395D7B"
                ],
                "secondaryAnchors": [
                  "#367578"
                ],
                "accentAnchors": [
                  "#B16B27"
                ],
                "neutral": "#EEF2F6",
                "surfaces": {
                  "page": "#EEF2F6",
                  "section": "#DCE5EE",
                  "raised": "#FFFFFF",
                  "banner": "#395D7B"
                },
                "lightness": [
                  0.99,
                  0.915,
                  0.84,
                  0.765,
                  0.69,
                  0.615,
                  0.54,
                  0.435,
                  0.33,
                  0.225,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.153333,
                "shadowChroma": 0.433333
              }
            },
            {
              "family": "neutral-slate",
              "request": "#4F46E5",
              "palette": {
                "id": "neutral-slate-indigo",
                "label": "Slate and copper / Chalk board",
                "primaryAnchors": [
                  "#507BA0"
                ],
                "secondaryAnchors": [
                  "#4F8E91"
                ],
                "accentAnchors": [
                  "#C98140"
                ],
                "neutral": "#EEF2F6",
                "surfaces": {
                  "page": "#EEF2F6",
                  "section": "#DCE5EE",
                  "raised": "#FFFFFF",
                  "banner": "#507BA0"
                },
                "lightness": [
                  0.99,
                  0.931667,
                  0.873333,
                  0.815,
                  0.756667,
                  0.698333,
                  0.64,
                  0.51,
                  0.38,
                  0.25,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.186667,
                "shadowChroma": 0.516667
              }
            },
            {
              "family": "neutral-slate",
              "request": "#9333EA",
              "palette": {
                "id": "neutral-slate-purple",
                "label": "Slate and copper / Porcelain",
                "primaryAnchors": [
                  "#699BC6"
                ],
                "secondaryAnchors": [
                  "#60AAAC"
                ],
                "accentAnchors": [
                  "#E6964D"
                ],
                "neutral": "#EEF2F6",
                "surfaces": {
                  "page": "#EEF2F6",
                  "section": "#DCE5EE",
                  "raised": "#FFFFFF",
                  "banner": "#699BC6"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.22,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "neutral-clay",
              "request": "#DB2777",
              "palette": {
                "id": "neutral-clay-pink",
                "label": "Quiet clay / Porcelain",
                "primaryAnchors": [
                  "#C88162"
                ],
                "secondaryAnchors": [
                  "#B6965B"
                ],
                "accentAnchors": [
                  "#6CB0F3"
                ],
                "neutral": "#F2E7D6",
                "surfaces": {
                  "page": "#F2E7D6",
                  "section": "#E5D1B5",
                  "raised": "#FFFAF0",
                  "banner": "#C88162"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.22,
                "shadowChroma": 0.6
              }
            }
          ]
        },
        "dark": {
          "schema": "kanbien.colour-policy/v4",
          "direction": "neutral",
          "strategy": "same-hue",
          "defaultFamily": "neutral-slate",
          "palettes": [
            {
              "id": "neutral-slate",
              "label": "Slate and copper",
              "primaryAnchors": [
                "#244B6B"
              ],
              "secondaryAnchors": [
                "#336E70"
              ],
              "accentAnchors": [
                "#B87538"
              ],
              "neutral": "#07090B",
              "surfaces": {
                "page": "#07090B",
                "section": "#0F1215",
                "raised": "#171B1F",
                "banner": "#111418"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.3,
              "shadowChroma": 0.6
            },
            {
              "id": "neutral-sage",
              "label": "Balanced sage",
              "primaryAnchors": [
                "#3D4C41"
              ],
              "secondaryAnchors": [
                "#6E704E"
              ],
              "accentAnchors": [
                "#9A586C"
              ],
              "neutral": "#070A08",
              "surfaces": {
                "page": "#070A08",
                "section": "#0F1310",
                "raised": "#171C18",
                "banner": "#111512"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.3,
              "shadowChroma": 0.6
            },
            {
              "id": "neutral-clay",
              "label": "Quiet clay",
              "primaryAnchors": [
                "#6B381F"
              ],
              "secondaryAnchors": [
                "#9A8051"
              ],
              "accentAnchors": [
                "#4F6F8F"
              ],
              "neutral": "#0B0807",
              "surfaces": {
                "page": "#0B0807",
                "section": "#15110F",
                "raised": "#1F1917",
                "banner": "#171311"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.3,
              "shadowChroma": 0.6
            }
          ],
          "compositions": [
            {
              "family": "neutral-clay",
              "request": "#DC2626",
              "palette": {
                "id": "neutral-clay-red",
                "label": "Quiet clay / Graphite",
                "primaryAnchors": [
                  "#59311F"
                ],
                "secondaryAnchors": [
                  "#654F25"
                ],
                "accentAnchors": [
                  "#266CAA"
                ],
                "neutral": "#0B0807",
                "surfaces": {
                  "page": "#0B0807",
                  "section": "#15110F",
                  "raised": "#1F1917",
                  "banner": "#171311"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "neutral-clay",
              "request": "#EA580C",
              "palette": {
                "id": "neutral-clay-orange",
                "label": "Quiet clay / Slate glaze",
                "primaryAnchors": [
                  "#683A24"
                ],
                "secondaryAnchors": [
                  "#776037"
                ],
                "accentAnchors": [
                  "#387DBC"
                ],
                "neutral": "#0B0807",
                "surfaces": {
                  "page": "#0B0807",
                  "section": "#15110F",
                  "raised": "#1F1917",
                  "banner": "#171311"
                },
                "lightness": [
                  0.99,
                  0.910833,
                  0.831667,
                  0.7525,
                  0.673333,
                  0.594167,
                  0.515,
                  0.41625,
                  0.3175,
                  0.21875,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "neutral-clay",
              "request": "#D97706",
              "palette": {
                "id": "neutral-clay-amber",
                "label": "Quiet clay / Mineral print",
                "primaryAnchors": [
                  "#6B381F"
                ],
                "secondaryAnchors": [
                  "#8B7243"
                ],
                "accentAnchors": [
                  "#498ECE"
                ],
                "neutral": "#0B0807",
                "surfaces": {
                  "page": "#0B0807",
                  "section": "#15110F",
                  "raised": "#1F1917",
                  "banner": "#171311"
                },
                "lightness": [
                  0.99,
                  0.923333,
                  0.856667,
                  0.79,
                  0.723333,
                  0.656667,
                  0.59,
                  0.4725,
                  0.355,
                  0.2375,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "neutral-clay",
              "request": "#EAB308",
              "palette": {
                "id": "neutral-clay-yellow",
                "label": "Quiet clay / Soft paper",
                "primaryAnchors": [
                  "#6F351A"
                ],
                "secondaryAnchors": [
                  "#A1844F"
                ],
                "accentAnchors": [
                  "#5A9FE1"
                ],
                "neutral": "#0B0807",
                "surfaces": {
                  "page": "#0B0807",
                  "section": "#15110F",
                  "raised": "#1F1917",
                  "banner": "#171311"
                },
                "lightness": [
                  0.99,
                  0.935833,
                  0.881667,
                  0.8275,
                  0.773333,
                  0.719167,
                  0.665,
                  0.52875,
                  0.3925,
                  0.25625,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "neutral-sage",
              "request": "#65A30D",
              "palette": {
                "id": "neutral-sage-lime",
                "label": "Balanced sage / Graphite",
                "primaryAnchors": [
                  "#2A4432"
                ],
                "secondaryAnchors": [
                  "#545629"
                ],
                "accentAnchors": [
                  "#9F4765"
                ],
                "neutral": "#070A08",
                "surfaces": {
                  "page": "#070A08",
                  "section": "#0F1310",
                  "raised": "#171C18",
                  "banner": "#111512"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "neutral-sage",
              "request": "#16A34A",
              "palette": {
                "id": "neutral-sage-green",
                "label": "Balanced sage / Mineral print",
                "primaryAnchors": [
                  "#354F3C"
                ],
                "secondaryAnchors": [
                  "#777A4C"
                ],
                "accentAnchors": [
                  "#C36885"
                ],
                "neutral": "#070A08",
                "surfaces": {
                  "page": "#070A08",
                  "section": "#0F1310",
                  "raised": "#171C18",
                  "banner": "#111512"
                },
                "lightness": [
                  0.99,
                  0.923333,
                  0.856667,
                  0.79,
                  0.723333,
                  0.656667,
                  0.59,
                  0.4725,
                  0.355,
                  0.2375,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "neutral-sage",
              "request": "#0D9488",
              "palette": {
                "id": "neutral-sage-teal",
                "label": "Balanced sage / Porcelain",
                "primaryAnchors": [
                  "#354F3C"
                ],
                "secondaryAnchors": [
                  "#9DA070"
                ],
                "accentAnchors": [
                  "#E989A6"
                ],
                "neutral": "#070A08",
                "surfaces": {
                  "page": "#070A08",
                  "section": "#0F1310",
                  "raised": "#171C18",
                  "banner": "#111512"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "neutral-slate",
              "request": "#0891B2",
              "palette": {
                "id": "neutral-slate-cyan",
                "label": "Slate and copper / Graphite",
                "primaryAnchors": [
                  "#224059"
                ],
                "secondaryAnchors": [
                  "#1A5D60"
                ],
                "accentAnchors": [
                  "#995504"
                ],
                "neutral": "#07090B",
                "surfaces": {
                  "page": "#07090B",
                  "section": "#0F1215",
                  "raised": "#171B1F",
                  "banner": "#111418"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "neutral-slate",
              "request": "#2563EB",
              "palette": {
                "id": "neutral-slate-blue",
                "label": "Slate and copper / Slate glaze",
                "primaryAnchors": [
                  "#274B68"
                ],
                "secondaryAnchors": [
                  "#367578"
                ],
                "accentAnchors": [
                  "#B16B27"
                ],
                "neutral": "#07090B",
                "surfaces": {
                  "page": "#07090B",
                  "section": "#0F1215",
                  "raised": "#171B1F",
                  "banner": "#111418"
                },
                "lightness": [
                  0.99,
                  0.915,
                  0.84,
                  0.765,
                  0.69,
                  0.615,
                  0.54,
                  0.435,
                  0.33,
                  0.225,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "neutral-slate",
              "request": "#4F46E5",
              "palette": {
                "id": "neutral-slate-indigo",
                "label": "Slate and copper / Chalk board",
                "primaryAnchors": [
                  "#214B6D"
                ],
                "secondaryAnchors": [
                  "#4F8E91"
                ],
                "accentAnchors": [
                  "#C98140"
                ],
                "neutral": "#07090B",
                "surfaces": {
                  "page": "#07090B",
                  "section": "#0F1215",
                  "raised": "#171B1F",
                  "banner": "#111418"
                },
                "lightness": [
                  0.99,
                  0.931667,
                  0.873333,
                  0.815,
                  0.756667,
                  0.698333,
                  0.64,
                  0.51,
                  0.38,
                  0.25,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "neutral-slate",
              "request": "#9333EA",
              "palette": {
                "id": "neutral-slate-purple",
                "label": "Slate and copper / Porcelain",
                "primaryAnchors": [
                  "#194B72"
                ],
                "secondaryAnchors": [
                  "#60AAAC"
                ],
                "accentAnchors": [
                  "#E6964D"
                ],
                "neutral": "#07090B",
                "surfaces": {
                  "page": "#07090B",
                  "section": "#0F1215",
                  "raised": "#171B1F",
                  "banner": "#111418"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "neutral-clay",
              "request": "#DB2777",
              "palette": {
                "id": "neutral-clay-pink",
                "label": "Quiet clay / Porcelain",
                "primaryAnchors": [
                  "#723314"
                ],
                "secondaryAnchors": [
                  "#B6965B"
                ],
                "accentAnchors": [
                  "#6CB0F3"
                ],
                "neutral": "#0B0807",
                "surfaces": {
                  "page": "#0B0807",
                  "section": "#15110F",
                  "raised": "#1F1917",
                  "banner": "#171311"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            }
          ]
        },
        "desert": {
          "schema": "kanbien.colour-policy/v4",
          "direction": "neutral",
          "strategy": "same-hue",
          "defaultFamily": "neutral-slate",
          "palettes": [
            {
              "id": "neutral-slate",
              "label": "Slate and copper",
              "primaryAnchors": [
                "#355C7D"
              ],
              "secondaryAnchors": [
                "#336E70"
              ],
              "accentAnchors": [
                "#B87538"
              ],
              "neutral": "#F7F0E4",
              "surfaces": {
                "page": "#F7F0E4",
                "section": "#EDE0CB",
                "raised": "#FFFBF4",
                "banner": "#355C7D"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.15,
              "shadowChroma": 0.4
            },
            {
              "id": "neutral-sage",
              "label": "Balanced sage",
              "primaryAnchors": [
                "#526256"
              ],
              "secondaryAnchors": [
                "#6E704E"
              ],
              "accentAnchors": [
                "#9A586C"
              ],
              "neutral": "#F6EDDF",
              "surfaces": {
                "page": "#F6EDDF",
                "section": "#EFE2CF",
                "raised": "#FEF8EF",
                "banner": "#526256"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.15,
              "shadowChroma": 0.4
            },
            {
              "id": "neutral-clay",
              "label": "Quiet clay",
              "primaryAnchors": [
                "#9A6249"
              ],
              "secondaryAnchors": [
                "#9A8051"
              ],
              "accentAnchors": [
                "#4F6F8F"
              ],
              "neutral": "#F8F1E7",
              "surfaces": {
                "page": "#F8F1E7",
                "section": "#EDE1D0",
                "raised": "#FFFAF2",
                "banner": "#9A6249"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.15,
              "shadowChroma": 0.4
            }
          ],
          "compositions": [
            {
              "family": "neutral-clay",
              "request": "#DC2626",
              "palette": {
                "id": "neutral-clay-red",
                "label": "Quiet clay / Graphite",
                "primaryAnchors": [
                  "#59311F"
                ],
                "secondaryAnchors": [
                  "#654F25"
                ],
                "accentAnchors": [
                  "#266CAA"
                ],
                "neutral": "#F8F1E7",
                "surfaces": {
                  "page": "#F8F1E7",
                  "section": "#EDE1D0",
                  "raised": "#FFFAF2",
                  "banner": "#59311F"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.12,
                "shadowChroma": 0.35
              }
            },
            {
              "family": "neutral-clay",
              "request": "#EA580C",
              "palette": {
                "id": "neutral-clay-orange",
                "label": "Quiet clay / Slate glaze",
                "primaryAnchors": [
                  "#73442E"
                ],
                "secondaryAnchors": [
                  "#776037"
                ],
                "accentAnchors": [
                  "#387DBC"
                ],
                "neutral": "#F8F1E7",
                "surfaces": {
                  "page": "#F8F1E7",
                  "section": "#EDE1D0",
                  "raised": "#FFFAF2",
                  "banner": "#73442E"
                },
                "lightness": [
                  0.99,
                  0.910833,
                  0.831667,
                  0.7525,
                  0.673333,
                  0.594167,
                  0.515,
                  0.41625,
                  0.3175,
                  0.21875,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.145,
                "shadowChroma": 0.4125
              }
            },
            {
              "family": "neutral-clay",
              "request": "#D97706",
              "palette": {
                "id": "neutral-clay-amber",
                "label": "Quiet clay / Mineral print",
                "primaryAnchors": [
                  "#8F583F"
                ],
                "secondaryAnchors": [
                  "#8B7243"
                ],
                "accentAnchors": [
                  "#498ECE"
                ],
                "neutral": "#F8F1E7",
                "surfaces": {
                  "page": "#F8F1E7",
                  "section": "#EDE1D0",
                  "raised": "#FFFAF2",
                  "banner": "#8F583F"
                },
                "lightness": [
                  0.99,
                  0.923333,
                  0.856667,
                  0.79,
                  0.723333,
                  0.656667,
                  0.59,
                  0.4725,
                  0.355,
                  0.2375,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.17,
                "shadowChroma": 0.475
              }
            },
            {
              "family": "neutral-clay",
              "request": "#EAB308",
              "palette": {
                "id": "neutral-clay-yellow",
                "label": "Quiet clay / Soft paper",
                "primaryAnchors": [
                  "#AB6C50"
                ],
                "secondaryAnchors": [
                  "#A1844F"
                ],
                "accentAnchors": [
                  "#5A9FE1"
                ],
                "neutral": "#F8F1E7",
                "surfaces": {
                  "page": "#F8F1E7",
                  "section": "#EDE1D0",
                  "raised": "#FFFAF2",
                  "banner": "#AB6C50"
                },
                "lightness": [
                  0.99,
                  0.935833,
                  0.881667,
                  0.8275,
                  0.773333,
                  0.719167,
                  0.665,
                  0.52875,
                  0.3925,
                  0.25625,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.195,
                "shadowChroma": 0.5375
              }
            },
            {
              "family": "neutral-sage",
              "request": "#65A30D",
              "palette": {
                "id": "neutral-sage-lime",
                "label": "Balanced sage / Graphite",
                "primaryAnchors": [
                  "#2A4432"
                ],
                "secondaryAnchors": [
                  "#545629"
                ],
                "accentAnchors": [
                  "#9F4765"
                ],
                "neutral": "#F6EDDF",
                "surfaces": {
                  "page": "#F6EDDF",
                  "section": "#EFE2CF",
                  "raised": "#FEF8EF",
                  "banner": "#2A4432"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.12,
                "shadowChroma": 0.35
              }
            },
            {
              "family": "neutral-sage",
              "request": "#16A34A",
              "palette": {
                "id": "neutral-sage-green",
                "label": "Balanced sage / Mineral print",
                "primaryAnchors": [
                  "#546F5B"
                ],
                "secondaryAnchors": [
                  "#777A4C"
                ],
                "accentAnchors": [
                  "#C36885"
                ],
                "neutral": "#F6EDDF",
                "surfaces": {
                  "page": "#F6EDDF",
                  "section": "#EFE2CF",
                  "raised": "#FEF8EF",
                  "banner": "#546F5B"
                },
                "lightness": [
                  0.99,
                  0.923333,
                  0.856667,
                  0.79,
                  0.723333,
                  0.656667,
                  0.59,
                  0.4725,
                  0.355,
                  0.2375,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.17,
                "shadowChroma": 0.475
              }
            },
            {
              "family": "neutral-sage",
              "request": "#0D9488",
              "palette": {
                "id": "neutral-sage-teal",
                "label": "Balanced sage / Porcelain",
                "primaryAnchors": [
                  "#819E88"
                ],
                "secondaryAnchors": [
                  "#9DA070"
                ],
                "accentAnchors": [
                  "#E989A6"
                ],
                "neutral": "#F6EDDF",
                "surfaces": {
                  "page": "#F6EDDF",
                  "section": "#EFE2CF",
                  "raised": "#FEF8EF",
                  "banner": "#819E88"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.22,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "neutral-slate",
              "request": "#0891B2",
              "palette": {
                "id": "neutral-slate-cyan",
                "label": "Slate and copper / Graphite",
                "primaryAnchors": [
                  "#224059"
                ],
                "secondaryAnchors": [
                  "#1A5D60"
                ],
                "accentAnchors": [
                  "#995504"
                ],
                "neutral": "#F7F0E4",
                "surfaces": {
                  "page": "#F7F0E4",
                  "section": "#EDE0CB",
                  "raised": "#FFFBF4",
                  "banner": "#224059"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.12,
                "shadowChroma": 0.35
              }
            },
            {
              "family": "neutral-slate",
              "request": "#2563EB",
              "palette": {
                "id": "neutral-slate-blue",
                "label": "Slate and copper / Slate glaze",
                "primaryAnchors": [
                  "#395D7B"
                ],
                "secondaryAnchors": [
                  "#367578"
                ],
                "accentAnchors": [
                  "#B16B27"
                ],
                "neutral": "#F7F0E4",
                "surfaces": {
                  "page": "#F7F0E4",
                  "section": "#EDE0CB",
                  "raised": "#FFFBF4",
                  "banner": "#395D7B"
                },
                "lightness": [
                  0.99,
                  0.915,
                  0.84,
                  0.765,
                  0.69,
                  0.615,
                  0.54,
                  0.435,
                  0.33,
                  0.225,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.153333,
                "shadowChroma": 0.433333
              }
            },
            {
              "family": "neutral-slate",
              "request": "#4F46E5",
              "palette": {
                "id": "neutral-slate-indigo",
                "label": "Slate and copper / Chalk board",
                "primaryAnchors": [
                  "#507BA0"
                ],
                "secondaryAnchors": [
                  "#4F8E91"
                ],
                "accentAnchors": [
                  "#C98140"
                ],
                "neutral": "#F7F0E4",
                "surfaces": {
                  "page": "#F7F0E4",
                  "section": "#EDE0CB",
                  "raised": "#FFFBF4",
                  "banner": "#507BA0"
                },
                "lightness": [
                  0.99,
                  0.931667,
                  0.873333,
                  0.815,
                  0.756667,
                  0.698333,
                  0.64,
                  0.51,
                  0.38,
                  0.25,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.186667,
                "shadowChroma": 0.516667
              }
            },
            {
              "family": "neutral-slate",
              "request": "#9333EA",
              "palette": {
                "id": "neutral-slate-purple",
                "label": "Slate and copper / Porcelain",
                "primaryAnchors": [
                  "#699BC6"
                ],
                "secondaryAnchors": [
                  "#60AAAC"
                ],
                "accentAnchors": [
                  "#E6964D"
                ],
                "neutral": "#F7F0E4",
                "surfaces": {
                  "page": "#F7F0E4",
                  "section": "#EDE0CB",
                  "raised": "#FFFBF4",
                  "banner": "#699BC6"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.22,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "neutral-clay",
              "request": "#DB2777",
              "palette": {
                "id": "neutral-clay-pink",
                "label": "Quiet clay / Porcelain",
                "primaryAnchors": [
                  "#C88162"
                ],
                "secondaryAnchors": [
                  "#B6965B"
                ],
                "accentAnchors": [
                  "#6CB0F3"
                ],
                "neutral": "#F8F1E7",
                "surfaces": {
                  "page": "#F8F1E7",
                  "section": "#EDE1D0",
                  "raised": "#FFFAF2",
                  "banner": "#C88162"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.22,
                "shadowChroma": 0.6
              }
            }
          ]
        }
      }
    }
  },
  {
    "schema": "kanbien.runtime-colour/v5",
    "productId": "kanbien-platform",
    "designId": "kanbien-editorial",
    "recipe": "emotional--nearby-hue",
    "recipeVersion": 4,
    "engineVersion": "oklch-srgb-v7",
    "selection": {
      "primary": "#9333EA",
      "secondary": "#D97706",
      "theme": "light"
    },
    "policy": {
      "schema": "kanbien.colour-policy/v6",
      "themes": {
        "light": {
          "schema": "kanbien.colour-policy/v4",
          "direction": "emotional",
          "strategy": "nearby-hue",
          "defaultFamily": "emotional-rose",
          "palettes": [
            {
              "id": "emotional-rose",
              "label": "Warm rose narrative",
              "primaryAnchors": [
                "#B2386C"
              ],
              "secondaryAnchors": [
                "#AE4050"
              ],
              "accentAnchors": [
                "#557A50"
              ],
              "neutral": "#F9DFE9",
              "surfaces": {
                "page": "#F9DFE9",
                "section": "#ECC1D4",
                "raised": "#FFF5F9",
                "banner": "#B2386C"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.15,
              "shadowChroma": 0.4
            },
            {
              "id": "emotional-terracotta",
              "label": "Terracotta warmth",
              "primaryAnchors": [
                "#C45F3D"
              ],
              "secondaryAnchors": [
                "#BD813A"
              ],
              "accentAnchors": [
                "#516E9D"
              ],
              "neutral": "#FAE4D5",
              "surfaces": {
                "page": "#FAE4D5",
                "section": "#EFC6AC",
                "raised": "#FFF7EF",
                "banner": "#C45F3D"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.15,
              "shadowChroma": 0.4
            },
            {
              "id": "emotional-plum",
              "label": "Plum and honey",
              "primaryAnchors": [
                "#76406F"
              ],
              "secondaryAnchors": [
                "#8C4378"
              ],
              "accentAnchors": [
                "#B38D3D"
              ],
              "neutral": "#EDE1F0",
              "surfaces": {
                "page": "#EDE1F0",
                "section": "#DCC8E1",
                "raised": "#FAF5FC",
                "banner": "#76406F"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.15,
              "shadowChroma": 0.4
            }
          ],
          "compositions": [
            {
              "family": "emotional-terracotta",
              "request": "#DC2626",
              "palette": {
                "id": "emotional-terracotta-red",
                "label": "Terracotta warmth / Velvet ink",
                "primaryAnchors": [
                  "#81361C"
                ],
                "secondaryAnchors": [
                  "#73470B"
                ],
                "accentAnchors": [
                  "#3D68AD"
                ],
                "neutral": "#FAE4D5",
                "surfaces": {
                  "page": "#FAE4D5",
                  "section": "#EFC6AC",
                  "raised": "#FFF7EF",
                  "banner": "#81361C"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.12,
                "shadowChroma": 0.35
              }
            },
            {
              "family": "emotional-terracotta",
              "request": "#EA580C",
              "palette": {
                "id": "emotional-terracotta-orange",
                "label": "Terracotta warmth / Clay pigment",
                "primaryAnchors": [
                  "#964226"
                ],
                "secondaryAnchors": [
                  "#825211"
                ],
                "accentAnchors": [
                  "#4873B9"
                ],
                "neutral": "#FAE4D5",
                "surfaces": {
                  "page": "#FAE4D5",
                  "section": "#EFC6AC",
                  "raised": "#FFF7EF",
                  "banner": "#964226"
                },
                "lightness": [
                  0.99,
                  0.906667,
                  0.823333,
                  0.74,
                  0.656667,
                  0.573333,
                  0.49,
                  0.3975,
                  0.305,
                  0.2125,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.136667,
                "shadowChroma": 0.391667
              }
            },
            {
              "family": "emotional-terracotta",
              "request": "#D97706",
              "palette": {
                "id": "emotional-terracotta-amber",
                "label": "Terracotta warmth / Rich glaze",
                "primaryAnchors": [
                  "#AB5030"
                ],
                "secondaryAnchors": [
                  "#925C16"
                ],
                "accentAnchors": [
                  "#527EC5"
                ],
                "neutral": "#FAE4D5",
                "surfaces": {
                  "page": "#FAE4D5",
                  "section": "#EFC6AC",
                  "raised": "#FFF7EF",
                  "banner": "#AB5030"
                },
                "lightness": [
                  0.99,
                  0.915,
                  0.84,
                  0.765,
                  0.69,
                  0.615,
                  0.54,
                  0.435,
                  0.33,
                  0.225,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.153333,
                "shadowChroma": 0.433333
              }
            },
            {
              "family": "emotional-terracotta",
              "request": "#EAB308",
              "palette": {
                "id": "emotional-terracotta-yellow",
                "label": "Terracotta warmth / Storybook wash",
                "primaryAnchors": [
                  "#C25D3B"
                ],
                "secondaryAnchors": [
                  "#A1671B"
                ],
                "accentAnchors": [
                  "#5D89D1"
                ],
                "neutral": "#FAE4D5",
                "surfaces": {
                  "page": "#FAE4D5",
                  "section": "#EFC6AC",
                  "raised": "#FFF7EF",
                  "banner": "#C25D3B"
                },
                "lightness": [
                  0.99,
                  0.923333,
                  0.856667,
                  0.79,
                  0.723333,
                  0.656667,
                  0.59,
                  0.4725,
                  0.355,
                  0.2375,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.17,
                "shadowChroma": 0.475
              }
            },
            {
              "family": "emotional-terracotta",
              "request": "#65A30D",
              "palette": {
                "id": "emotional-terracotta-lime",
                "label": "Terracotta warmth / Petal paper",
                "primaryAnchors": [
                  "#D96B46"
                ],
                "secondaryAnchors": [
                  "#B17220"
                ],
                "accentAnchors": [
                  "#6794DD"
                ],
                "neutral": "#FAE4D5",
                "surfaces": {
                  "page": "#FAE4D5",
                  "section": "#EFC6AC",
                  "raised": "#FFF7EF",
                  "banner": "#D96B46"
                },
                "lightness": [
                  0.99,
                  0.931667,
                  0.873333,
                  0.815,
                  0.756667,
                  0.698333,
                  0.64,
                  0.51,
                  0.38,
                  0.25,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.186667,
                "shadowChroma": 0.516667
              }
            },
            {
              "family": "emotional-terracotta",
              "request": "#16A34A",
              "palette": {
                "id": "emotional-terracotta-green",
                "label": "Terracotta warmth / Warm veil",
                "primaryAnchors": [
                  "#F07951"
                ],
                "secondaryAnchors": [
                  "#C27E25"
                ],
                "accentAnchors": [
                  "#72A0EA"
                ],
                "neutral": "#FAE4D5",
                "surfaces": {
                  "page": "#FAE4D5",
                  "section": "#EFC6AC",
                  "raised": "#FFF7EF",
                  "banner": "#F07951"
                },
                "lightness": [
                  0.99,
                  0.94,
                  0.89,
                  0.84,
                  0.79,
                  0.74,
                  0.69,
                  0.5475,
                  0.405,
                  0.2625,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.203333,
                "shadowChroma": 0.558333
              }
            },
            {
              "family": "emotional-terracotta",
              "request": "#0D9488",
              "palette": {
                "id": "emotional-terracotta-teal",
                "label": "Terracotta warmth / Soft bloom",
                "primaryAnchors": [
                  "#FF8D67"
                ],
                "secondaryAnchors": [
                  "#D2892A"
                ],
                "accentAnchors": [
                  "#7DABF6"
                ],
                "neutral": "#FAE4D5",
                "surfaces": {
                  "page": "#FAE4D5",
                  "section": "#EFC6AC",
                  "raised": "#FFF7EF",
                  "banner": "#FF8D67"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.22,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "emotional-plum",
              "request": "#0891B2",
              "palette": {
                "id": "emotional-plum-cyan",
                "label": "Plum and honey / Velvet ink",
                "primaryAnchors": [
                  "#693F63"
                ],
                "secondaryAnchors": [
                  "#743C64"
                ],
                "accentAnchors": [
                  "#866200"
                ],
                "neutral": "#EDE1F0",
                "surfaces": {
                  "page": "#EDE1F0",
                  "section": "#DCC8E1",
                  "raised": "#FAF5FC",
                  "banner": "#693F63"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.12,
                "shadowChroma": 0.35
              }
            },
            {
              "family": "emotional-plum",
              "request": "#2563EB",
              "palette": {
                "id": "emotional-plum-blue",
                "label": "Plum and honey / Rich glaze",
                "primaryAnchors": [
                  "#8E5A87"
                ],
                "secondaryAnchors": [
                  "#934E7F"
                ],
                "accentAnchors": [
                  "#A07708"
                ],
                "neutral": "#EDE1F0",
                "surfaces": {
                  "page": "#EDE1F0",
                  "section": "#DCC8E1",
                  "raised": "#FAF5FC",
                  "banner": "#8E5A87"
                },
                "lightness": [
                  0.99,
                  0.915,
                  0.84,
                  0.765,
                  0.69,
                  0.615,
                  0.54,
                  0.435,
                  0.33,
                  0.225,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.153333,
                "shadowChroma": 0.433333
              }
            },
            {
              "family": "emotional-plum",
              "request": "#4F46E5",
              "palette": {
                "id": "emotional-plum-indigo",
                "label": "Plum and honey / Petal paper",
                "primaryAnchors": [
                  "#B576AC"
                ],
                "secondaryAnchors": [
                  "#B3619C"
                ],
                "accentAnchors": [
                  "#B78D2E"
                ],
                "neutral": "#EDE1F0",
                "surfaces": {
                  "page": "#EDE1F0",
                  "section": "#DCC8E1",
                  "raised": "#FAF5FC",
                  "banner": "#B576AC"
                },
                "lightness": [
                  0.99,
                  0.931667,
                  0.873333,
                  0.815,
                  0.756667,
                  0.698333,
                  0.64,
                  0.51,
                  0.38,
                  0.25,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.186667,
                "shadowChroma": 0.516667
              }
            },
            {
              "family": "emotional-plum",
              "request": "#9333EA",
              "palette": {
                "id": "emotional-plum-purple",
                "label": "Plum and honey / Soft bloom",
                "primaryAnchors": [
                  "#DD94D3"
                ],
                "secondaryAnchors": [
                  "#D475B9"
                ],
                "accentAnchors": [
                  "#D0A343"
                ],
                "neutral": "#EDE1F0",
                "surfaces": {
                  "page": "#EDE1F0",
                  "section": "#DCC8E1",
                  "raised": "#FAF5FC",
                  "banner": "#DD94D3"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.22,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "emotional-rose",
              "request": "#DB2777",
              "palette": {
                "id": "emotional-rose-pink",
                "label": "Warm rose narrative / Storybook wash",
                "primaryAnchors": [
                  "#C74C7E"
                ],
                "secondaryAnchors": [
                  "#BB4C5A"
                ],
                "accentAnchors": [
                  "#5D9B55"
                ],
                "neutral": "#F9DFE9",
                "surfaces": {
                  "page": "#F9DFE9",
                  "section": "#ECC1D4",
                  "raised": "#FFF5F9",
                  "banner": "#C74C7E"
                },
                "lightness": [
                  0.99,
                  0.923333,
                  0.856667,
                  0.79,
                  0.723333,
                  0.656667,
                  0.59,
                  0.4725,
                  0.355,
                  0.2375,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.17,
                "shadowChroma": 0.475
              }
            }
          ]
        },
        "dark": {
          "schema": "kanbien.colour-policy/v4",
          "direction": "emotional",
          "strategy": "nearby-hue",
          "defaultFamily": "emotional-rose",
          "palettes": [
            {
              "id": "emotional-rose",
              "label": "Warm rose narrative",
              "primaryAnchors": [
                "#850047"
              ],
              "secondaryAnchors": [
                "#AE4050"
              ],
              "accentAnchors": [
                "#557A50"
              ],
              "neutral": "#0B0809",
              "surfaces": {
                "page": "#0B0809",
                "section": "#151012",
                "raised": "#1F191A",
                "banner": "#171214"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.3,
              "shadowChroma": 0.6
            },
            {
              "id": "emotional-terracotta",
              "label": "Terracotta warmth",
              "primaryAnchors": [
                "#7D2600"
              ],
              "secondaryAnchors": [
                "#BD813A"
              ],
              "accentAnchors": [
                "#516E9D"
              ],
              "neutral": "#0B0807",
              "surfaces": {
                "page": "#0B0807",
                "section": "#15100F",
                "raised": "#1F1917",
                "banner": "#181211"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.3,
              "shadowChroma": 0.6
            },
            {
              "id": "emotional-plum",
              "label": "Plum and honey",
              "primaryAnchors": [
                "#66315F"
              ],
              "secondaryAnchors": [
                "#8C4378"
              ],
              "accentAnchors": [
                "#B38D3D"
              ],
              "neutral": "#0B080A",
              "surfaces": {
                "page": "#0B080A",
                "section": "#141013",
                "raised": "#1D191D",
                "banner": "#161216"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.3,
              "shadowChroma": 0.6
            }
          ],
          "compositions": [
            {
              "family": "emotional-terracotta",
              "request": "#DC2626",
              "palette": {
                "id": "emotional-terracotta-red",
                "label": "Terracotta warmth / Velvet ink",
                "primaryAnchors": [
                  "#772D12"
                ],
                "secondaryAnchors": [
                  "#73470B"
                ],
                "accentAnchors": [
                  "#3D68AD"
                ],
                "neutral": "#0B0807",
                "surfaces": {
                  "page": "#0B0807",
                  "section": "#15100F",
                  "raised": "#1F1917",
                  "banner": "#181211"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "emotional-terracotta",
              "request": "#EA580C",
              "palette": {
                "id": "emotional-terracotta-orange",
                "label": "Terracotta warmth / Clay pigment",
                "primaryAnchors": [
                  "#7B290A"
                ],
                "secondaryAnchors": [
                  "#825211"
                ],
                "accentAnchors": [
                  "#4873B9"
                ],
                "neutral": "#0B0807",
                "surfaces": {
                  "page": "#0B0807",
                  "section": "#15100F",
                  "raised": "#1F1917",
                  "banner": "#181211"
                },
                "lightness": [
                  0.99,
                  0.906667,
                  0.823333,
                  0.74,
                  0.656667,
                  0.573333,
                  0.49,
                  0.3975,
                  0.305,
                  0.2125,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "emotional-terracotta",
              "request": "#D97706",
              "palette": {
                "id": "emotional-terracotta-amber",
                "label": "Terracotta warmth / Rich glaze",
                "primaryAnchors": [
                  "#7D2700"
                ],
                "secondaryAnchors": [
                  "#925C16"
                ],
                "accentAnchors": [
                  "#527EC5"
                ],
                "neutral": "#0B0807",
                "surfaces": {
                  "page": "#0B0807",
                  "section": "#15100F",
                  "raised": "#1F1917",
                  "banner": "#181211"
                },
                "lightness": [
                  0.99,
                  0.915,
                  0.84,
                  0.765,
                  0.69,
                  0.615,
                  0.54,
                  0.435,
                  0.33,
                  0.225,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "emotional-terracotta",
              "request": "#EAB308",
              "palette": {
                "id": "emotional-terracotta-yellow",
                "label": "Terracotta warmth / Storybook wash",
                "primaryAnchors": [
                  "#7D2600"
                ],
                "secondaryAnchors": [
                  "#A1671B"
                ],
                "accentAnchors": [
                  "#5D89D1"
                ],
                "neutral": "#0B0807",
                "surfaces": {
                  "page": "#0B0807",
                  "section": "#15100F",
                  "raised": "#1F1917",
                  "banner": "#181211"
                },
                "lightness": [
                  0.99,
                  0.923333,
                  0.856667,
                  0.79,
                  0.723333,
                  0.656667,
                  0.59,
                  0.4725,
                  0.355,
                  0.2375,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "emotional-terracotta",
              "request": "#65A30D",
              "palette": {
                "id": "emotional-terracotta-lime",
                "label": "Terracotta warmth / Petal paper",
                "primaryAnchors": [
                  "#7D2600"
                ],
                "secondaryAnchors": [
                  "#B17220"
                ],
                "accentAnchors": [
                  "#6794DD"
                ],
                "neutral": "#0B0807",
                "surfaces": {
                  "page": "#0B0807",
                  "section": "#15100F",
                  "raised": "#1F1917",
                  "banner": "#181211"
                },
                "lightness": [
                  0.99,
                  0.931667,
                  0.873333,
                  0.815,
                  0.756667,
                  0.698333,
                  0.64,
                  0.51,
                  0.38,
                  0.25,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "emotional-terracotta",
              "request": "#16A34A",
              "palette": {
                "id": "emotional-terracotta-green",
                "label": "Terracotta warmth / Warm veil",
                "primaryAnchors": [
                  "#7D2600"
                ],
                "secondaryAnchors": [
                  "#C27E25"
                ],
                "accentAnchors": [
                  "#72A0EA"
                ],
                "neutral": "#0B0807",
                "surfaces": {
                  "page": "#0B0807",
                  "section": "#15100F",
                  "raised": "#1F1917",
                  "banner": "#181211"
                },
                "lightness": [
                  0.99,
                  0.94,
                  0.89,
                  0.84,
                  0.79,
                  0.74,
                  0.69,
                  0.5475,
                  0.405,
                  0.2625,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "emotional-terracotta",
              "request": "#0D9488",
              "palette": {
                "id": "emotional-terracotta-teal",
                "label": "Terracotta warmth / Soft bloom",
                "primaryAnchors": [
                  "#7D2600"
                ],
                "secondaryAnchors": [
                  "#D2892A"
                ],
                "accentAnchors": [
                  "#7DABF6"
                ],
                "neutral": "#0B0807",
                "surfaces": {
                  "page": "#0B0807",
                  "section": "#15100F",
                  "raised": "#1F1917",
                  "banner": "#181211"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "emotional-plum",
              "request": "#0891B2",
              "palette": {
                "id": "emotional-plum-cyan",
                "label": "Plum and honey / Velvet ink",
                "primaryAnchors": [
                  "#60375A"
                ],
                "secondaryAnchors": [
                  "#743C64"
                ],
                "accentAnchors": [
                  "#866200"
                ],
                "neutral": "#0B080A",
                "surfaces": {
                  "page": "#0B080A",
                  "section": "#141013",
                  "raised": "#1D191D",
                  "banner": "#161216"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "emotional-plum",
              "request": "#2563EB",
              "palette": {
                "id": "emotional-plum-blue",
                "label": "Plum and honey / Rich glaze",
                "primaryAnchors": [
                  "#64335E"
                ],
                "secondaryAnchors": [
                  "#934E7F"
                ],
                "accentAnchors": [
                  "#A07708"
                ],
                "neutral": "#0B080A",
                "surfaces": {
                  "page": "#0B080A",
                  "section": "#141013",
                  "raised": "#1D191D",
                  "banner": "#161216"
                },
                "lightness": [
                  0.99,
                  0.915,
                  0.84,
                  0.765,
                  0.69,
                  0.615,
                  0.54,
                  0.435,
                  0.33,
                  0.225,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "emotional-plum",
              "request": "#4F46E5",
              "palette": {
                "id": "emotional-plum-indigo",
                "label": "Plum and honey / Petal paper",
                "primaryAnchors": [
                  "#672F61"
                ],
                "secondaryAnchors": [
                  "#B3619C"
                ],
                "accentAnchors": [
                  "#B78D2E"
                ],
                "neutral": "#0B080A",
                "surfaces": {
                  "page": "#0B080A",
                  "section": "#141013",
                  "raised": "#1D191D",
                  "banner": "#161216"
                },
                "lightness": [
                  0.99,
                  0.931667,
                  0.873333,
                  0.815,
                  0.756667,
                  0.698333,
                  0.64,
                  0.51,
                  0.38,
                  0.25,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "emotional-plum",
              "request": "#9333EA",
              "palette": {
                "id": "emotional-plum-purple",
                "label": "Plum and honey / Soft bloom",
                "primaryAnchors": [
                  "#6B2A64"
                ],
                "secondaryAnchors": [
                  "#D475B9"
                ],
                "accentAnchors": [
                  "#D0A343"
                ],
                "neutral": "#0B080A",
                "surfaces": {
                  "page": "#0B080A",
                  "section": "#141013",
                  "raised": "#1D191D",
                  "banner": "#161216"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "emotional-rose",
              "request": "#DB2777",
              "palette": {
                "id": "emotional-rose-pink",
                "label": "Warm rose narrative / Storybook wash",
                "primaryAnchors": [
                  "#850047"
                ],
                "secondaryAnchors": [
                  "#BB4C5A"
                ],
                "accentAnchors": [
                  "#5D9B55"
                ],
                "neutral": "#0B0809",
                "surfaces": {
                  "page": "#0B0809",
                  "section": "#151012",
                  "raised": "#1F191A",
                  "banner": "#171214"
                },
                "lightness": [
                  0.99,
                  0.923333,
                  0.856667,
                  0.79,
                  0.723333,
                  0.656667,
                  0.59,
                  0.4725,
                  0.355,
                  0.2375,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            }
          ]
        },
        "desert": {
          "schema": "kanbien.colour-policy/v4",
          "direction": "emotional",
          "strategy": "nearby-hue",
          "defaultFamily": "emotional-rose",
          "palettes": [
            {
              "id": "emotional-rose",
              "label": "Warm rose narrative",
              "primaryAnchors": [
                "#B2386C"
              ],
              "secondaryAnchors": [
                "#AE4050"
              ],
              "accentAnchors": [
                "#557A50"
              ],
              "neutral": "#F7F0E4",
              "surfaces": {
                "page": "#F7F0E4",
                "section": "#EDE0CB",
                "raised": "#FFFBF4",
                "banner": "#B2386C"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.15,
              "shadowChroma": 0.4
            },
            {
              "id": "emotional-terracotta",
              "label": "Terracotta warmth",
              "primaryAnchors": [
                "#C45F3D"
              ],
              "secondaryAnchors": [
                "#BD813A"
              ],
              "accentAnchors": [
                "#516E9D"
              ],
              "neutral": "#F6EDDF",
              "surfaces": {
                "page": "#F6EDDF",
                "section": "#EFE2CF",
                "raised": "#FEF8EF",
                "banner": "#C45F3D"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.15,
              "shadowChroma": 0.4
            },
            {
              "id": "emotional-plum",
              "label": "Plum and honey",
              "primaryAnchors": [
                "#76406F"
              ],
              "secondaryAnchors": [
                "#8C4378"
              ],
              "accentAnchors": [
                "#B38D3D"
              ],
              "neutral": "#F8F1E7",
              "surfaces": {
                "page": "#F8F1E7",
                "section": "#EDE1D0",
                "raised": "#FFFAF2",
                "banner": "#76406F"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.15,
              "shadowChroma": 0.4
            }
          ],
          "compositions": [
            {
              "family": "emotional-terracotta",
              "request": "#DC2626",
              "palette": {
                "id": "emotional-terracotta-red",
                "label": "Terracotta warmth / Velvet ink",
                "primaryAnchors": [
                  "#81361C"
                ],
                "secondaryAnchors": [
                  "#73470B"
                ],
                "accentAnchors": [
                  "#3D68AD"
                ],
                "neutral": "#F6EDDF",
                "surfaces": {
                  "page": "#F6EDDF",
                  "section": "#EFE2CF",
                  "raised": "#FEF8EF",
                  "banner": "#81361C"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.12,
                "shadowChroma": 0.35
              }
            },
            {
              "family": "emotional-terracotta",
              "request": "#EA580C",
              "palette": {
                "id": "emotional-terracotta-orange",
                "label": "Terracotta warmth / Clay pigment",
                "primaryAnchors": [
                  "#964226"
                ],
                "secondaryAnchors": [
                  "#825211"
                ],
                "accentAnchors": [
                  "#4873B9"
                ],
                "neutral": "#F6EDDF",
                "surfaces": {
                  "page": "#F6EDDF",
                  "section": "#EFE2CF",
                  "raised": "#FEF8EF",
                  "banner": "#964226"
                },
                "lightness": [
                  0.99,
                  0.906667,
                  0.823333,
                  0.74,
                  0.656667,
                  0.573333,
                  0.49,
                  0.3975,
                  0.305,
                  0.2125,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.136667,
                "shadowChroma": 0.391667
              }
            },
            {
              "family": "emotional-terracotta",
              "request": "#D97706",
              "palette": {
                "id": "emotional-terracotta-amber",
                "label": "Terracotta warmth / Rich glaze",
                "primaryAnchors": [
                  "#AB5030"
                ],
                "secondaryAnchors": [
                  "#925C16"
                ],
                "accentAnchors": [
                  "#527EC5"
                ],
                "neutral": "#F6EDDF",
                "surfaces": {
                  "page": "#F6EDDF",
                  "section": "#EFE2CF",
                  "raised": "#FEF8EF",
                  "banner": "#AB5030"
                },
                "lightness": [
                  0.99,
                  0.915,
                  0.84,
                  0.765,
                  0.69,
                  0.615,
                  0.54,
                  0.435,
                  0.33,
                  0.225,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.153333,
                "shadowChroma": 0.433333
              }
            },
            {
              "family": "emotional-terracotta",
              "request": "#EAB308",
              "palette": {
                "id": "emotional-terracotta-yellow",
                "label": "Terracotta warmth / Storybook wash",
                "primaryAnchors": [
                  "#C25D3B"
                ],
                "secondaryAnchors": [
                  "#A1671B"
                ],
                "accentAnchors": [
                  "#5D89D1"
                ],
                "neutral": "#F6EDDF",
                "surfaces": {
                  "page": "#F6EDDF",
                  "section": "#EFE2CF",
                  "raised": "#FEF8EF",
                  "banner": "#C25D3B"
                },
                "lightness": [
                  0.99,
                  0.923333,
                  0.856667,
                  0.79,
                  0.723333,
                  0.656667,
                  0.59,
                  0.4725,
                  0.355,
                  0.2375,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.17,
                "shadowChroma": 0.475
              }
            },
            {
              "family": "emotional-terracotta",
              "request": "#65A30D",
              "palette": {
                "id": "emotional-terracotta-lime",
                "label": "Terracotta warmth / Petal paper",
                "primaryAnchors": [
                  "#D96B46"
                ],
                "secondaryAnchors": [
                  "#B17220"
                ],
                "accentAnchors": [
                  "#6794DD"
                ],
                "neutral": "#F6EDDF",
                "surfaces": {
                  "page": "#F6EDDF",
                  "section": "#EFE2CF",
                  "raised": "#FEF8EF",
                  "banner": "#D96B46"
                },
                "lightness": [
                  0.99,
                  0.931667,
                  0.873333,
                  0.815,
                  0.756667,
                  0.698333,
                  0.64,
                  0.51,
                  0.38,
                  0.25,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.186667,
                "shadowChroma": 0.516667
              }
            },
            {
              "family": "emotional-terracotta",
              "request": "#16A34A",
              "palette": {
                "id": "emotional-terracotta-green",
                "label": "Terracotta warmth / Warm veil",
                "primaryAnchors": [
                  "#F07951"
                ],
                "secondaryAnchors": [
                  "#C27E25"
                ],
                "accentAnchors": [
                  "#72A0EA"
                ],
                "neutral": "#F6EDDF",
                "surfaces": {
                  "page": "#F6EDDF",
                  "section": "#EFE2CF",
                  "raised": "#FEF8EF",
                  "banner": "#F07951"
                },
                "lightness": [
                  0.99,
                  0.94,
                  0.89,
                  0.84,
                  0.79,
                  0.74,
                  0.69,
                  0.5475,
                  0.405,
                  0.2625,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.203333,
                "shadowChroma": 0.558333
              }
            },
            {
              "family": "emotional-terracotta",
              "request": "#0D9488",
              "palette": {
                "id": "emotional-terracotta-teal",
                "label": "Terracotta warmth / Soft bloom",
                "primaryAnchors": [
                  "#FF8D67"
                ],
                "secondaryAnchors": [
                  "#D2892A"
                ],
                "accentAnchors": [
                  "#7DABF6"
                ],
                "neutral": "#F6EDDF",
                "surfaces": {
                  "page": "#F6EDDF",
                  "section": "#EFE2CF",
                  "raised": "#FEF8EF",
                  "banner": "#FF8D67"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.22,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "emotional-plum",
              "request": "#0891B2",
              "palette": {
                "id": "emotional-plum-cyan",
                "label": "Plum and honey / Velvet ink",
                "primaryAnchors": [
                  "#693F63"
                ],
                "secondaryAnchors": [
                  "#743C64"
                ],
                "accentAnchors": [
                  "#866200"
                ],
                "neutral": "#F8F1E7",
                "surfaces": {
                  "page": "#F8F1E7",
                  "section": "#EDE1D0",
                  "raised": "#FFFAF2",
                  "banner": "#693F63"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.12,
                "shadowChroma": 0.35
              }
            },
            {
              "family": "emotional-plum",
              "request": "#2563EB",
              "palette": {
                "id": "emotional-plum-blue",
                "label": "Plum and honey / Rich glaze",
                "primaryAnchors": [
                  "#8E5A87"
                ],
                "secondaryAnchors": [
                  "#934E7F"
                ],
                "accentAnchors": [
                  "#A07708"
                ],
                "neutral": "#F8F1E7",
                "surfaces": {
                  "page": "#F8F1E7",
                  "section": "#EDE1D0",
                  "raised": "#FFFAF2",
                  "banner": "#8E5A87"
                },
                "lightness": [
                  0.99,
                  0.915,
                  0.84,
                  0.765,
                  0.69,
                  0.615,
                  0.54,
                  0.435,
                  0.33,
                  0.225,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.153333,
                "shadowChroma": 0.433333
              }
            },
            {
              "family": "emotional-plum",
              "request": "#4F46E5",
              "palette": {
                "id": "emotional-plum-indigo",
                "label": "Plum and honey / Petal paper",
                "primaryAnchors": [
                  "#B576AC"
                ],
                "secondaryAnchors": [
                  "#B3619C"
                ],
                "accentAnchors": [
                  "#B78D2E"
                ],
                "neutral": "#F8F1E7",
                "surfaces": {
                  "page": "#F8F1E7",
                  "section": "#EDE1D0",
                  "raised": "#FFFAF2",
                  "banner": "#B576AC"
                },
                "lightness": [
                  0.99,
                  0.931667,
                  0.873333,
                  0.815,
                  0.756667,
                  0.698333,
                  0.64,
                  0.51,
                  0.38,
                  0.25,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.186667,
                "shadowChroma": 0.516667
              }
            },
            {
              "family": "emotional-plum",
              "request": "#9333EA",
              "palette": {
                "id": "emotional-plum-purple",
                "label": "Plum and honey / Soft bloom",
                "primaryAnchors": [
                  "#DD94D3"
                ],
                "secondaryAnchors": [
                  "#D475B9"
                ],
                "accentAnchors": [
                  "#D0A343"
                ],
                "neutral": "#F8F1E7",
                "surfaces": {
                  "page": "#F8F1E7",
                  "section": "#EDE1D0",
                  "raised": "#FFFAF2",
                  "banner": "#DD94D3"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.22,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "emotional-rose",
              "request": "#DB2777",
              "palette": {
                "id": "emotional-rose-pink",
                "label": "Warm rose narrative / Storybook wash",
                "primaryAnchors": [
                  "#C74C7E"
                ],
                "secondaryAnchors": [
                  "#BB4C5A"
                ],
                "accentAnchors": [
                  "#5D9B55"
                ],
                "neutral": "#F7F0E4",
                "surfaces": {
                  "page": "#F7F0E4",
                  "section": "#EDE0CB",
                  "raised": "#FFFBF4",
                  "banner": "#C74C7E"
                },
                "lightness": [
                  0.99,
                  0.923333,
                  0.856667,
                  0.79,
                  0.723333,
                  0.656667,
                  0.59,
                  0.4725,
                  0.355,
                  0.2375,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.17,
                "shadowChroma": 0.475
              }
            }
          ]
        }
      }
    }
  },
  {
    "schema": "kanbien.runtime-colour/v5",
    "productId": "kanbien-platform",
    "designId": "kanbien-minimalist",
    "recipe": "minimalist--muted-accent",
    "recipeVersion": 4,
    "engineVersion": "oklch-srgb-v7",
    "selection": {
      "primary": "#2563EB",
      "secondary": null,
      "theme": "light"
    },
    "policy": {
      "schema": "kanbien.colour-policy/v6",
      "themes": {
        "light": {
          "schema": "kanbien.colour-policy/v4",
          "direction": "minimalist",
          "strategy": "muted-accent",
          "defaultFamily": "minimalist-sage",
          "palettes": [
            {
              "id": "minimalist-sage",
              "label": "Quiet sage",
              "primaryAnchors": [
                "#425F59"
              ],
              "secondaryAnchors": [
                "#53674B"
              ],
              "accentAnchors": [
                "#9B6953"
              ],
              "neutral": "#FAFAF7",
              "surfaces": {
                "page": "#FAFAF7",
                "section": "#F0F1ED",
                "raised": "#FFFFFF",
                "banner": "#425F59"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.15,
              "shadowChroma": 0.4
            },
            {
              "id": "minimalist-slate",
              "label": "Reduced slate",
              "primaryAnchors": [
                "#52667D"
              ],
              "secondaryAnchors": [
                "#426E73"
              ],
              "accentAnchors": [
                "#A37D4C"
              ],
              "neutral": "#F8FAFB",
              "surfaces": {
                "page": "#F8FAFB",
                "section": "#EDF1F4",
                "raised": "#FFFFFF",
                "banner": "#52667D"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.15,
              "shadowChroma": 0.4
            },
            {
              "id": "minimalist-sand",
              "label": "Sand and ink",
              "primaryAnchors": [
                "#8E6C51"
              ],
              "secondaryAnchors": [
                "#8B8058"
              ],
              "accentAnchors": [
                "#526B82"
              ],
              "neutral": "#FAF8F3",
              "surfaces": {
                "page": "#FAF8F3",
                "section": "#F1EBE0",
                "raised": "#FFFFFF",
                "banner": "#8E6C51"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.15,
              "shadowChroma": 0.4
            }
          ],
          "compositions": [
            {
              "family": "minimalist-sand",
              "request": "#DC2626",
              "palette": {
                "id": "minimalist-sand-red",
                "label": "Sand and ink / Ink plane",
                "primaryAnchors": [
                  "#583F2B"
                ],
                "secondaryAnchors": [
                  "#5E5225"
                ],
                "accentAnchors": [
                  "#1F6DA9"
                ],
                "neutral": "#FAF8F3",
                "surfaces": {
                  "page": "#FAF8F3",
                  "section": "#F1EBE0",
                  "raised": "#FFFFFF",
                  "banner": "#583F2B"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.12,
                "shadowChroma": 0.35
              }
            },
            {
              "family": "minimalist-sand",
              "request": "#EA580C",
              "palette": {
                "id": "minimalist-sand-orange",
                "label": "Sand and ink / Reduced mark",
                "primaryAnchors": [
                  "#70533C"
                ],
                "secondaryAnchors": [
                  "#706437"
                ],
                "accentAnchors": [
                  "#337EBB"
                ],
                "neutral": "#FAF8F3",
                "surfaces": {
                  "page": "#FAF8F3",
                  "section": "#F1EBE0",
                  "raised": "#FFFFFF",
                  "banner": "#70533C"
                },
                "lightness": [
                  0.99,
                  0.910833,
                  0.831667,
                  0.7525,
                  0.673333,
                  0.594167,
                  0.515,
                  0.41625,
                  0.3175,
                  0.21875,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.145,
                "shadowChroma": 0.4125
              }
            },
            {
              "family": "minimalist-sand",
              "request": "#D97706",
              "palette": {
                "id": "minimalist-sand-amber",
                "label": "Sand and ink / Quiet field",
                "primaryAnchors": [
                  "#8A684D"
                ],
                "secondaryAnchors": [
                  "#827648"
                ],
                "accentAnchors": [
                  "#458FCD"
                ],
                "neutral": "#FAF8F3",
                "surfaces": {
                  "page": "#FAF8F3",
                  "section": "#F1EBE0",
                  "raised": "#FFFFFF",
                  "banner": "#8A684D"
                },
                "lightness": [
                  0.99,
                  0.923333,
                  0.856667,
                  0.79,
                  0.723333,
                  0.656667,
                  0.59,
                  0.4725,
                  0.355,
                  0.2375,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.17,
                "shadowChroma": 0.475
              }
            },
            {
              "family": "minimalist-sand",
              "request": "#EAB308",
              "palette": {
                "id": "minimalist-sand-yellow",
                "label": "Sand and ink / Pale field",
                "primaryAnchors": [
                  "#A47E5F"
                ],
                "secondaryAnchors": [
                  "#95885A"
                ],
                "accentAnchors": [
                  "#56A0E0"
                ],
                "neutral": "#FAF8F3",
                "surfaces": {
                  "page": "#FAF8F3",
                  "section": "#F1EBE0",
                  "raised": "#FFFFFF",
                  "banner": "#A47E5F"
                },
                "lightness": [
                  0.99,
                  0.935833,
                  0.881667,
                  0.8275,
                  0.773333,
                  0.719167,
                  0.665,
                  0.52875,
                  0.3925,
                  0.25625,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.195,
                "shadowChroma": 0.5375
              }
            },
            {
              "family": "minimalist-sage",
              "request": "#65A30D",
              "palette": {
                "id": "minimalist-sage-lime",
                "label": "Quiet sage / Ink plane",
                "primaryAnchors": [
                  "#274D46"
                ],
                "secondaryAnchors": [
                  "#415B37"
                ],
                "accentAnchors": [
                  "#A04F27"
                ],
                "neutral": "#FAFAF7",
                "surfaces": {
                  "page": "#FAFAF7",
                  "section": "#F0F1ED",
                  "raised": "#FFFFFF",
                  "banner": "#274D46"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.12,
                "shadowChroma": 0.35
              }
            },
            {
              "family": "minimalist-sage",
              "request": "#16A34A",
              "palette": {
                "id": "minimalist-sage-green",
                "label": "Quiet sage / Quiet field",
                "primaryAnchors": [
                  "#537971"
                ],
                "secondaryAnchors": [
                  "#647F59"
                ],
                "accentAnchors": [
                  "#C46F49"
                ],
                "neutral": "#FAFAF7",
                "surfaces": {
                  "page": "#FAFAF7",
                  "section": "#F0F1ED",
                  "raised": "#FFFFFF",
                  "banner": "#537971"
                },
                "lightness": [
                  0.99,
                  0.923333,
                  0.856667,
                  0.79,
                  0.723333,
                  0.656667,
                  0.59,
                  0.4725,
                  0.355,
                  0.2375,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.17,
                "shadowChroma": 0.475
              }
            },
            {
              "family": "minimalist-sage",
              "request": "#0D9488",
              "palette": {
                "id": "minimalist-sage-teal",
                "label": "Quiet sage / Paper light",
                "primaryAnchors": [
                  "#80A8A0"
                ],
                "secondaryAnchors": [
                  "#89A57D"
                ],
                "accentAnchors": [
                  "#E9916A"
                ],
                "neutral": "#FAFAF7",
                "surfaces": {
                  "page": "#FAFAF7",
                  "section": "#F0F1ED",
                  "raised": "#FFFFFF",
                  "banner": "#80A8A0"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.22,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "minimalist-slate",
              "request": "#0891B2",
              "palette": {
                "id": "minimalist-slate-cyan",
                "label": "Reduced slate / Ink plane",
                "primaryAnchors": [
                  "#33475D"
                ],
                "secondaryAnchors": [
                  "#1B5D64"
                ],
                "accentAnchors": [
                  "#95576F"
                ],
                "neutral": "#F8FAFB",
                "surfaces": {
                  "page": "#F8FAFB",
                  "section": "#EDF1F4",
                  "raised": "#FFFFFF",
                  "banner": "#33475D"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.12,
                "shadowChroma": 0.35
              }
            },
            {
              "family": "minimalist-slate",
              "request": "#2563EB",
              "palette": {
                "id": "minimalist-slate-blue",
                "label": "Reduced slate / Reduced mark",
                "primaryAnchors": [
                  "#4F637B"
                ],
                "secondaryAnchors": [
                  "#36757C"
                ],
                "accentAnchors": [
                  "#A97116"
                ],
                "neutral": "#F8FAFB",
                "surfaces": {
                  "page": "#F8FAFB",
                  "section": "#EDF1F4",
                  "raised": "#FFFFFF",
                  "banner": "#4F637B"
                },
                "lightness": [
                  0.99,
                  0.915,
                  0.84,
                  0.765,
                  0.69,
                  0.615,
                  0.54,
                  0.435,
                  0.33,
                  0.225,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.153333,
                "shadowChroma": 0.433333
              }
            },
            {
              "family": "minimalist-slate",
              "request": "#4F46E5",
              "palette": {
                "id": "minimalist-slate-indigo",
                "label": "Reduced slate / Matte plane",
                "primaryAnchors": [
                  "#6B819B"
                ],
                "secondaryAnchors": [
                  "#508E95"
                ],
                "accentAnchors": [
                  "#C18734"
                ],
                "neutral": "#F8FAFB",
                "surfaces": {
                  "page": "#F8FAFB",
                  "section": "#EDF1F4",
                  "raised": "#FFFFFF",
                  "banner": "#6B819B"
                },
                "lightness": [
                  0.99,
                  0.931667,
                  0.873333,
                  0.815,
                  0.756667,
                  0.698333,
                  0.64,
                  0.51,
                  0.38,
                  0.25,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.186667,
                "shadowChroma": 0.516667
              }
            },
            {
              "family": "minimalist-slate",
              "request": "#9333EA",
              "palette": {
                "id": "minimalist-slate-purple",
                "label": "Reduced slate / Paper light",
                "primaryAnchors": [
                  "#87A1BF"
                ],
                "secondaryAnchors": [
                  "#69A7AE"
                ],
                "accentAnchors": [
                  "#D99E4D"
                ],
                "neutral": "#F8FAFB",
                "surfaces": {
                  "page": "#F8FAFB",
                  "section": "#EDF1F4",
                  "raised": "#FFFFFF",
                  "banner": "#87A1BF"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.22,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "minimalist-sand",
              "request": "#DB2777",
              "palette": {
                "id": "minimalist-sand-pink",
                "label": "Sand and ink / Paper light",
                "primaryAnchors": [
                  "#C09472"
                ],
                "secondaryAnchors": [
                  "#A99B69"
                ],
                "accentAnchors": [
                  "#67B1F2"
                ],
                "neutral": "#FAF8F3",
                "surfaces": {
                  "page": "#FAF8F3",
                  "section": "#F1EBE0",
                  "raised": "#FFFFFF",
                  "banner": "#C09472"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.22,
                "shadowChroma": 0.6
              }
            }
          ]
        },
        "dark": {
          "schema": "kanbien.colour-policy/v4",
          "direction": "minimalist",
          "strategy": "muted-accent",
          "defaultFamily": "minimalist-sage",
          "palettes": [
            {
              "id": "minimalist-sage",
              "label": "Quiet sage",
              "primaryAnchors": [
                "#33504A"
              ],
              "secondaryAnchors": [
                "#53674B"
              ],
              "accentAnchors": [
                "#9B6953"
              ],
              "neutral": "#070A09",
              "surfaces": {
                "page": "#070A09",
                "section": "#0E1312",
                "raised": "#161C1B",
                "banner": "#101514"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.3,
              "shadowChroma": 0.6
            },
            {
              "id": "minimalist-slate",
              "label": "Reduced slate",
              "primaryAnchors": [
                "#36495F"
              ],
              "secondaryAnchors": [
                "#426E73"
              ],
              "accentAnchors": [
                "#A37D4C"
              ],
              "neutral": "#08090C",
              "surfaces": {
                "page": "#08090C",
                "section": "#0F1215",
                "raised": "#171B1F",
                "banner": "#111418"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.3,
              "shadowChroma": 0.6
            },
            {
              "id": "minimalist-sand",
              "label": "Sand and ink",
              "primaryAnchors": [
                "#5F4026"
              ],
              "secondaryAnchors": [
                "#8B8058"
              ],
              "accentAnchors": [
                "#526B82"
              ],
              "neutral": "#0B0907",
              "surfaces": {
                "page": "#0B0907",
                "section": "#14110E",
                "raised": "#1E1A16",
                "banner": "#171310"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.3,
              "shadowChroma": 0.6
            }
          ],
          "compositions": [
            {
              "family": "minimalist-sand",
              "request": "#DC2626",
              "palette": {
                "id": "minimalist-sand-red",
                "label": "Sand and ink / Ink plane",
                "primaryAnchors": [
                  "#583F2B"
                ],
                "secondaryAnchors": [
                  "#5E5225"
                ],
                "accentAnchors": [
                  "#1F6DA9"
                ],
                "neutral": "#0B0907",
                "surfaces": {
                  "page": "#0B0907",
                  "section": "#14110E",
                  "raised": "#1E1A16",
                  "banner": "#171310"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "minimalist-sand",
              "request": "#EA580C",
              "palette": {
                "id": "minimalist-sand-orange",
                "label": "Sand and ink / Reduced mark",
                "primaryAnchors": [
                  "#5D412A"
                ],
                "secondaryAnchors": [
                  "#706437"
                ],
                "accentAnchors": [
                  "#337EBB"
                ],
                "neutral": "#0B0907",
                "surfaces": {
                  "page": "#0B0907",
                  "section": "#14110E",
                  "raised": "#1E1A16",
                  "banner": "#171310"
                },
                "lightness": [
                  0.99,
                  0.910833,
                  0.831667,
                  0.7525,
                  0.673333,
                  0.594167,
                  0.515,
                  0.41625,
                  0.3175,
                  0.21875,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "minimalist-sand",
              "request": "#D97706",
              "palette": {
                "id": "minimalist-sand-amber",
                "label": "Sand and ink / Quiet field",
                "primaryAnchors": [
                  "#5F4026"
                ],
                "secondaryAnchors": [
                  "#827648"
                ],
                "accentAnchors": [
                  "#458FCD"
                ],
                "neutral": "#0B0907",
                "surfaces": {
                  "page": "#0B0907",
                  "section": "#14110E",
                  "raised": "#1E1A16",
                  "banner": "#171310"
                },
                "lightness": [
                  0.99,
                  0.923333,
                  0.856667,
                  0.79,
                  0.723333,
                  0.656667,
                  0.59,
                  0.4725,
                  0.355,
                  0.2375,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "minimalist-sand",
              "request": "#EAB308",
              "palette": {
                "id": "minimalist-sand-yellow",
                "label": "Sand and ink / Pale field",
                "primaryAnchors": [
                  "#613F21"
                ],
                "secondaryAnchors": [
                  "#95885A"
                ],
                "accentAnchors": [
                  "#56A0E0"
                ],
                "neutral": "#0B0907",
                "surfaces": {
                  "page": "#0B0907",
                  "section": "#14110E",
                  "raised": "#1E1A16",
                  "banner": "#171310"
                },
                "lightness": [
                  0.99,
                  0.935833,
                  0.881667,
                  0.8275,
                  0.773333,
                  0.719167,
                  0.665,
                  0.52875,
                  0.3925,
                  0.25625,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "minimalist-sage",
              "request": "#65A30D",
              "palette": {
                "id": "minimalist-sage-lime",
                "label": "Quiet sage / Ink plane",
                "primaryAnchors": [
                  "#274D46"
                ],
                "secondaryAnchors": [
                  "#415B37"
                ],
                "accentAnchors": [
                  "#A04F27"
                ],
                "neutral": "#070A09",
                "surfaces": {
                  "page": "#070A09",
                  "section": "#0E1312",
                  "raised": "#161C1B",
                  "banner": "#101514"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "minimalist-sage",
              "request": "#16A34A",
              "palette": {
                "id": "minimalist-sage-green",
                "label": "Quiet sage / Quiet field",
                "primaryAnchors": [
                  "#2C514A"
                ],
                "secondaryAnchors": [
                  "#647F59"
                ],
                "accentAnchors": [
                  "#C46F49"
                ],
                "neutral": "#070A09",
                "surfaces": {
                  "page": "#070A09",
                  "section": "#0E1312",
                  "raised": "#161C1B",
                  "banner": "#101514"
                },
                "lightness": [
                  0.99,
                  0.923333,
                  0.856667,
                  0.79,
                  0.723333,
                  0.656667,
                  0.59,
                  0.4725,
                  0.355,
                  0.2375,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "minimalist-sage",
              "request": "#0D9488",
              "palette": {
                "id": "minimalist-sage-teal",
                "label": "Quiet sage / Paper light",
                "primaryAnchors": [
                  "#2B514A"
                ],
                "secondaryAnchors": [
                  "#89A57D"
                ],
                "accentAnchors": [
                  "#E9916A"
                ],
                "neutral": "#070A09",
                "surfaces": {
                  "page": "#070A09",
                  "section": "#0E1312",
                  "raised": "#161C1B",
                  "banner": "#101514"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "minimalist-slate",
              "request": "#0891B2",
              "palette": {
                "id": "minimalist-slate-cyan",
                "label": "Reduced slate / Ink plane",
                "primaryAnchors": [
                  "#33475D"
                ],
                "secondaryAnchors": [
                  "#1B5D64"
                ],
                "accentAnchors": [
                  "#95576F"
                ],
                "neutral": "#08090C",
                "surfaces": {
                  "page": "#08090C",
                  "section": "#0F1215",
                  "raised": "#171B1F",
                  "banner": "#111418"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "minimalist-slate",
              "request": "#2563EB",
              "palette": {
                "id": "minimalist-slate-blue",
                "label": "Reduced slate / Reduced mark",
                "primaryAnchors": [
                  "#364960"
                ],
                "secondaryAnchors": [
                  "#36757C"
                ],
                "accentAnchors": [
                  "#A97116"
                ],
                "neutral": "#08090C",
                "surfaces": {
                  "page": "#08090C",
                  "section": "#0F1215",
                  "raised": "#171B1F",
                  "banner": "#111418"
                },
                "lightness": [
                  0.99,
                  0.915,
                  0.84,
                  0.765,
                  0.69,
                  0.615,
                  0.54,
                  0.435,
                  0.33,
                  0.225,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "minimalist-slate",
              "request": "#4F46E5",
              "palette": {
                "id": "minimalist-slate-indigo",
                "label": "Reduced slate / Matte plane",
                "primaryAnchors": [
                  "#354961"
                ],
                "secondaryAnchors": [
                  "#508E95"
                ],
                "accentAnchors": [
                  "#C18734"
                ],
                "neutral": "#08090C",
                "surfaces": {
                  "page": "#08090C",
                  "section": "#0F1215",
                  "raised": "#171B1F",
                  "banner": "#111418"
                },
                "lightness": [
                  0.99,
                  0.931667,
                  0.873333,
                  0.815,
                  0.756667,
                  0.698333,
                  0.64,
                  0.51,
                  0.38,
                  0.25,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "minimalist-slate",
              "request": "#9333EA",
              "palette": {
                "id": "minimalist-slate-purple",
                "label": "Reduced slate / Paper light",
                "primaryAnchors": [
                  "#324964"
                ],
                "secondaryAnchors": [
                  "#69A7AE"
                ],
                "accentAnchors": [
                  "#D99E4D"
                ],
                "neutral": "#08090C",
                "surfaces": {
                  "page": "#08090C",
                  "section": "#0F1215",
                  "raised": "#171B1F",
                  "banner": "#111418"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "minimalist-sand",
              "request": "#DB2777",
              "palette": {
                "id": "minimalist-sand-pink",
                "label": "Sand and ink / Paper light",
                "primaryAnchors": [
                  "#643D1D"
                ],
                "secondaryAnchors": [
                  "#A99B69"
                ],
                "accentAnchors": [
                  "#67B1F2"
                ],
                "neutral": "#0B0907",
                "surfaces": {
                  "page": "#0B0907",
                  "section": "#14110E",
                  "raised": "#1E1A16",
                  "banner": "#171310"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            }
          ]
        },
        "desert": {
          "schema": "kanbien.colour-policy/v4",
          "direction": "minimalist",
          "strategy": "muted-accent",
          "defaultFamily": "minimalist-sage",
          "palettes": [
            {
              "id": "minimalist-sage",
              "label": "Quiet sage",
              "primaryAnchors": [
                "#425F59"
              ],
              "secondaryAnchors": [
                "#53674B"
              ],
              "accentAnchors": [
                "#9B6953"
              ],
              "neutral": "#F7F0E4",
              "surfaces": {
                "page": "#F7F0E4",
                "section": "#EDE0CB",
                "raised": "#FFFBF4",
                "banner": "#425F59"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.15,
              "shadowChroma": 0.4
            },
            {
              "id": "minimalist-slate",
              "label": "Reduced slate",
              "primaryAnchors": [
                "#52667D"
              ],
              "secondaryAnchors": [
                "#426E73"
              ],
              "accentAnchors": [
                "#A37D4C"
              ],
              "neutral": "#F6EDDF",
              "surfaces": {
                "page": "#F6EDDF",
                "section": "#EFE2CF",
                "raised": "#FEF8EF",
                "banner": "#52667D"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.15,
              "shadowChroma": 0.4
            },
            {
              "id": "minimalist-sand",
              "label": "Sand and ink",
              "primaryAnchors": [
                "#8E6C51"
              ],
              "secondaryAnchors": [
                "#8B8058"
              ],
              "accentAnchors": [
                "#526B82"
              ],
              "neutral": "#F8F1E7",
              "surfaces": {
                "page": "#F8F1E7",
                "section": "#EDE1D0",
                "raised": "#FFFAF2",
                "banner": "#8E6C51"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.15,
              "shadowChroma": 0.4
            }
          ],
          "compositions": [
            {
              "family": "minimalist-sand",
              "request": "#DC2626",
              "palette": {
                "id": "minimalist-sand-red",
                "label": "Sand and ink / Ink plane",
                "primaryAnchors": [
                  "#583F2B"
                ],
                "secondaryAnchors": [
                  "#5E5225"
                ],
                "accentAnchors": [
                  "#1F6DA9"
                ],
                "neutral": "#F8F1E7",
                "surfaces": {
                  "page": "#F8F1E7",
                  "section": "#EDE1D0",
                  "raised": "#FFFAF2",
                  "banner": "#583F2B"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.12,
                "shadowChroma": 0.35
              }
            },
            {
              "family": "minimalist-sand",
              "request": "#EA580C",
              "palette": {
                "id": "minimalist-sand-orange",
                "label": "Sand and ink / Reduced mark",
                "primaryAnchors": [
                  "#70533C"
                ],
                "secondaryAnchors": [
                  "#706437"
                ],
                "accentAnchors": [
                  "#337EBB"
                ],
                "neutral": "#F8F1E7",
                "surfaces": {
                  "page": "#F8F1E7",
                  "section": "#EDE1D0",
                  "raised": "#FFFAF2",
                  "banner": "#70533C"
                },
                "lightness": [
                  0.99,
                  0.910833,
                  0.831667,
                  0.7525,
                  0.673333,
                  0.594167,
                  0.515,
                  0.41625,
                  0.3175,
                  0.21875,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.145,
                "shadowChroma": 0.4125
              }
            },
            {
              "family": "minimalist-sand",
              "request": "#D97706",
              "palette": {
                "id": "minimalist-sand-amber",
                "label": "Sand and ink / Quiet field",
                "primaryAnchors": [
                  "#8A684D"
                ],
                "secondaryAnchors": [
                  "#827648"
                ],
                "accentAnchors": [
                  "#458FCD"
                ],
                "neutral": "#F8F1E7",
                "surfaces": {
                  "page": "#F8F1E7",
                  "section": "#EDE1D0",
                  "raised": "#FFFAF2",
                  "banner": "#8A684D"
                },
                "lightness": [
                  0.99,
                  0.923333,
                  0.856667,
                  0.79,
                  0.723333,
                  0.656667,
                  0.59,
                  0.4725,
                  0.355,
                  0.2375,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.17,
                "shadowChroma": 0.475
              }
            },
            {
              "family": "minimalist-sand",
              "request": "#EAB308",
              "palette": {
                "id": "minimalist-sand-yellow",
                "label": "Sand and ink / Pale field",
                "primaryAnchors": [
                  "#A47E5F"
                ],
                "secondaryAnchors": [
                  "#95885A"
                ],
                "accentAnchors": [
                  "#56A0E0"
                ],
                "neutral": "#F8F1E7",
                "surfaces": {
                  "page": "#F8F1E7",
                  "section": "#EDE1D0",
                  "raised": "#FFFAF2",
                  "banner": "#A47E5F"
                },
                "lightness": [
                  0.99,
                  0.935833,
                  0.881667,
                  0.8275,
                  0.773333,
                  0.719167,
                  0.665,
                  0.52875,
                  0.3925,
                  0.25625,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.195,
                "shadowChroma": 0.5375
              }
            },
            {
              "family": "minimalist-sage",
              "request": "#65A30D",
              "palette": {
                "id": "minimalist-sage-lime",
                "label": "Quiet sage / Ink plane",
                "primaryAnchors": [
                  "#274D46"
                ],
                "secondaryAnchors": [
                  "#415B37"
                ],
                "accentAnchors": [
                  "#A04F27"
                ],
                "neutral": "#F7F0E4",
                "surfaces": {
                  "page": "#F7F0E4",
                  "section": "#EDE0CB",
                  "raised": "#FFFBF4",
                  "banner": "#274D46"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.12,
                "shadowChroma": 0.35
              }
            },
            {
              "family": "minimalist-sage",
              "request": "#16A34A",
              "palette": {
                "id": "minimalist-sage-green",
                "label": "Quiet sage / Quiet field",
                "primaryAnchors": [
                  "#537971"
                ],
                "secondaryAnchors": [
                  "#647F59"
                ],
                "accentAnchors": [
                  "#C46F49"
                ],
                "neutral": "#F7F0E4",
                "surfaces": {
                  "page": "#F7F0E4",
                  "section": "#EDE0CB",
                  "raised": "#FFFBF4",
                  "banner": "#537971"
                },
                "lightness": [
                  0.99,
                  0.923333,
                  0.856667,
                  0.79,
                  0.723333,
                  0.656667,
                  0.59,
                  0.4725,
                  0.355,
                  0.2375,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.17,
                "shadowChroma": 0.475
              }
            },
            {
              "family": "minimalist-sage",
              "request": "#0D9488",
              "palette": {
                "id": "minimalist-sage-teal",
                "label": "Quiet sage / Paper light",
                "primaryAnchors": [
                  "#80A8A0"
                ],
                "secondaryAnchors": [
                  "#89A57D"
                ],
                "accentAnchors": [
                  "#E9916A"
                ],
                "neutral": "#F7F0E4",
                "surfaces": {
                  "page": "#F7F0E4",
                  "section": "#EDE0CB",
                  "raised": "#FFFBF4",
                  "banner": "#80A8A0"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.22,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "minimalist-slate",
              "request": "#0891B2",
              "palette": {
                "id": "minimalist-slate-cyan",
                "label": "Reduced slate / Ink plane",
                "primaryAnchors": [
                  "#33475D"
                ],
                "secondaryAnchors": [
                  "#1B5D64"
                ],
                "accentAnchors": [
                  "#95576F"
                ],
                "neutral": "#F6EDDF",
                "surfaces": {
                  "page": "#F6EDDF",
                  "section": "#EFE2CF",
                  "raised": "#FEF8EF",
                  "banner": "#33475D"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.12,
                "shadowChroma": 0.35
              }
            },
            {
              "family": "minimalist-slate",
              "request": "#2563EB",
              "palette": {
                "id": "minimalist-slate-blue",
                "label": "Reduced slate / Reduced mark",
                "primaryAnchors": [
                  "#4F637B"
                ],
                "secondaryAnchors": [
                  "#36757C"
                ],
                "accentAnchors": [
                  "#A97116"
                ],
                "neutral": "#F6EDDF",
                "surfaces": {
                  "page": "#F6EDDF",
                  "section": "#EFE2CF",
                  "raised": "#FEF8EF",
                  "banner": "#4F637B"
                },
                "lightness": [
                  0.99,
                  0.915,
                  0.84,
                  0.765,
                  0.69,
                  0.615,
                  0.54,
                  0.435,
                  0.33,
                  0.225,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.153333,
                "shadowChroma": 0.433333
              }
            },
            {
              "family": "minimalist-slate",
              "request": "#4F46E5",
              "palette": {
                "id": "minimalist-slate-indigo",
                "label": "Reduced slate / Matte plane",
                "primaryAnchors": [
                  "#6B819B"
                ],
                "secondaryAnchors": [
                  "#508E95"
                ],
                "accentAnchors": [
                  "#C18734"
                ],
                "neutral": "#F6EDDF",
                "surfaces": {
                  "page": "#F6EDDF",
                  "section": "#EFE2CF",
                  "raised": "#FEF8EF",
                  "banner": "#6B819B"
                },
                "lightness": [
                  0.99,
                  0.931667,
                  0.873333,
                  0.815,
                  0.756667,
                  0.698333,
                  0.64,
                  0.51,
                  0.38,
                  0.25,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.186667,
                "shadowChroma": 0.516667
              }
            },
            {
              "family": "minimalist-slate",
              "request": "#9333EA",
              "palette": {
                "id": "minimalist-slate-purple",
                "label": "Reduced slate / Paper light",
                "primaryAnchors": [
                  "#87A1BF"
                ],
                "secondaryAnchors": [
                  "#69A7AE"
                ],
                "accentAnchors": [
                  "#D99E4D"
                ],
                "neutral": "#F6EDDF",
                "surfaces": {
                  "page": "#F6EDDF",
                  "section": "#EFE2CF",
                  "raised": "#FEF8EF",
                  "banner": "#87A1BF"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.22,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "minimalist-sand",
              "request": "#DB2777",
              "palette": {
                "id": "minimalist-sand-pink",
                "label": "Sand and ink / Paper light",
                "primaryAnchors": [
                  "#C09472"
                ],
                "secondaryAnchors": [
                  "#A99B69"
                ],
                "accentAnchors": [
                  "#67B1F2"
                ],
                "neutral": "#F8F1E7",
                "surfaces": {
                  "page": "#F8F1E7",
                  "section": "#EDE1D0",
                  "raised": "#FFFAF2",
                  "banner": "#C09472"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.22,
                "shadowChroma": 0.6
              }
            }
          ]
        }
      }
    }
  },
  {
    "schema": "kanbien.runtime-colour/v5",
    "productId": "kanbien-platform",
    "designId": "kanbien-authoritative",
    "recipe": "authoritative--contrasting-accent",
    "recipeVersion": 4,
    "engineVersion": "oklch-srgb-v7",
    "selection": {
      "primary": "#0891B2",
      "secondary": null,
      "theme": "light"
    },
    "policy": {
      "schema": "kanbien.colour-policy/v6",
      "themes": {
        "light": {
          "schema": "kanbien.colour-policy/v4",
          "direction": "authoritative",
          "strategy": "contrasting-accent",
          "defaultFamily": "authoritative-oxford",
          "palettes": [
            {
              "id": "authoritative-oxford",
              "label": "Oxford ink",
              "primaryAnchors": [
                "#17314F"
              ],
              "secondaryAnchors": [
                "#194C50"
              ],
              "accentAnchors": [
                "#A77F30"
              ],
              "neutral": "#E7E5DE",
              "surfaces": {
                "page": "#E7E5DE",
                "section": "#D4D1C6",
                "raised": "#FBF9F1",
                "banner": "#17314F"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.15,
              "shadowChroma": 0.4
            },
            {
              "id": "authoritative-burgundy",
              "label": "Burgundy seal",
              "primaryAnchors": [
                "#6E2035"
              ],
              "secondaryAnchors": [
                "#653B56"
              ],
              "accentAnchors": [
                "#46603C"
              ],
              "neutral": "#EFE3DA",
              "surfaces": {
                "page": "#EFE3DA",
                "section": "#DFC9BB",
                "raised": "#FFF8F1",
                "banner": "#6E2035"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.15,
              "shadowChroma": 0.4
            },
            {
              "id": "authoritative-evergreen",
              "label": "Evergreen authority",
              "primaryAnchors": [
                "#143F34"
              ],
              "secondaryAnchors": [
                "#244653"
              ],
              "accentAnchors": [
                "#B85B3D"
              ],
              "neutral": "#E9EFE5",
              "surfaces": {
                "page": "#E9EFE5",
                "section": "#D4E0CD",
                "raised": "#F8FBF4",
                "banner": "#143F34"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.15,
              "shadowChroma": 0.4
            }
          ],
          "compositions": [
            {
              "family": "authoritative-burgundy",
              "request": "#DC2626",
              "palette": {
                "id": "authoritative-burgundy-red",
                "label": "Burgundy seal / Seal ink",
                "primaryAnchors": [
                  "#470D1E"
                ],
                "secondaryAnchors": [
                  "#6B445D"
                ],
                "accentAnchors": [
                  "#45782E"
                ],
                "neutral": "#EFE3DA",
                "surfaces": {
                  "page": "#EFE3DA",
                  "section": "#DFC9BB",
                  "raised": "#FFF8F1",
                  "banner": "#470D1E"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.12,
                "shadowChroma": 0.35
              }
            },
            {
              "family": "authoritative-burgundy",
              "request": "#EA580C",
              "palette": {
                "id": "authoritative-burgundy-orange",
                "label": "Burgundy seal / Formal imprint",
                "primaryAnchors": [
                  "#641F31"
                ],
                "secondaryAnchors": [
                  "#7E556F"
                ],
                "accentAnchors": [
                  "#54893E"
                ],
                "neutral": "#EFE3DA",
                "surfaces": {
                  "page": "#EFE3DA",
                  "section": "#DFC9BB",
                  "raised": "#FFF8F1",
                  "banner": "#641F31"
                },
                "lightness": [
                  0.99,
                  0.910833,
                  0.831667,
                  0.7525,
                  0.673333,
                  0.594167,
                  0.515,
                  0.41625,
                  0.3175,
                  0.21875,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.145,
                "shadowChroma": 0.4125
              }
            },
            {
              "family": "authoritative-burgundy",
              "request": "#D97706",
              "palette": {
                "id": "authoritative-burgundy-amber",
                "label": "Burgundy seal / Oxide finish",
                "primaryAnchors": [
                  "#823245"
                ],
                "secondaryAnchors": [
                  "#936582"
                ],
                "accentAnchors": [
                  "#659A4F"
                ],
                "neutral": "#EFE3DA",
                "surfaces": {
                  "page": "#EFE3DA",
                  "section": "#DFC9BB",
                  "raised": "#FFF8F1",
                  "banner": "#823245"
                },
                "lightness": [
                  0.99,
                  0.923333,
                  0.856667,
                  0.79,
                  0.723333,
                  0.656667,
                  0.59,
                  0.4725,
                  0.355,
                  0.2375,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.17,
                "shadowChroma": 0.475
              }
            },
            {
              "family": "authoritative-burgundy",
              "request": "#EAB308",
              "palette": {
                "id": "authoritative-burgundy-yellow",
                "label": "Burgundy seal / Polished paper",
                "primaryAnchors": [
                  "#A1465B"
                ],
                "secondaryAnchors": [
                  "#A97696"
                ],
                "accentAnchors": [
                  "#75AB5F"
                ],
                "neutral": "#EFE3DA",
                "surfaces": {
                  "page": "#EFE3DA",
                  "section": "#DFC9BB",
                  "raised": "#FFF8F1",
                  "banner": "#A1465B"
                },
                "lightness": [
                  0.99,
                  0.935833,
                  0.881667,
                  0.8275,
                  0.773333,
                  0.719167,
                  0.665,
                  0.52875,
                  0.3925,
                  0.25625,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.195,
                "shadowChroma": 0.5375
              }
            },
            {
              "family": "authoritative-evergreen",
              "request": "#65A30D",
              "palette": {
                "id": "authoritative-evergreen-lime",
                "label": "Evergreen authority / Seal ink",
                "primaryAnchors": [
                  "#082D24"
                ],
                "secondaryAnchors": [
                  "#245A6E"
                ],
                "accentAnchors": [
                  "#A14C31"
                ],
                "neutral": "#E9EFE5",
                "surfaces": {
                  "page": "#E9EFE5",
                  "section": "#D4E0CD",
                  "raised": "#F8FBF4",
                  "banner": "#082D24"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.12,
                "shadowChroma": 0.35
              }
            },
            {
              "family": "authoritative-evergreen",
              "request": "#16A34A",
              "palette": {
                "id": "authoritative-evergreen-green",
                "label": "Evergreen authority / Oxide finish",
                "primaryAnchors": [
                  "#315B4F"
                ],
                "secondaryAnchors": [
                  "#497E93"
                ],
                "accentAnchors": [
                  "#CA6B4C"
                ],
                "neutral": "#E9EFE5",
                "surfaces": {
                  "page": "#E9EFE5",
                  "section": "#D4E0CD",
                  "raised": "#F8FBF4",
                  "banner": "#315B4F"
                },
                "lightness": [
                  0.99,
                  0.923333,
                  0.856667,
                  0.79,
                  0.723333,
                  0.656667,
                  0.59,
                  0.4725,
                  0.355,
                  0.2375,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.17,
                "shadowChroma": 0.475
              }
            },
            {
              "family": "authoritative-evergreen",
              "request": "#0D9488",
              "palette": {
                "id": "authoritative-evergreen-teal",
                "label": "Evergreen authority / Ivory field",
                "primaryAnchors": [
                  "#588D7D"
                ],
                "secondaryAnchors": [
                  "#6EA4BA"
                ],
                "accentAnchors": [
                  "#F88762"
                ],
                "neutral": "#E9EFE5",
                "surfaces": {
                  "page": "#E9EFE5",
                  "section": "#D4E0CD",
                  "raised": "#F8FBF4",
                  "banner": "#588D7D"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.22,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "authoritative-oxford",
              "request": "#0891B2",
              "palette": {
                "id": "authoritative-oxford-cyan",
                "label": "Oxford ink / Seal ink",
                "primaryAnchors": [
                  "#14273E"
                ],
                "secondaryAnchors": [
                  "#1A5D62"
                ],
                "accentAnchors": [
                  "#886100"
                ],
                "neutral": "#E7E5DE",
                "surfaces": {
                  "page": "#E7E5DE",
                  "section": "#D4D1C6",
                  "raised": "#FBF9F1",
                  "banner": "#14273E"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.12,
                "shadowChroma": 0.35
              }
            },
            {
              "family": "authoritative-oxford",
              "request": "#2563EB",
              "palette": {
                "id": "authoritative-oxford-blue",
                "label": "Oxford ink / Formal imprint",
                "primaryAnchors": [
                  "#2B4461"
                ],
                "secondaryAnchors": [
                  "#36757A"
                ],
                "accentAnchors": [
                  "#A2750A"
                ],
                "neutral": "#E7E5DE",
                "surfaces": {
                  "page": "#E7E5DE",
                  "section": "#D4D1C6",
                  "raised": "#FBF9F1",
                  "banner": "#2B4461"
                },
                "lightness": [
                  0.99,
                  0.915,
                  0.84,
                  0.765,
                  0.69,
                  0.615,
                  0.54,
                  0.435,
                  0.33,
                  0.225,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.153333,
                "shadowChroma": 0.433333
              }
            },
            {
              "family": "authoritative-oxford",
              "request": "#4F46E5",
              "palette": {
                "id": "authoritative-oxford-indigo",
                "label": "Oxford ink / Stone panel",
                "primaryAnchors": [
                  "#456286"
                ],
                "secondaryAnchors": [
                  "#4F8E93"
                ],
                "accentAnchors": [
                  "#B98C2F"
                ],
                "neutral": "#E7E5DE",
                "surfaces": {
                  "page": "#E7E5DE",
                  "section": "#D4D1C6",
                  "raised": "#FBF9F1",
                  "banner": "#456286"
                },
                "lightness": [
                  0.99,
                  0.931667,
                  0.873333,
                  0.815,
                  0.756667,
                  0.698333,
                  0.64,
                  0.51,
                  0.38,
                  0.25,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.186667,
                "shadowChroma": 0.516667
              }
            },
            {
              "family": "authoritative-oxford",
              "request": "#9333EA",
              "palette": {
                "id": "authoritative-oxford-purple",
                "label": "Oxford ink / Ivory field",
                "primaryAnchors": [
                  "#6083AD"
                ],
                "secondaryAnchors": [
                  "#69A8AD"
                ],
                "accentAnchors": [
                  "#D2A245"
                ],
                "neutral": "#E7E5DE",
                "surfaces": {
                  "page": "#E7E5DE",
                  "section": "#D4D1C6",
                  "raised": "#FBF9F1",
                  "banner": "#6083AD"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.22,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "authoritative-burgundy",
              "request": "#DB2777",
              "palette": {
                "id": "authoritative-burgundy-pink",
                "label": "Burgundy seal / Ivory field",
                "primaryAnchors": [
                  "#C15A71"
                ],
                "secondaryAnchors": [
                  "#C087AA"
                ],
                "accentAnchors": [
                  "#86BD70"
                ],
                "neutral": "#EFE3DA",
                "surfaces": {
                  "page": "#EFE3DA",
                  "section": "#DFC9BB",
                  "raised": "#FFF8F1",
                  "banner": "#C15A71"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.22,
                "shadowChroma": 0.6
              }
            }
          ]
        },
        "dark": {
          "schema": "kanbien.colour-policy/v4",
          "direction": "authoritative",
          "strategy": "contrasting-accent",
          "defaultFamily": "authoritative-oxford",
          "palettes": [
            {
              "id": "authoritative-oxford",
              "label": "Oxford ink",
              "primaryAnchors": [
                "#17314F"
              ],
              "secondaryAnchors": [
                "#194C50"
              ],
              "accentAnchors": [
                "#A77F30"
              ],
              "neutral": "#08090C",
              "surfaces": {
                "page": "#08090C",
                "section": "#0F1215",
                "raised": "#171B1F",
                "banner": "#111418"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.3,
              "shadowChroma": 0.6
            },
            {
              "id": "authoritative-burgundy",
              "label": "Burgundy seal",
              "primaryAnchors": [
                "#6E2035"
              ],
              "secondaryAnchors": [
                "#653B56"
              ],
              "accentAnchors": [
                "#46603C"
              ],
              "neutral": "#0B0809",
              "surfaces": {
                "page": "#0B0809",
                "section": "#151011",
                "raised": "#1F191A",
                "banner": "#181213"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.3,
              "shadowChroma": 0.6
            },
            {
              "id": "authoritative-evergreen",
              "label": "Evergreen authority",
              "primaryAnchors": [
                "#143F34"
              ],
              "secondaryAnchors": [
                "#244653"
              ],
              "accentAnchors": [
                "#B85B3D"
              ],
              "neutral": "#070A09",
              "surfaces": {
                "page": "#070A09",
                "section": "#0E1311",
                "raised": "#161C1A",
                "banner": "#101513"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.3,
              "shadowChroma": 0.6
            }
          ],
          "compositions": [
            {
              "family": "authoritative-burgundy",
              "request": "#DC2626",
              "palette": {
                "id": "authoritative-burgundy-red",
                "label": "Burgundy seal / Seal ink",
                "primaryAnchors": [
                  "#470D1E"
                ],
                "secondaryAnchors": [
                  "#6B445D"
                ],
                "accentAnchors": [
                  "#45782E"
                ],
                "neutral": "#0B0809",
                "surfaces": {
                  "page": "#0B0809",
                  "section": "#151011",
                  "raised": "#1F191A",
                  "banner": "#181213"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "authoritative-burgundy",
              "request": "#EA580C",
              "palette": {
                "id": "authoritative-burgundy-orange",
                "label": "Burgundy seal / Formal imprint",
                "primaryAnchors": [
                  "#641F31"
                ],
                "secondaryAnchors": [
                  "#7E556F"
                ],
                "accentAnchors": [
                  "#54893E"
                ],
                "neutral": "#0B0809",
                "surfaces": {
                  "page": "#0B0809",
                  "section": "#151011",
                  "raised": "#1F191A",
                  "banner": "#181213"
                },
                "lightness": [
                  0.99,
                  0.910833,
                  0.831667,
                  0.7525,
                  0.673333,
                  0.594167,
                  0.515,
                  0.41625,
                  0.3175,
                  0.21875,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "authoritative-burgundy",
              "request": "#D97706",
              "palette": {
                "id": "authoritative-burgundy-amber",
                "label": "Burgundy seal / Oxide finish",
                "primaryAnchors": [
                  "#77283C"
                ],
                "secondaryAnchors": [
                  "#936582"
                ],
                "accentAnchors": [
                  "#659A4F"
                ],
                "neutral": "#0B0809",
                "surfaces": {
                  "page": "#0B0809",
                  "section": "#151011",
                  "raised": "#1F191A",
                  "banner": "#181213"
                },
                "lightness": [
                  0.99,
                  0.923333,
                  0.856667,
                  0.79,
                  0.723333,
                  0.656667,
                  0.59,
                  0.4725,
                  0.355,
                  0.2375,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "authoritative-burgundy",
              "request": "#EAB308",
              "palette": {
                "id": "authoritative-burgundy-yellow",
                "label": "Burgundy seal / Polished paper",
                "primaryAnchors": [
                  "#7B233B"
                ],
                "secondaryAnchors": [
                  "#A97696"
                ],
                "accentAnchors": [
                  "#75AB5F"
                ],
                "neutral": "#0B0809",
                "surfaces": {
                  "page": "#0B0809",
                  "section": "#151011",
                  "raised": "#1F191A",
                  "banner": "#181213"
                },
                "lightness": [
                  0.99,
                  0.935833,
                  0.881667,
                  0.8275,
                  0.773333,
                  0.719167,
                  0.665,
                  0.52875,
                  0.3925,
                  0.25625,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "authoritative-evergreen",
              "request": "#65A30D",
              "palette": {
                "id": "authoritative-evergreen-lime",
                "label": "Evergreen authority / Seal ink",
                "primaryAnchors": [
                  "#082D24"
                ],
                "secondaryAnchors": [
                  "#245A6E"
                ],
                "accentAnchors": [
                  "#A14C31"
                ],
                "neutral": "#070A09",
                "surfaces": {
                  "page": "#070A09",
                  "section": "#0E1311",
                  "raised": "#161C1A",
                  "banner": "#101513"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "authoritative-evergreen",
              "request": "#16A34A",
              "palette": {
                "id": "authoritative-evergreen-green",
                "label": "Evergreen authority / Oxide finish",
                "primaryAnchors": [
                  "#285246"
                ],
                "secondaryAnchors": [
                  "#497E93"
                ],
                "accentAnchors": [
                  "#CA6B4C"
                ],
                "neutral": "#070A09",
                "surfaces": {
                  "page": "#070A09",
                  "section": "#0E1311",
                  "raised": "#161C1A",
                  "banner": "#101513"
                },
                "lightness": [
                  0.99,
                  0.923333,
                  0.856667,
                  0.79,
                  0.723333,
                  0.656667,
                  0.59,
                  0.4725,
                  0.355,
                  0.2375,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "authoritative-evergreen",
              "request": "#0D9488",
              "palette": {
                "id": "authoritative-evergreen-teal",
                "label": "Evergreen authority / Ivory field",
                "primaryAnchors": [
                  "#1E5446"
                ],
                "secondaryAnchors": [
                  "#6EA4BA"
                ],
                "accentAnchors": [
                  "#F88762"
                ],
                "neutral": "#070A09",
                "surfaces": {
                  "page": "#070A09",
                  "section": "#0E1311",
                  "raised": "#161C1A",
                  "banner": "#101513"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "authoritative-oxford",
              "request": "#0891B2",
              "palette": {
                "id": "authoritative-oxford-cyan",
                "label": "Oxford ink / Seal ink",
                "primaryAnchors": [
                  "#14273E"
                ],
                "secondaryAnchors": [
                  "#1A5D62"
                ],
                "accentAnchors": [
                  "#886100"
                ],
                "neutral": "#08090C",
                "surfaces": {
                  "page": "#08090C",
                  "section": "#0F1215",
                  "raised": "#171B1F",
                  "banner": "#111418"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "authoritative-oxford",
              "request": "#2563EB",
              "palette": {
                "id": "authoritative-oxford-blue",
                "label": "Oxford ink / Formal imprint",
                "primaryAnchors": [
                  "#2B4461"
                ],
                "secondaryAnchors": [
                  "#36757A"
                ],
                "accentAnchors": [
                  "#A2750A"
                ],
                "neutral": "#08090C",
                "surfaces": {
                  "page": "#08090C",
                  "section": "#0F1215",
                  "raised": "#171B1F",
                  "banner": "#111418"
                },
                "lightness": [
                  0.99,
                  0.915,
                  0.84,
                  0.765,
                  0.69,
                  0.615,
                  0.54,
                  0.435,
                  0.33,
                  0.225,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "authoritative-oxford",
              "request": "#4F46E5",
              "palette": {
                "id": "authoritative-oxford-indigo",
                "label": "Oxford ink / Stone panel",
                "primaryAnchors": [
                  "#2D496B"
                ],
                "secondaryAnchors": [
                  "#4F8E93"
                ],
                "accentAnchors": [
                  "#B98C2F"
                ],
                "neutral": "#08090C",
                "surfaces": {
                  "page": "#08090C",
                  "section": "#0F1215",
                  "raised": "#171B1F",
                  "banner": "#111418"
                },
                "lightness": [
                  0.99,
                  0.931667,
                  0.873333,
                  0.815,
                  0.756667,
                  0.698333,
                  0.64,
                  0.51,
                  0.38,
                  0.25,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "authoritative-oxford",
              "request": "#9333EA",
              "palette": {
                "id": "authoritative-oxford-purple",
                "label": "Oxford ink / Ivory field",
                "primaryAnchors": [
                  "#28496F"
                ],
                "secondaryAnchors": [
                  "#69A8AD"
                ],
                "accentAnchors": [
                  "#D2A245"
                ],
                "neutral": "#08090C",
                "surfaces": {
                  "page": "#08090C",
                  "section": "#0F1215",
                  "raised": "#171B1F",
                  "banner": "#111418"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "authoritative-burgundy",
              "request": "#DB2777",
              "palette": {
                "id": "authoritative-burgundy-pink",
                "label": "Burgundy seal / Ivory field",
                "primaryAnchors": [
                  "#7E1C3A"
                ],
                "secondaryAnchors": [
                  "#C087AA"
                ],
                "accentAnchors": [
                  "#86BD70"
                ],
                "neutral": "#0B0809",
                "surfaces": {
                  "page": "#0B0809",
                  "section": "#151011",
                  "raised": "#1F191A",
                  "banner": "#181213"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            }
          ]
        },
        "desert": {
          "schema": "kanbien.colour-policy/v4",
          "direction": "authoritative",
          "strategy": "contrasting-accent",
          "defaultFamily": "authoritative-oxford",
          "palettes": [
            {
              "id": "authoritative-oxford",
              "label": "Oxford ink",
              "primaryAnchors": [
                "#17314F"
              ],
              "secondaryAnchors": [
                "#194C50"
              ],
              "accentAnchors": [
                "#A77F30"
              ],
              "neutral": "#F7F0E4",
              "surfaces": {
                "page": "#F7F0E4",
                "section": "#EDE0CB",
                "raised": "#FFFBF4",
                "banner": "#17314F"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.15,
              "shadowChroma": 0.4
            },
            {
              "id": "authoritative-burgundy",
              "label": "Burgundy seal",
              "primaryAnchors": [
                "#6E2035"
              ],
              "secondaryAnchors": [
                "#653B56"
              ],
              "accentAnchors": [
                "#46603C"
              ],
              "neutral": "#F6EDDF",
              "surfaces": {
                "page": "#F6EDDF",
                "section": "#EFE2CF",
                "raised": "#FEF8EF",
                "banner": "#6E2035"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.15,
              "shadowChroma": 0.4
            },
            {
              "id": "authoritative-evergreen",
              "label": "Evergreen authority",
              "primaryAnchors": [
                "#143F34"
              ],
              "secondaryAnchors": [
                "#244653"
              ],
              "accentAnchors": [
                "#B85B3D"
              ],
              "neutral": "#F8F1E7",
              "surfaces": {
                "page": "#F8F1E7",
                "section": "#EDE1D0",
                "raised": "#FFFAF2",
                "banner": "#143F34"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.15,
              "shadowChroma": 0.4
            }
          ],
          "compositions": [
            {
              "family": "authoritative-burgundy",
              "request": "#DC2626",
              "palette": {
                "id": "authoritative-burgundy-red",
                "label": "Burgundy seal / Seal ink",
                "primaryAnchors": [
                  "#470D1E"
                ],
                "secondaryAnchors": [
                  "#6B445D"
                ],
                "accentAnchors": [
                  "#45782E"
                ],
                "neutral": "#F6EDDF",
                "surfaces": {
                  "page": "#F6EDDF",
                  "section": "#EFE2CF",
                  "raised": "#FEF8EF",
                  "banner": "#470D1E"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.12,
                "shadowChroma": 0.35
              }
            },
            {
              "family": "authoritative-burgundy",
              "request": "#EA580C",
              "palette": {
                "id": "authoritative-burgundy-orange",
                "label": "Burgundy seal / Formal imprint",
                "primaryAnchors": [
                  "#641F31"
                ],
                "secondaryAnchors": [
                  "#7E556F"
                ],
                "accentAnchors": [
                  "#54893E"
                ],
                "neutral": "#F6EDDF",
                "surfaces": {
                  "page": "#F6EDDF",
                  "section": "#EFE2CF",
                  "raised": "#FEF8EF",
                  "banner": "#641F31"
                },
                "lightness": [
                  0.99,
                  0.910833,
                  0.831667,
                  0.7525,
                  0.673333,
                  0.594167,
                  0.515,
                  0.41625,
                  0.3175,
                  0.21875,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.145,
                "shadowChroma": 0.4125
              }
            },
            {
              "family": "authoritative-burgundy",
              "request": "#D97706",
              "palette": {
                "id": "authoritative-burgundy-amber",
                "label": "Burgundy seal / Oxide finish",
                "primaryAnchors": [
                  "#823245"
                ],
                "secondaryAnchors": [
                  "#936582"
                ],
                "accentAnchors": [
                  "#659A4F"
                ],
                "neutral": "#F6EDDF",
                "surfaces": {
                  "page": "#F6EDDF",
                  "section": "#EFE2CF",
                  "raised": "#FEF8EF",
                  "banner": "#823245"
                },
                "lightness": [
                  0.99,
                  0.923333,
                  0.856667,
                  0.79,
                  0.723333,
                  0.656667,
                  0.59,
                  0.4725,
                  0.355,
                  0.2375,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.17,
                "shadowChroma": 0.475
              }
            },
            {
              "family": "authoritative-burgundy",
              "request": "#EAB308",
              "palette": {
                "id": "authoritative-burgundy-yellow",
                "label": "Burgundy seal / Polished paper",
                "primaryAnchors": [
                  "#A1465B"
                ],
                "secondaryAnchors": [
                  "#A97696"
                ],
                "accentAnchors": [
                  "#75AB5F"
                ],
                "neutral": "#F6EDDF",
                "surfaces": {
                  "page": "#F6EDDF",
                  "section": "#EFE2CF",
                  "raised": "#FEF8EF",
                  "banner": "#A1465B"
                },
                "lightness": [
                  0.99,
                  0.935833,
                  0.881667,
                  0.8275,
                  0.773333,
                  0.719167,
                  0.665,
                  0.52875,
                  0.3925,
                  0.25625,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.195,
                "shadowChroma": 0.5375
              }
            },
            {
              "family": "authoritative-evergreen",
              "request": "#65A30D",
              "palette": {
                "id": "authoritative-evergreen-lime",
                "label": "Evergreen authority / Seal ink",
                "primaryAnchors": [
                  "#082D24"
                ],
                "secondaryAnchors": [
                  "#245A6E"
                ],
                "accentAnchors": [
                  "#A14C31"
                ],
                "neutral": "#F8F1E7",
                "surfaces": {
                  "page": "#F8F1E7",
                  "section": "#EDE1D0",
                  "raised": "#FFFAF2",
                  "banner": "#082D24"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.12,
                "shadowChroma": 0.35
              }
            },
            {
              "family": "authoritative-evergreen",
              "request": "#16A34A",
              "palette": {
                "id": "authoritative-evergreen-green",
                "label": "Evergreen authority / Oxide finish",
                "primaryAnchors": [
                  "#315B4F"
                ],
                "secondaryAnchors": [
                  "#497E93"
                ],
                "accentAnchors": [
                  "#CA6B4C"
                ],
                "neutral": "#F8F1E7",
                "surfaces": {
                  "page": "#F8F1E7",
                  "section": "#EDE1D0",
                  "raised": "#FFFAF2",
                  "banner": "#315B4F"
                },
                "lightness": [
                  0.99,
                  0.923333,
                  0.856667,
                  0.79,
                  0.723333,
                  0.656667,
                  0.59,
                  0.4725,
                  0.355,
                  0.2375,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.17,
                "shadowChroma": 0.475
              }
            },
            {
              "family": "authoritative-evergreen",
              "request": "#0D9488",
              "palette": {
                "id": "authoritative-evergreen-teal",
                "label": "Evergreen authority / Ivory field",
                "primaryAnchors": [
                  "#588D7D"
                ],
                "secondaryAnchors": [
                  "#6EA4BA"
                ],
                "accentAnchors": [
                  "#F88762"
                ],
                "neutral": "#F8F1E7",
                "surfaces": {
                  "page": "#F8F1E7",
                  "section": "#EDE1D0",
                  "raised": "#FFFAF2",
                  "banner": "#588D7D"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.22,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "authoritative-oxford",
              "request": "#0891B2",
              "palette": {
                "id": "authoritative-oxford-cyan",
                "label": "Oxford ink / Seal ink",
                "primaryAnchors": [
                  "#14273E"
                ],
                "secondaryAnchors": [
                  "#1A5D62"
                ],
                "accentAnchors": [
                  "#886100"
                ],
                "neutral": "#F7F0E4",
                "surfaces": {
                  "page": "#F7F0E4",
                  "section": "#EDE0CB",
                  "raised": "#FFFBF4",
                  "banner": "#14273E"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.12,
                "shadowChroma": 0.35
              }
            },
            {
              "family": "authoritative-oxford",
              "request": "#2563EB",
              "palette": {
                "id": "authoritative-oxford-blue",
                "label": "Oxford ink / Formal imprint",
                "primaryAnchors": [
                  "#2B4461"
                ],
                "secondaryAnchors": [
                  "#36757A"
                ],
                "accentAnchors": [
                  "#A2750A"
                ],
                "neutral": "#F7F0E4",
                "surfaces": {
                  "page": "#F7F0E4",
                  "section": "#EDE0CB",
                  "raised": "#FFFBF4",
                  "banner": "#2B4461"
                },
                "lightness": [
                  0.99,
                  0.915,
                  0.84,
                  0.765,
                  0.69,
                  0.615,
                  0.54,
                  0.435,
                  0.33,
                  0.225,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.153333,
                "shadowChroma": 0.433333
              }
            },
            {
              "family": "authoritative-oxford",
              "request": "#4F46E5",
              "palette": {
                "id": "authoritative-oxford-indigo",
                "label": "Oxford ink / Stone panel",
                "primaryAnchors": [
                  "#456286"
                ],
                "secondaryAnchors": [
                  "#4F8E93"
                ],
                "accentAnchors": [
                  "#B98C2F"
                ],
                "neutral": "#F7F0E4",
                "surfaces": {
                  "page": "#F7F0E4",
                  "section": "#EDE0CB",
                  "raised": "#FFFBF4",
                  "banner": "#456286"
                },
                "lightness": [
                  0.99,
                  0.931667,
                  0.873333,
                  0.815,
                  0.756667,
                  0.698333,
                  0.64,
                  0.51,
                  0.38,
                  0.25,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.186667,
                "shadowChroma": 0.516667
              }
            },
            {
              "family": "authoritative-oxford",
              "request": "#9333EA",
              "palette": {
                "id": "authoritative-oxford-purple",
                "label": "Oxford ink / Ivory field",
                "primaryAnchors": [
                  "#6083AD"
                ],
                "secondaryAnchors": [
                  "#69A8AD"
                ],
                "accentAnchors": [
                  "#D2A245"
                ],
                "neutral": "#F7F0E4",
                "surfaces": {
                  "page": "#F7F0E4",
                  "section": "#EDE0CB",
                  "raised": "#FFFBF4",
                  "banner": "#6083AD"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.22,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "authoritative-burgundy",
              "request": "#DB2777",
              "palette": {
                "id": "authoritative-burgundy-pink",
                "label": "Burgundy seal / Ivory field",
                "primaryAnchors": [
                  "#C15A71"
                ],
                "secondaryAnchors": [
                  "#C087AA"
                ],
                "accentAnchors": [
                  "#86BD70"
                ],
                "neutral": "#F6EDDF",
                "surfaces": {
                  "page": "#F6EDDF",
                  "section": "#EFE2CF",
                  "raised": "#FEF8EF",
                  "banner": "#C15A71"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.22,
                "shadowChroma": 0.6
              }
            }
          ]
        }
      }
    }
  },
  {
    "schema": "kanbien.runtime-colour/v5",
    "productId": "kanbien-platform",
    "designId": "kanbien-historical",
    "recipe": "historical--nearby-hue",
    "recipeVersion": 4,
    "engineVersion": "oklch-srgb-v7",
    "selection": {
      "primary": "#DC2626",
      "secondary": null,
      "theme": "light"
    },
    "policy": {
      "schema": "kanbien.colour-policy/v6",
      "themes": {
        "light": {
          "schema": "kanbien.colour-policy/v4",
          "direction": "historical",
          "strategy": "nearby-hue",
          "defaultFamily": "historical-manuscript",
          "palettes": [
            {
              "id": "historical-manuscript",
              "label": "Manuscript and gold",
              "primaryAnchors": [
                "#7B2035"
              ],
              "secondaryAnchors": [
                "#8A493C"
              ],
              "accentAnchors": [
                "#426438"
              ],
              "neutral": "#EEDFC4",
              "surfaces": {
                "page": "#EEDFC4",
                "section": "#E1CDA7",
                "raised": "#FFF7E5",
                "banner": "#7B2035"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.15,
              "shadowChroma": 0.4
            },
            {
              "id": "historical-botanical",
              "label": "Botanical folio",
              "primaryAnchors": [
                "#315742"
              ],
              "secondaryAnchors": [
                "#456942"
              ],
              "accentAnchors": [
                "#A35B28"
              ],
              "neutral": "#E9E0C8",
              "surfaces": {
                "page": "#E9E0C8",
                "section": "#D6C7A6",
                "raised": "#F8F2DF",
                "banner": "#315742"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.15,
              "shadowChroma": 0.4
            },
            {
              "id": "historical-metal",
              "label": "Antique metal",
              "primaryAnchors": [
                "#956C23"
              ],
              "secondaryAnchors": [
                "#92603D"
              ],
              "accentAnchors": [
                "#514078"
              ],
              "neutral": "#EEE0B9",
              "surfaces": {
                "page": "#EEE0B9",
                "section": "#DAC58E",
                "raised": "#FFF4D6",
                "banner": "#956C23"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.15,
              "shadowChroma": 0.4
            }
          ],
          "compositions": [
            {
              "family": "historical-manuscript",
              "request": "#DC2626",
              "palette": {
                "id": "historical-manuscript-red",
                "label": "Manuscript and gold / Archive ink",
                "primaryAnchors": [
                  "#611C2A"
                ],
                "secondaryAnchors": [
                  "#754338"
                ],
                "accentAnchors": [
                  "#427930"
                ],
                "neutral": "#EEDFC4",
                "surfaces": {
                  "page": "#EEDFC4",
                  "section": "#E1CDA7",
                  "raised": "#FFF7E5",
                  "banner": "#611C2A"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.12,
                "shadowChroma": 0.35
              }
            },
            {
              "family": "historical-manuscript",
              "request": "#EA580C",
              "palette": {
                "id": "historical-manuscript-orange",
                "label": "Manuscript and gold / Dried pigment",
                "primaryAnchors": [
                  "#7F2E3E"
                ],
                "secondaryAnchors": [
                  "#8D5245"
                ],
                "accentAnchors": [
                  "#528941"
                ],
                "neutral": "#EEDFC4",
                "surfaces": {
                  "page": "#EEDFC4",
                  "section": "#E1CDA7",
                  "raised": "#FFF7E5",
                  "banner": "#7F2E3E"
                },
                "lightness": [
                  0.99,
                  0.910833,
                  0.831667,
                  0.7525,
                  0.673333,
                  0.594167,
                  0.515,
                  0.41625,
                  0.3175,
                  0.21875,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.145,
                "shadowChroma": 0.4125
              }
            },
            {
              "family": "historical-metal",
              "request": "#D97706",
              "palette": {
                "id": "historical-metal-amber",
                "label": "Antique metal / Archive ink",
                "primaryAnchors": [
                  "#4C3200"
                ],
                "secondaryAnchors": [
                  "#6F482E"
                ],
                "accentAnchors": [
                  "#7058A5"
                ],
                "neutral": "#EEE0B9",
                "surfaces": {
                  "page": "#EEE0B9",
                  "section": "#DAC58E",
                  "raised": "#FFF4D6",
                  "banner": "#4C3200"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.12,
                "shadowChroma": 0.35
              }
            },
            {
              "family": "historical-metal",
              "request": "#EAB308",
              "palette": {
                "id": "historical-metal-yellow",
                "label": "Antique metal / Gilded edge",
                "primaryAnchors": [
                  "#BE8B2F"
                ],
                "secondaryAnchors": [
                  "#CB8B5E"
                ],
                "accentAnchors": [
                  "#B29BEE"
                ],
                "neutral": "#EEE0B9",
                "surfaces": {
                  "page": "#EEE0B9",
                  "section": "#DAC58E",
                  "raised": "#FFF4D6",
                  "banner": "#BE8B2F"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.22,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "historical-botanical",
              "request": "#65A30D",
              "palette": {
                "id": "historical-botanical-lime",
                "label": "Botanical folio / Archive ink",
                "primaryAnchors": [
                  "#223F2F"
                ],
                "secondaryAnchors": [
                  "#3D5C3A"
                ],
                "accentAnchors": [
                  "#9D5218"
                ],
                "neutral": "#E9E0C8",
                "surfaces": {
                  "page": "#E9E0C8",
                  "section": "#D6C7A6",
                  "raised": "#F8F2DF",
                  "banner": "#223F2F"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.12,
                "shadowChroma": 0.35
              }
            },
            {
              "family": "historical-botanical",
              "request": "#16A34A",
              "palette": {
                "id": "historical-botanical-green",
                "label": "Botanical folio / Dried pigment",
                "primaryAnchors": [
                  "#355643"
                ],
                "secondaryAnchors": [
                  "#4D6E4B"
                ],
                "accentAnchors": [
                  "#AF622C"
                ],
                "neutral": "#E9E0C8",
                "surfaces": {
                  "page": "#E9E0C8",
                  "section": "#D6C7A6",
                  "raised": "#F8F2DF",
                  "banner": "#355643"
                },
                "lightness": [
                  0.99,
                  0.910833,
                  0.831667,
                  0.7525,
                  0.673333,
                  0.594167,
                  0.515,
                  0.41625,
                  0.3175,
                  0.21875,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.145,
                "shadowChroma": 0.4125
              }
            },
            {
              "family": "historical-botanical",
              "request": "#0D9488",
              "palette": {
                "id": "historical-botanical-teal",
                "label": "Botanical folio / Illuminated margin",
                "primaryAnchors": [
                  "#486F59"
                ],
                "secondaryAnchors": [
                  "#5C8159"
                ],
                "accentAnchors": [
                  "#C1733E"
                ],
                "neutral": "#E9E0C8",
                "surfaces": {
                  "page": "#E9E0C8",
                  "section": "#D6C7A6",
                  "raised": "#F8F2DF",
                  "banner": "#486F59"
                },
                "lightness": [
                  0.99,
                  0.923333,
                  0.856667,
                  0.79,
                  0.723333,
                  0.656667,
                  0.59,
                  0.4725,
                  0.355,
                  0.2375,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.17,
                "shadowChroma": 0.475
              }
            },
            {
              "family": "historical-botanical",
              "request": "#0891B2",
              "palette": {
                "id": "historical-botanical-cyan",
                "label": "Botanical folio / Vellum light",
                "primaryAnchors": [
                  "#5C886F"
                ],
                "secondaryAnchors": [
                  "#6B9568"
                ],
                "accentAnchors": [
                  "#D4834C"
                ],
                "neutral": "#E9E0C8",
                "surfaces": {
                  "page": "#E9E0C8",
                  "section": "#D6C7A6",
                  "raised": "#F8F2DF",
                  "banner": "#5C886F"
                },
                "lightness": [
                  0.99,
                  0.935833,
                  0.881667,
                  0.8275,
                  0.773333,
                  0.719167,
                  0.665,
                  0.52875,
                  0.3925,
                  0.25625,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.195,
                "shadowChroma": 0.5375
              }
            },
            {
              "family": "historical-botanical",
              "request": "#2563EB",
              "palette": {
                "id": "historical-botanical-blue",
                "label": "Botanical folio / Gilded edge",
                "primaryAnchors": [
                  "#71A286"
                ],
                "secondaryAnchors": [
                  "#7BAA77"
                ],
                "accentAnchors": [
                  "#EB9257"
                ],
                "neutral": "#E9E0C8",
                "surfaces": {
                  "page": "#E9E0C8",
                  "section": "#D6C7A6",
                  "raised": "#F8F2DF",
                  "banner": "#71A286"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.22,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "historical-manuscript",
              "request": "#4F46E5",
              "palette": {
                "id": "historical-manuscript-indigo",
                "label": "Manuscript and gold / Illuminated margin",
                "primaryAnchors": [
                  "#9E4152"
                ],
                "secondaryAnchors": [
                  "#A56153"
                ],
                "accentAnchors": [
                  "#629A51"
                ],
                "neutral": "#EEDFC4",
                "surfaces": {
                  "page": "#EEDFC4",
                  "section": "#E1CDA7",
                  "raised": "#FFF7E5",
                  "banner": "#9E4152"
                },
                "lightness": [
                  0.99,
                  0.923333,
                  0.856667,
                  0.79,
                  0.723333,
                  0.656667,
                  0.59,
                  0.4725,
                  0.355,
                  0.2375,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.17,
                "shadowChroma": 0.475
              }
            },
            {
              "family": "historical-manuscript",
              "request": "#9333EA",
              "palette": {
                "id": "historical-manuscript-purple",
                "label": "Manuscript and gold / Vellum light",
                "primaryAnchors": [
                  "#BF5567"
                ],
                "secondaryAnchors": [
                  "#BD7161"
                ],
                "accentAnchors": [
                  "#72AB61"
                ],
                "neutral": "#EEDFC4",
                "surfaces": {
                  "page": "#EEDFC4",
                  "section": "#E1CDA7",
                  "raised": "#FFF7E5",
                  "banner": "#BF5567"
                },
                "lightness": [
                  0.99,
                  0.935833,
                  0.881667,
                  0.8275,
                  0.773333,
                  0.719167,
                  0.665,
                  0.52875,
                  0.3925,
                  0.25625,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.195,
                "shadowChroma": 0.5375
              }
            },
            {
              "family": "historical-manuscript",
              "request": "#DB2777",
              "palette": {
                "id": "historical-manuscript-pink",
                "label": "Manuscript and gold / Gilded edge",
                "primaryAnchors": [
                  "#E1697D"
                ],
                "secondaryAnchors": [
                  "#D6816F"
                ],
                "accentAnchors": [
                  "#83BD72"
                ],
                "neutral": "#EEDFC4",
                "surfaces": {
                  "page": "#EEDFC4",
                  "section": "#E1CDA7",
                  "raised": "#FFF7E5",
                  "banner": "#E1697D"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.22,
                "shadowChroma": 0.6
              }
            }
          ]
        },
        "dark": {
          "schema": "kanbien.colour-policy/v4",
          "direction": "historical",
          "strategy": "nearby-hue",
          "defaultFamily": "historical-manuscript",
          "palettes": [
            {
              "id": "historical-manuscript",
              "label": "Manuscript and gold",
              "primaryAnchors": [
                "#761B31"
              ],
              "secondaryAnchors": [
                "#8A493C"
              ],
              "accentAnchors": [
                "#426438"
              ],
              "neutral": "#100D0E",
              "surfaces": {
                "page": "#100D0E",
                "section": "#171316",
                "raised": "#201B1D",
                "banner": "#191316"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.2,
              "shadowChroma": 0.5
            },
            {
              "id": "historical-botanical",
              "label": "Botanical folio",
              "primaryAnchors": [
                "#264C37"
              ],
              "secondaryAnchors": [
                "#456942"
              ],
              "accentAnchors": [
                "#A35B28"
              ],
              "neutral": "#0C100E",
              "surfaces": {
                "page": "#0C100E",
                "section": "#131815",
                "raised": "#1B221E",
                "banner": "#131A16"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.18,
              "shadowChroma": 0.5
            },
            {
              "id": "historical-metal",
              "label": "Antique metal",
              "primaryAnchors": [
                "#593C00"
              ],
              "secondaryAnchors": [
                "#92603D"
              ],
              "accentAnchors": [
                "#514078"
              ],
              "neutral": "#100F0C",
              "surfaces": {
                "page": "#100F0C",
                "section": "#181612",
                "raised": "#221F19",
                "banner": "#1A1712"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.2,
              "shadowChroma": 0.55
            }
          ],
          "compositions": [
            {
              "family": "historical-manuscript",
              "request": "#DC2626",
              "palette": {
                "id": "historical-manuscript-red",
                "label": "Manuscript and gold / Archive ink",
                "primaryAnchors": [
                  "#611C2A"
                ],
                "secondaryAnchors": [
                  "#754338"
                ],
                "accentAnchors": [
                  "#427930"
                ],
                "neutral": "#100D0E",
                "surfaces": {
                  "page": "#100D0E",
                  "section": "#171316",
                  "raised": "#201B1D",
                  "banner": "#191316"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.2,
                "shadowChroma": 0.5
              }
            },
            {
              "family": "historical-manuscript",
              "request": "#EA580C",
              "palette": {
                "id": "historical-manuscript-orange",
                "label": "Manuscript and gold / Dried pigment",
                "primaryAnchors": [
                  "#712133"
                ],
                "secondaryAnchors": [
                  "#8D5245"
                ],
                "accentAnchors": [
                  "#528941"
                ],
                "neutral": "#100D0E",
                "surfaces": {
                  "page": "#100D0E",
                  "section": "#171316",
                  "raised": "#201B1D",
                  "banner": "#191316"
                },
                "lightness": [
                  0.99,
                  0.910833,
                  0.831667,
                  0.7525,
                  0.673333,
                  0.594167,
                  0.515,
                  0.41625,
                  0.3175,
                  0.21875,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.2,
                "shadowChroma": 0.5
              }
            },
            {
              "family": "historical-metal",
              "request": "#D97706",
              "palette": {
                "id": "historical-metal-amber",
                "label": "Antique metal / Archive ink",
                "primaryAnchors": [
                  "#4C3200"
                ],
                "secondaryAnchors": [
                  "#6F482E"
                ],
                "accentAnchors": [
                  "#7058A5"
                ],
                "neutral": "#100F0C",
                "surfaces": {
                  "page": "#100F0C",
                  "section": "#181612",
                  "raised": "#221F19",
                  "banner": "#1A1712"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.2,
                "shadowChroma": 0.55
              }
            },
            {
              "family": "historical-metal",
              "request": "#EAB308",
              "palette": {
                "id": "historical-metal-yellow",
                "label": "Antique metal / Gilded edge",
                "primaryAnchors": [
                  "#593C00"
                ],
                "secondaryAnchors": [
                  "#CB8B5E"
                ],
                "accentAnchors": [
                  "#B29BEE"
                ],
                "neutral": "#100F0C",
                "surfaces": {
                  "page": "#100F0C",
                  "section": "#181612",
                  "raised": "#221F19",
                  "banner": "#1A1712"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.2,
                "shadowChroma": 0.55
              }
            },
            {
              "family": "historical-botanical",
              "request": "#65A30D",
              "palette": {
                "id": "historical-botanical-lime",
                "label": "Botanical folio / Archive ink",
                "primaryAnchors": [
                  "#223F2F"
                ],
                "secondaryAnchors": [
                  "#3D5C3A"
                ],
                "accentAnchors": [
                  "#9D5218"
                ],
                "neutral": "#0C100E",
                "surfaces": {
                  "page": "#0C100E",
                  "section": "#131815",
                  "raised": "#1B221E",
                  "banner": "#131A16"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.18,
                "shadowChroma": 0.5
              }
            },
            {
              "family": "historical-botanical",
              "request": "#16A34A",
              "palette": {
                "id": "historical-botanical-green",
                "label": "Botanical folio / Dried pigment",
                "primaryAnchors": [
                  "#2A4B38"
                ],
                "secondaryAnchors": [
                  "#4D6E4B"
                ],
                "accentAnchors": [
                  "#AF622C"
                ],
                "neutral": "#0C100E",
                "surfaces": {
                  "page": "#0C100E",
                  "section": "#131815",
                  "raised": "#1B221E",
                  "banner": "#131A16"
                },
                "lightness": [
                  0.99,
                  0.910833,
                  0.831667,
                  0.7525,
                  0.673333,
                  0.594167,
                  0.515,
                  0.41625,
                  0.3175,
                  0.21875,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.18,
                "shadowChroma": 0.5
              }
            },
            {
              "family": "historical-botanical",
              "request": "#0D9488",
              "palette": {
                "id": "historical-botanical-teal",
                "label": "Botanical folio / Illuminated margin",
                "primaryAnchors": [
                  "#254C37"
                ],
                "secondaryAnchors": [
                  "#5C8159"
                ],
                "accentAnchors": [
                  "#C1733E"
                ],
                "neutral": "#0C100E",
                "surfaces": {
                  "page": "#0C100E",
                  "section": "#131815",
                  "raised": "#1B221E",
                  "banner": "#131A16"
                },
                "lightness": [
                  0.99,
                  0.923333,
                  0.856667,
                  0.79,
                  0.723333,
                  0.656667,
                  0.59,
                  0.4725,
                  0.355,
                  0.2375,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.18,
                "shadowChroma": 0.5
              }
            },
            {
              "family": "historical-botanical",
              "request": "#0891B2",
              "palette": {
                "id": "historical-botanical-cyan",
                "label": "Botanical folio / Vellum light",
                "primaryAnchors": [
                  "#214C36"
                ],
                "secondaryAnchors": [
                  "#6B9568"
                ],
                "accentAnchors": [
                  "#D4834C"
                ],
                "neutral": "#0C100E",
                "surfaces": {
                  "page": "#0C100E",
                  "section": "#131815",
                  "raised": "#1B221E",
                  "banner": "#131A16"
                },
                "lightness": [
                  0.99,
                  0.935833,
                  0.881667,
                  0.8275,
                  0.773333,
                  0.719167,
                  0.665,
                  0.52875,
                  0.3925,
                  0.25625,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.18,
                "shadowChroma": 0.5
              }
            },
            {
              "family": "historical-botanical",
              "request": "#2563EB",
              "palette": {
                "id": "historical-botanical-blue",
                "label": "Botanical folio / Gilded edge",
                "primaryAnchors": [
                  "#1D4D35"
                ],
                "secondaryAnchors": [
                  "#7BAA77"
                ],
                "accentAnchors": [
                  "#EB9257"
                ],
                "neutral": "#0C100E",
                "surfaces": {
                  "page": "#0C100E",
                  "section": "#131815",
                  "raised": "#1B221E",
                  "banner": "#131A16"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.18,
                "shadowChroma": 0.5
              }
            },
            {
              "family": "historical-manuscript",
              "request": "#4F46E5",
              "palette": {
                "id": "historical-manuscript-indigo",
                "label": "Manuscript and gold / Illuminated margin",
                "primaryAnchors": [
                  "#761B31"
                ],
                "secondaryAnchors": [
                  "#A56153"
                ],
                "accentAnchors": [
                  "#629A51"
                ],
                "neutral": "#100D0E",
                "surfaces": {
                  "page": "#100D0E",
                  "section": "#171316",
                  "raised": "#201B1D",
                  "banner": "#191316"
                },
                "lightness": [
                  0.99,
                  0.923333,
                  0.856667,
                  0.79,
                  0.723333,
                  0.656667,
                  0.59,
                  0.4725,
                  0.355,
                  0.2375,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.2,
                "shadowChroma": 0.5
              }
            },
            {
              "family": "historical-manuscript",
              "request": "#9333EA",
              "palette": {
                "id": "historical-manuscript-purple",
                "label": "Manuscript and gold / Vellum light",
                "primaryAnchors": [
                  "#7A122F"
                ],
                "secondaryAnchors": [
                  "#BD7161"
                ],
                "accentAnchors": [
                  "#72AB61"
                ],
                "neutral": "#100D0E",
                "surfaces": {
                  "page": "#100D0E",
                  "section": "#171316",
                  "raised": "#201B1D",
                  "banner": "#191316"
                },
                "lightness": [
                  0.99,
                  0.935833,
                  0.881667,
                  0.8275,
                  0.773333,
                  0.719167,
                  0.665,
                  0.52875,
                  0.3925,
                  0.25625,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.2,
                "shadowChroma": 0.5
              }
            },
            {
              "family": "historical-manuscript",
              "request": "#DB2777",
              "palette": {
                "id": "historical-manuscript-pink",
                "label": "Manuscript and gold / Gilded edge",
                "primaryAnchors": [
                  "#7E022D"
                ],
                "secondaryAnchors": [
                  "#D6816F"
                ],
                "accentAnchors": [
                  "#83BD72"
                ],
                "neutral": "#100D0E",
                "surfaces": {
                  "page": "#100D0E",
                  "section": "#171316",
                  "raised": "#201B1D",
                  "banner": "#191316"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.2,
                "shadowChroma": 0.5
              }
            }
          ]
        },
        "desert": {
          "schema": "kanbien.colour-policy/v4",
          "direction": "historical",
          "strategy": "nearby-hue",
          "defaultFamily": "historical-manuscript",
          "palettes": [
            {
              "id": "historical-manuscript",
              "label": "Manuscript and gold",
              "primaryAnchors": [
                "#7B2035"
              ],
              "secondaryAnchors": [
                "#8A493C"
              ],
              "accentAnchors": [
                "#426438"
              ],
              "neutral": "#F7F0E4",
              "surfaces": {
                "page": "#F7F0E4",
                "section": "#EDE0CB",
                "raised": "#FFFBF4",
                "banner": "#7B2035"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.15,
              "shadowChroma": 0.4
            },
            {
              "id": "historical-botanical",
              "label": "Botanical folio",
              "primaryAnchors": [
                "#315742"
              ],
              "secondaryAnchors": [
                "#456942"
              ],
              "accentAnchors": [
                "#A35B28"
              ],
              "neutral": "#F6EDDF",
              "surfaces": {
                "page": "#F6EDDF",
                "section": "#EFE2CF",
                "raised": "#FEF8EF",
                "banner": "#315742"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.15,
              "shadowChroma": 0.4
            },
            {
              "id": "historical-metal",
              "label": "Antique metal",
              "primaryAnchors": [
                "#956C23"
              ],
              "secondaryAnchors": [
                "#92603D"
              ],
              "accentAnchors": [
                "#514078"
              ],
              "neutral": "#F8F1E7",
              "surfaces": {
                "page": "#F8F1E7",
                "section": "#EDE1D0",
                "raised": "#FFFAF2",
                "banner": "#956C23"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.15,
              "shadowChroma": 0.4
            }
          ],
          "compositions": [
            {
              "family": "historical-manuscript",
              "request": "#DC2626",
              "palette": {
                "id": "historical-manuscript-red",
                "label": "Manuscript and gold / Archive ink",
                "primaryAnchors": [
                  "#611C2A"
                ],
                "secondaryAnchors": [
                  "#754338"
                ],
                "accentAnchors": [
                  "#427930"
                ],
                "neutral": "#F7F0E4",
                "surfaces": {
                  "page": "#F7F0E4",
                  "section": "#EDE0CB",
                  "raised": "#FFFBF4",
                  "banner": "#611C2A"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.12,
                "shadowChroma": 0.35
              }
            },
            {
              "family": "historical-manuscript",
              "request": "#EA580C",
              "palette": {
                "id": "historical-manuscript-orange",
                "label": "Manuscript and gold / Dried pigment",
                "primaryAnchors": [
                  "#7F2E3E"
                ],
                "secondaryAnchors": [
                  "#8D5245"
                ],
                "accentAnchors": [
                  "#528941"
                ],
                "neutral": "#F7F0E4",
                "surfaces": {
                  "page": "#F7F0E4",
                  "section": "#EDE0CB",
                  "raised": "#FFFBF4",
                  "banner": "#7F2E3E"
                },
                "lightness": [
                  0.99,
                  0.910833,
                  0.831667,
                  0.7525,
                  0.673333,
                  0.594167,
                  0.515,
                  0.41625,
                  0.3175,
                  0.21875,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.145,
                "shadowChroma": 0.4125
              }
            },
            {
              "family": "historical-metal",
              "request": "#D97706",
              "palette": {
                "id": "historical-metal-amber",
                "label": "Antique metal / Archive ink",
                "primaryAnchors": [
                  "#4C3200"
                ],
                "secondaryAnchors": [
                  "#6F482E"
                ],
                "accentAnchors": [
                  "#7058A5"
                ],
                "neutral": "#F8F1E7",
                "surfaces": {
                  "page": "#F8F1E7",
                  "section": "#EDE1D0",
                  "raised": "#FFFAF2",
                  "banner": "#4C3200"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.12,
                "shadowChroma": 0.35
              }
            },
            {
              "family": "historical-metal",
              "request": "#EAB308",
              "palette": {
                "id": "historical-metal-yellow",
                "label": "Antique metal / Gilded edge",
                "primaryAnchors": [
                  "#BE8B2F"
                ],
                "secondaryAnchors": [
                  "#CB8B5E"
                ],
                "accentAnchors": [
                  "#B29BEE"
                ],
                "neutral": "#F8F1E7",
                "surfaces": {
                  "page": "#F8F1E7",
                  "section": "#EDE1D0",
                  "raised": "#FFFAF2",
                  "banner": "#BE8B2F"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.22,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "historical-botanical",
              "request": "#65A30D",
              "palette": {
                "id": "historical-botanical-lime",
                "label": "Botanical folio / Archive ink",
                "primaryAnchors": [
                  "#223F2F"
                ],
                "secondaryAnchors": [
                  "#3D5C3A"
                ],
                "accentAnchors": [
                  "#9D5218"
                ],
                "neutral": "#F6EDDF",
                "surfaces": {
                  "page": "#F6EDDF",
                  "section": "#EFE2CF",
                  "raised": "#FEF8EF",
                  "banner": "#223F2F"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.12,
                "shadowChroma": 0.35
              }
            },
            {
              "family": "historical-botanical",
              "request": "#16A34A",
              "palette": {
                "id": "historical-botanical-green",
                "label": "Botanical folio / Dried pigment",
                "primaryAnchors": [
                  "#355643"
                ],
                "secondaryAnchors": [
                  "#4D6E4B"
                ],
                "accentAnchors": [
                  "#AF622C"
                ],
                "neutral": "#F6EDDF",
                "surfaces": {
                  "page": "#F6EDDF",
                  "section": "#EFE2CF",
                  "raised": "#FEF8EF",
                  "banner": "#355643"
                },
                "lightness": [
                  0.99,
                  0.910833,
                  0.831667,
                  0.7525,
                  0.673333,
                  0.594167,
                  0.515,
                  0.41625,
                  0.3175,
                  0.21875,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.145,
                "shadowChroma": 0.4125
              }
            },
            {
              "family": "historical-botanical",
              "request": "#0D9488",
              "palette": {
                "id": "historical-botanical-teal",
                "label": "Botanical folio / Illuminated margin",
                "primaryAnchors": [
                  "#486F59"
                ],
                "secondaryAnchors": [
                  "#5C8159"
                ],
                "accentAnchors": [
                  "#C1733E"
                ],
                "neutral": "#F6EDDF",
                "surfaces": {
                  "page": "#F6EDDF",
                  "section": "#EFE2CF",
                  "raised": "#FEF8EF",
                  "banner": "#486F59"
                },
                "lightness": [
                  0.99,
                  0.923333,
                  0.856667,
                  0.79,
                  0.723333,
                  0.656667,
                  0.59,
                  0.4725,
                  0.355,
                  0.2375,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.17,
                "shadowChroma": 0.475
              }
            },
            {
              "family": "historical-botanical",
              "request": "#0891B2",
              "palette": {
                "id": "historical-botanical-cyan",
                "label": "Botanical folio / Vellum light",
                "primaryAnchors": [
                  "#5C886F"
                ],
                "secondaryAnchors": [
                  "#6B9568"
                ],
                "accentAnchors": [
                  "#D4834C"
                ],
                "neutral": "#F6EDDF",
                "surfaces": {
                  "page": "#F6EDDF",
                  "section": "#EFE2CF",
                  "raised": "#FEF8EF",
                  "banner": "#5C886F"
                },
                "lightness": [
                  0.99,
                  0.935833,
                  0.881667,
                  0.8275,
                  0.773333,
                  0.719167,
                  0.665,
                  0.52875,
                  0.3925,
                  0.25625,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.195,
                "shadowChroma": 0.5375
              }
            },
            {
              "family": "historical-botanical",
              "request": "#2563EB",
              "palette": {
                "id": "historical-botanical-blue",
                "label": "Botanical folio / Gilded edge",
                "primaryAnchors": [
                  "#71A286"
                ],
                "secondaryAnchors": [
                  "#7BAA77"
                ],
                "accentAnchors": [
                  "#EB9257"
                ],
                "neutral": "#F6EDDF",
                "surfaces": {
                  "page": "#F6EDDF",
                  "section": "#EFE2CF",
                  "raised": "#FEF8EF",
                  "banner": "#71A286"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.22,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "historical-manuscript",
              "request": "#4F46E5",
              "palette": {
                "id": "historical-manuscript-indigo",
                "label": "Manuscript and gold / Illuminated margin",
                "primaryAnchors": [
                  "#9E4152"
                ],
                "secondaryAnchors": [
                  "#A56153"
                ],
                "accentAnchors": [
                  "#629A51"
                ],
                "neutral": "#F7F0E4",
                "surfaces": {
                  "page": "#F7F0E4",
                  "section": "#EDE0CB",
                  "raised": "#FFFBF4",
                  "banner": "#9E4152"
                },
                "lightness": [
                  0.99,
                  0.923333,
                  0.856667,
                  0.79,
                  0.723333,
                  0.656667,
                  0.59,
                  0.4725,
                  0.355,
                  0.2375,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.17,
                "shadowChroma": 0.475
              }
            },
            {
              "family": "historical-manuscript",
              "request": "#9333EA",
              "palette": {
                "id": "historical-manuscript-purple",
                "label": "Manuscript and gold / Vellum light",
                "primaryAnchors": [
                  "#BF5567"
                ],
                "secondaryAnchors": [
                  "#BD7161"
                ],
                "accentAnchors": [
                  "#72AB61"
                ],
                "neutral": "#F7F0E4",
                "surfaces": {
                  "page": "#F7F0E4",
                  "section": "#EDE0CB",
                  "raised": "#FFFBF4",
                  "banner": "#BF5567"
                },
                "lightness": [
                  0.99,
                  0.935833,
                  0.881667,
                  0.8275,
                  0.773333,
                  0.719167,
                  0.665,
                  0.52875,
                  0.3925,
                  0.25625,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.195,
                "shadowChroma": 0.5375
              }
            },
            {
              "family": "historical-manuscript",
              "request": "#DB2777",
              "palette": {
                "id": "historical-manuscript-pink",
                "label": "Manuscript and gold / Gilded edge",
                "primaryAnchors": [
                  "#E1697D"
                ],
                "secondaryAnchors": [
                  "#D6816F"
                ],
                "accentAnchors": [
                  "#83BD72"
                ],
                "neutral": "#F7F0E4",
                "surfaces": {
                  "page": "#F7F0E4",
                  "section": "#EDE0CB",
                  "raised": "#FFFBF4",
                  "banner": "#E1697D"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.22,
                "shadowChroma": 0.6
              }
            }
          ]
        }
      }
    }
  },
  {
    "schema": "kanbien.runtime-colour/v5",
    "productId": "kanbien-platform",
    "designId": "kanbien-futuristic",
    "recipe": "futuristic--high-contrast-accent",
    "recipeVersion": 4,
    "engineVersion": "oklch-srgb-v7",
    "selection": {
      "primary": "#0D9488",
      "secondary": null,
      "theme": "light"
    },
    "policy": {
      "schema": "kanbien.colour-policy/v6",
      "themes": {
        "light": {
          "schema": "kanbien.colour-policy/v4",
          "direction": "futuristic",
          "strategy": "high-contrast-accent",
          "defaultFamily": "futuristic-cyan",
          "palettes": [
            {
              "id": "futuristic-cyan",
              "label": "Cryogenic cyan",
              "primaryAnchors": [
                "#00B8D4"
              ],
              "secondaryAnchors": [
                "#2683E8"
              ],
              "accentAnchors": [
                "#F43F91"
              ],
              "neutral": "#061D25",
              "surfaces": {
                "page": "#061D25",
                "section": "#0B303E",
                "raised": "#134252",
                "banner": "#00B8D4"
              },
              "lightness": [
                0.985,
                0.95,
                0.89,
                0.81,
                0.73,
                0.64,
                0.55,
                0.45,
                0.34,
                0.23,
                0.12
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.3,
              "shadowChroma": 0.7
            },
            {
              "id": "futuristic-plasma",
              "label": "Plasma violet",
              "primaryAnchors": [
                "#7C3AED"
              ],
              "secondaryAnchors": [
                "#B52A94"
              ],
              "accentAnchors": [
                "#B9ED32"
              ],
              "neutral": "#100D20",
              "surfaces": {
                "page": "#100D20",
                "section": "#211635",
                "raised": "#312149",
                "banner": "#7C3AED"
              },
              "lightness": [
                0.985,
                0.95,
                0.89,
                0.81,
                0.73,
                0.64,
                0.55,
                0.45,
                0.34,
                0.23,
                0.12
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.3,
              "shadowChroma": 0.7
            },
            {
              "id": "futuristic-lime",
              "label": "Synthetic lime",
              "primaryAnchors": [
                "#C5EC00"
              ],
              "secondaryAnchors": [
                "#55C7A7"
              ],
              "accentAnchors": [
                "#AC36E5"
              ],
              "neutral": "#11140E",
              "surfaces": {
                "page": "#11140E",
                "section": "#202819",
                "raised": "#2C3524",
                "banner": "#C5EC00"
              },
              "lightness": [
                0.985,
                0.95,
                0.89,
                0.81,
                0.73,
                0.64,
                0.55,
                0.45,
                0.34,
                0.23,
                0.12
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.3,
              "shadowChroma": 0.7
            }
          ],
          "compositions": [
            {
              "family": "futuristic-lime",
              "request": "#DC2626",
              "palette": {
                "id": "futuristic-lime-red",
                "label": "Synthetic lime / Reactor core",
                "primaryAnchors": [
                  "#697F00"
                ],
                "secondaryAnchors": [
                  "#00614D"
                ],
                "accentAnchors": [
                  "#9032BF"
                ],
                "neutral": "#11140E",
                "surfaces": {
                  "page": "#11140E",
                  "section": "#202819",
                  "raised": "#2C3524",
                  "banner": "#697F00"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.12,
                "shadowChroma": 0.35
              }
            },
            {
              "family": "futuristic-lime",
              "request": "#EA580C",
              "palette": {
                "id": "futuristic-lime-orange",
                "label": "Synthetic lime / Ion chamber",
                "primaryAnchors": [
                  "#7B9500"
                ],
                "secondaryAnchors": [
                  "#00715A"
                ],
                "accentAnchors": [
                  "#A13AD4"
                ],
                "neutral": "#11140E",
                "surfaces": {
                  "page": "#11140E",
                  "section": "#202819",
                  "raised": "#2C3524",
                  "banner": "#7B9500"
                },
                "lightness": [
                  0.99,
                  0.908333,
                  0.826667,
                  0.745,
                  0.663333,
                  0.581667,
                  0.5,
                  0.405,
                  0.31,
                  0.215,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.14,
                "shadowChroma": 0.4
              }
            },
            {
              "family": "futuristic-lime",
              "request": "#D97706",
              "palette": {
                "id": "futuristic-lime-amber",
                "label": "Synthetic lime / Plasma field",
                "primaryAnchors": [
                  "#8DAA00"
                ],
                "secondaryAnchors": [
                  "#008267"
                ],
                "accentAnchors": [
                  "#B142E9"
                ],
                "neutral": "#11140E",
                "surfaces": {
                  "page": "#11140E",
                  "section": "#202819",
                  "raised": "#2C3524",
                  "banner": "#8DAA00"
                },
                "lightness": [
                  0.99,
                  0.918333,
                  0.846667,
                  0.775,
                  0.703333,
                  0.631667,
                  0.56,
                  0.45,
                  0.34,
                  0.23,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.16,
                "shadowChroma": 0.45
              }
            },
            {
              "family": "futuristic-lime",
              "request": "#EAB308",
              "palette": {
                "id": "futuristic-lime-yellow",
                "label": "Synthetic lime / Cryogenic shell",
                "primaryAnchors": [
                  "#A0C000"
                ],
                "secondaryAnchors": [
                  "#009375"
                ],
                "accentAnchors": [
                  "#C24BFF"
                ],
                "neutral": "#11140E",
                "surfaces": {
                  "page": "#11140E",
                  "section": "#202819",
                  "raised": "#2C3524",
                  "banner": "#A0C000"
                },
                "lightness": [
                  0.99,
                  0.928333,
                  0.866667,
                  0.805,
                  0.743333,
                  0.681667,
                  0.62,
                  0.495,
                  0.37,
                  0.245,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.18,
                "shadowChroma": 0.5
              }
            },
            {
              "family": "futuristic-lime",
              "request": "#65A30D",
              "palette": {
                "id": "futuristic-lime-lime",
                "label": "Synthetic lime / Hologram",
                "primaryAnchors": [
                  "#B3D700"
                ],
                "secondaryAnchors": [
                  "#00A483"
                ],
                "accentAnchors": [
                  "#CA6AFF"
                ],
                "neutral": "#11140E",
                "surfaces": {
                  "page": "#11140E",
                  "section": "#202819",
                  "raised": "#2C3524",
                  "banner": "#B3D700"
                },
                "lightness": [
                  0.99,
                  0.938333,
                  0.886667,
                  0.835,
                  0.783333,
                  0.731667,
                  0.68,
                  0.54,
                  0.4,
                  0.26,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.2,
                "shadowChroma": 0.55
              }
            },
            {
              "family": "futuristic-lime",
              "request": "#16A34A",
              "palette": {
                "id": "futuristic-lime-green",
                "label": "Synthetic lime / Photon bloom",
                "primaryAnchors": [
                  "#C7EE00"
                ],
                "secondaryAnchors": [
                  "#00B592"
                ],
                "accentAnchors": [
                  "#D183FF"
                ],
                "neutral": "#11140E",
                "surfaces": {
                  "page": "#11140E",
                  "section": "#202819",
                  "raised": "#2C3524",
                  "banner": "#C7EE00"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.22,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "futuristic-cyan",
              "request": "#0D9488",
              "palette": {
                "id": "futuristic-cyan-teal",
                "label": "Cryogenic cyan / Reactor core",
                "primaryAnchors": [
                  "#008397"
                ],
                "secondaryAnchors": [
                  "#03519D"
                ],
                "accentAnchors": [
                  "#B72168"
                ],
                "neutral": "#061D25",
                "surfaces": {
                  "page": "#061D25",
                  "section": "#0B303E",
                  "raised": "#134252",
                  "banner": "#008397"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.12,
                "shadowChroma": 0.35
              }
            },
            {
              "family": "futuristic-cyan",
              "request": "#0891B2",
              "palette": {
                "id": "futuristic-cyan-cyan",
                "label": "Cryogenic cyan / Photon bloom",
                "primaryAnchors": [
                  "#91EBFF"
                ],
                "secondaryAnchors": [
                  "#499DFF"
                ],
                "accentAnchors": [
                  "#FF75AA"
                ],
                "neutral": "#061D25",
                "surfaces": {
                  "page": "#061D25",
                  "section": "#0B303E",
                  "raised": "#134252",
                  "banner": "#91EBFF"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.22,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "futuristic-plasma",
              "request": "#2563EB",
              "palette": {
                "id": "futuristic-plasma-blue",
                "label": "Plasma violet / Reactor core",
                "primaryAnchors": [
                  "#7D53DB"
                ],
                "secondaryAnchors": [
                  "#881F6F"
                ],
                "accentAnchors": [
                  "#587500"
                ],
                "neutral": "#100D20",
                "surfaces": {
                  "page": "#100D20",
                  "section": "#211635",
                  "raised": "#312149",
                  "banner": "#7D53DB"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.12,
                "shadowChroma": 0.35
              }
            },
            {
              "family": "futuristic-plasma",
              "request": "#4F46E5",
              "palette": {
                "id": "futuristic-plasma-indigo",
                "label": "Plasma violet / Plasma field",
                "primaryAnchors": [
                  "#9D78FF"
                ],
                "secondaryAnchors": [
                  "#AB2C8C"
                ],
                "accentAnchors": [
                  "#6B8C00"
                ],
                "neutral": "#100D20",
                "surfaces": {
                  "page": "#100D20",
                  "section": "#211635",
                  "raised": "#312149",
                  "banner": "#9D78FF"
                },
                "lightness": [
                  0.99,
                  0.915,
                  0.84,
                  0.765,
                  0.69,
                  0.615,
                  0.54,
                  0.435,
                  0.33,
                  0.225,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.153333,
                "shadowChroma": 0.433333
              }
            },
            {
              "family": "futuristic-plasma",
              "request": "#9333EA",
              "palette": {
                "id": "futuristic-plasma-purple",
                "label": "Plasma violet / Cryogenic shell",
                "primaryAnchors": [
                  "#BAA8FF"
                ],
                "secondaryAnchors": [
                  "#D03AAB"
                ],
                "accentAnchors": [
                  "#7DA400"
                ],
                "neutral": "#100D20",
                "surfaces": {
                  "page": "#100D20",
                  "section": "#211635",
                  "raised": "#312149",
                  "banner": "#BAA8FF"
                },
                "lightness": [
                  0.99,
                  0.931667,
                  0.873333,
                  0.815,
                  0.756667,
                  0.698333,
                  0.64,
                  0.51,
                  0.38,
                  0.25,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.186667,
                "shadowChroma": 0.516667
              }
            },
            {
              "family": "futuristic-plasma",
              "request": "#DB2777",
              "palette": {
                "id": "futuristic-plasma-pink",
                "label": "Plasma violet / Photon bloom",
                "primaryAnchors": [
                  "#DCD4FF"
                ],
                "secondaryAnchors": [
                  "#F548CB"
                ],
                "accentAnchors": [
                  "#91BD00"
                ],
                "neutral": "#100D20",
                "surfaces": {
                  "page": "#100D20",
                  "section": "#211635",
                  "raised": "#312149",
                  "banner": "#DCD4FF"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.22,
                "shadowChroma": 0.6
              }
            }
          ]
        },
        "dark": {
          "schema": "kanbien.colour-policy/v4",
          "direction": "futuristic",
          "strategy": "high-contrast-accent",
          "defaultFamily": "futuristic-cyan",
          "palettes": [
            {
              "id": "futuristic-cyan",
              "label": "Cryogenic cyan",
              "primaryAnchors": [
                "#00515F"
              ],
              "secondaryAnchors": [
                "#2683E8"
              ],
              "accentAnchors": [
                "#F43F91"
              ],
              "neutral": "#080D0F",
              "surfaces": {
                "page": "#080D0F",
                "section": "#10181B",
                "raised": "#172024",
                "banner": "#101A1E"
              },
              "lightness": [
                0.985,
                0.95,
                0.89,
                0.81,
                0.73,
                0.64,
                0.55,
                0.45,
                0.34,
                0.23,
                0.12
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.4,
              "shadowChroma": 0.8
            },
            {
              "id": "futuristic-plasma",
              "label": "Plasma violet",
              "primaryAnchors": [
                "#5500B0"
              ],
              "secondaryAnchors": [
                "#B52A94"
              ],
              "accentAnchors": [
                "#B9ED32"
              ],
              "neutral": "#0D0B11",
              "surfaces": {
                "page": "#0D0B11",
                "section": "#151319",
                "raised": "#201C25",
                "banner": "#17141C"
              },
              "lightness": [
                0.985,
                0.95,
                0.89,
                0.81,
                0.73,
                0.64,
                0.55,
                0.45,
                0.34,
                0.23,
                0.12
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.4,
              "shadowChroma": 0.8
            },
            {
              "id": "futuristic-lime",
              "label": "Synthetic lime",
              "primaryAnchors": [
                "#3E4C00"
              ],
              "secondaryAnchors": [
                "#55C7A7"
              ],
              "accentAnchors": [
                "#AC36E5"
              ],
              "neutral": "#0D0F0C",
              "surfaces": {
                "page": "#0D0F0C",
                "section": "#151813",
                "raised": "#1E221B",
                "banner": "#151912"
              },
              "lightness": [
                0.985,
                0.95,
                0.89,
                0.81,
                0.73,
                0.64,
                0.55,
                0.45,
                0.34,
                0.23,
                0.12
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.4,
              "shadowChroma": 0.8
            }
          ],
          "compositions": [
            {
              "family": "futuristic-lime",
              "request": "#DC2626",
              "palette": {
                "id": "futuristic-lime-red",
                "label": "Synthetic lime / Reactor core",
                "primaryAnchors": [
                  "#3E4C00"
                ],
                "secondaryAnchors": [
                  "#00614D"
                ],
                "accentAnchors": [
                  "#9032BF"
                ],
                "neutral": "#0D0F0C",
                "surfaces": {
                  "page": "#0D0F0C",
                  "section": "#151813",
                  "raised": "#1E221B",
                  "banner": "#151912"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.4,
                "shadowChroma": 0.8
              }
            },
            {
              "family": "futuristic-lime",
              "request": "#EA580C",
              "palette": {
                "id": "futuristic-lime-orange",
                "label": "Synthetic lime / Ion chamber",
                "primaryAnchors": [
                  "#3E4C00"
                ],
                "secondaryAnchors": [
                  "#00715A"
                ],
                "accentAnchors": [
                  "#A13AD4"
                ],
                "neutral": "#0D0F0C",
                "surfaces": {
                  "page": "#0D0F0C",
                  "section": "#151813",
                  "raised": "#1E221B",
                  "banner": "#151912"
                },
                "lightness": [
                  0.99,
                  0.908333,
                  0.826667,
                  0.745,
                  0.663333,
                  0.581667,
                  0.5,
                  0.405,
                  0.31,
                  0.215,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.4,
                "shadowChroma": 0.8
              }
            },
            {
              "family": "futuristic-lime",
              "request": "#D97706",
              "palette": {
                "id": "futuristic-lime-amber",
                "label": "Synthetic lime / Plasma field",
                "primaryAnchors": [
                  "#3E4C00"
                ],
                "secondaryAnchors": [
                  "#008267"
                ],
                "accentAnchors": [
                  "#B142E9"
                ],
                "neutral": "#0D0F0C",
                "surfaces": {
                  "page": "#0D0F0C",
                  "section": "#151813",
                  "raised": "#1E221B",
                  "banner": "#151912"
                },
                "lightness": [
                  0.99,
                  0.918333,
                  0.846667,
                  0.775,
                  0.703333,
                  0.631667,
                  0.56,
                  0.45,
                  0.34,
                  0.23,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.4,
                "shadowChroma": 0.8
              }
            },
            {
              "family": "futuristic-lime",
              "request": "#EAB308",
              "palette": {
                "id": "futuristic-lime-yellow",
                "label": "Synthetic lime / Cryogenic shell",
                "primaryAnchors": [
                  "#3E4C00"
                ],
                "secondaryAnchors": [
                  "#009375"
                ],
                "accentAnchors": [
                  "#C24BFF"
                ],
                "neutral": "#0D0F0C",
                "surfaces": {
                  "page": "#0D0F0C",
                  "section": "#151813",
                  "raised": "#1E221B",
                  "banner": "#151912"
                },
                "lightness": [
                  0.99,
                  0.928333,
                  0.866667,
                  0.805,
                  0.743333,
                  0.681667,
                  0.62,
                  0.495,
                  0.37,
                  0.245,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.4,
                "shadowChroma": 0.8
              }
            },
            {
              "family": "futuristic-lime",
              "request": "#65A30D",
              "palette": {
                "id": "futuristic-lime-lime",
                "label": "Synthetic lime / Hologram",
                "primaryAnchors": [
                  "#3E4C00"
                ],
                "secondaryAnchors": [
                  "#00A483"
                ],
                "accentAnchors": [
                  "#CA6AFF"
                ],
                "neutral": "#0D0F0C",
                "surfaces": {
                  "page": "#0D0F0C",
                  "section": "#151813",
                  "raised": "#1E221B",
                  "banner": "#151912"
                },
                "lightness": [
                  0.99,
                  0.938333,
                  0.886667,
                  0.835,
                  0.783333,
                  0.731667,
                  0.68,
                  0.54,
                  0.4,
                  0.26,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.4,
                "shadowChroma": 0.8
              }
            },
            {
              "family": "futuristic-lime",
              "request": "#16A34A",
              "palette": {
                "id": "futuristic-lime-green",
                "label": "Synthetic lime / Photon bloom",
                "primaryAnchors": [
                  "#3E4C00"
                ],
                "secondaryAnchors": [
                  "#00B592"
                ],
                "accentAnchors": [
                  "#D183FF"
                ],
                "neutral": "#0D0F0C",
                "surfaces": {
                  "page": "#0D0F0C",
                  "section": "#151813",
                  "raised": "#1E221B",
                  "banner": "#151912"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.4,
                "shadowChroma": 0.8
              }
            },
            {
              "family": "futuristic-cyan",
              "request": "#0D9488",
              "palette": {
                "id": "futuristic-cyan-teal",
                "label": "Cryogenic cyan / Reactor core",
                "primaryAnchors": [
                  "#00515E"
                ],
                "secondaryAnchors": [
                  "#03519D"
                ],
                "accentAnchors": [
                  "#B72168"
                ],
                "neutral": "#080D0F",
                "surfaces": {
                  "page": "#080D0F",
                  "section": "#10181B",
                  "raised": "#172024",
                  "banner": "#101A1E"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.4,
                "shadowChroma": 0.8
              }
            },
            {
              "family": "futuristic-cyan",
              "request": "#0891B2",
              "palette": {
                "id": "futuristic-cyan-cyan",
                "label": "Cryogenic cyan / Photon bloom",
                "primaryAnchors": [
                  "#00515E"
                ],
                "secondaryAnchors": [
                  "#499DFF"
                ],
                "accentAnchors": [
                  "#FF75AA"
                ],
                "neutral": "#080D0F",
                "surfaces": {
                  "page": "#080D0F",
                  "section": "#10181B",
                  "raised": "#172024",
                  "banner": "#101A1E"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.4,
                "shadowChroma": 0.8
              }
            },
            {
              "family": "futuristic-plasma",
              "request": "#2563EB",
              "palette": {
                "id": "futuristic-plasma-blue",
                "label": "Plasma violet / Reactor core",
                "primaryAnchors": [
                  "#521AA5"
                ],
                "secondaryAnchors": [
                  "#881F6F"
                ],
                "accentAnchors": [
                  "#587500"
                ],
                "neutral": "#0D0B11",
                "surfaces": {
                  "page": "#0D0B11",
                  "section": "#151319",
                  "raised": "#201C25",
                  "banner": "#17141C"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.4,
                "shadowChroma": 0.8
              }
            },
            {
              "family": "futuristic-plasma",
              "request": "#4F46E5",
              "palette": {
                "id": "futuristic-plasma-indigo",
                "label": "Plasma violet / Plasma field",
                "primaryAnchors": [
                  "#521EA3"
                ],
                "secondaryAnchors": [
                  "#AB2C8C"
                ],
                "accentAnchors": [
                  "#6B8C00"
                ],
                "neutral": "#0D0B11",
                "surfaces": {
                  "page": "#0D0B11",
                  "section": "#151319",
                  "raised": "#201C25",
                  "banner": "#17141C"
                },
                "lightness": [
                  0.99,
                  0.915,
                  0.84,
                  0.765,
                  0.69,
                  0.615,
                  0.54,
                  0.435,
                  0.33,
                  0.225,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.4,
                "shadowChroma": 0.8
              }
            },
            {
              "family": "futuristic-plasma",
              "request": "#9333EA",
              "palette": {
                "id": "futuristic-plasma-purple",
                "label": "Plasma violet / Cryogenic shell",
                "primaryAnchors": [
                  "#4C3683"
                ],
                "secondaryAnchors": [
                  "#D03AAB"
                ],
                "accentAnchors": [
                  "#7DA400"
                ],
                "neutral": "#0D0B11",
                "surfaces": {
                  "page": "#0D0B11",
                  "section": "#151319",
                  "raised": "#201C25",
                  "banner": "#17141C"
                },
                "lightness": [
                  0.99,
                  0.931667,
                  0.873333,
                  0.815,
                  0.756667,
                  0.698333,
                  0.64,
                  0.51,
                  0.38,
                  0.25,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.4,
                "shadowChroma": 0.8
              }
            },
            {
              "family": "futuristic-plasma",
              "request": "#DB2777",
              "palette": {
                "id": "futuristic-plasma-pink",
                "label": "Plasma violet / Photon bloom",
                "primaryAnchors": [
                  "#494165"
                ],
                "secondaryAnchors": [
                  "#F548CB"
                ],
                "accentAnchors": [
                  "#91BD00"
                ],
                "neutral": "#0D0B11",
                "surfaces": {
                  "page": "#0D0B11",
                  "section": "#151319",
                  "raised": "#201C25",
                  "banner": "#17141C"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.4,
                "shadowChroma": 0.8
              }
            }
          ]
        },
        "desert": {
          "schema": "kanbien.colour-policy/v4",
          "direction": "futuristic",
          "strategy": "high-contrast-accent",
          "defaultFamily": "futuristic-cyan",
          "palettes": [
            {
              "id": "futuristic-cyan",
              "label": "Cryogenic cyan",
              "primaryAnchors": [
                "#00B8D4"
              ],
              "secondaryAnchors": [
                "#2683E8"
              ],
              "accentAnchors": [
                "#F43F91"
              ],
              "neutral": "#F7F0E4",
              "surfaces": {
                "page": "#F7F0E4",
                "section": "#EDE0CB",
                "raised": "#FFFBF4",
                "banner": "#00B8D4"
              },
              "lightness": [
                0.985,
                0.95,
                0.89,
                0.81,
                0.73,
                0.64,
                0.55,
                0.45,
                0.34,
                0.23,
                0.12
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.3,
              "shadowChroma": 0.7
            },
            {
              "id": "futuristic-plasma",
              "label": "Plasma violet",
              "primaryAnchors": [
                "#7C3AED"
              ],
              "secondaryAnchors": [
                "#B52A94"
              ],
              "accentAnchors": [
                "#B9ED32"
              ],
              "neutral": "#F6EDDF",
              "surfaces": {
                "page": "#F6EDDF",
                "section": "#EFE2CF",
                "raised": "#FEF8EF",
                "banner": "#7C3AED"
              },
              "lightness": [
                0.985,
                0.95,
                0.89,
                0.81,
                0.73,
                0.64,
                0.55,
                0.45,
                0.34,
                0.23,
                0.12
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.3,
              "shadowChroma": 0.7
            },
            {
              "id": "futuristic-lime",
              "label": "Synthetic lime",
              "primaryAnchors": [
                "#C5EC00"
              ],
              "secondaryAnchors": [
                "#55C7A7"
              ],
              "accentAnchors": [
                "#AC36E5"
              ],
              "neutral": "#F8F1E7",
              "surfaces": {
                "page": "#F8F1E7",
                "section": "#EDE1D0",
                "raised": "#FFFAF2",
                "banner": "#C5EC00"
              },
              "lightness": [
                0.985,
                0.95,
                0.89,
                0.81,
                0.73,
                0.64,
                0.55,
                0.45,
                0.34,
                0.23,
                0.12
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.3,
              "shadowChroma": 0.7
            }
          ],
          "compositions": [
            {
              "family": "futuristic-lime",
              "request": "#DC2626",
              "palette": {
                "id": "futuristic-lime-red",
                "label": "Synthetic lime / Reactor core",
                "primaryAnchors": [
                  "#697F00"
                ],
                "secondaryAnchors": [
                  "#00614D"
                ],
                "accentAnchors": [
                  "#9032BF"
                ],
                "neutral": "#F8F1E7",
                "surfaces": {
                  "page": "#F8F1E7",
                  "section": "#EDE1D0",
                  "raised": "#FFFAF2",
                  "banner": "#697F00"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.12,
                "shadowChroma": 0.35
              }
            },
            {
              "family": "futuristic-lime",
              "request": "#EA580C",
              "palette": {
                "id": "futuristic-lime-orange",
                "label": "Synthetic lime / Ion chamber",
                "primaryAnchors": [
                  "#7B9500"
                ],
                "secondaryAnchors": [
                  "#00715A"
                ],
                "accentAnchors": [
                  "#A13AD4"
                ],
                "neutral": "#F8F1E7",
                "surfaces": {
                  "page": "#F8F1E7",
                  "section": "#EDE1D0",
                  "raised": "#FFFAF2",
                  "banner": "#7B9500"
                },
                "lightness": [
                  0.99,
                  0.908333,
                  0.826667,
                  0.745,
                  0.663333,
                  0.581667,
                  0.5,
                  0.405,
                  0.31,
                  0.215,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.14,
                "shadowChroma": 0.4
              }
            },
            {
              "family": "futuristic-lime",
              "request": "#D97706",
              "palette": {
                "id": "futuristic-lime-amber",
                "label": "Synthetic lime / Plasma field",
                "primaryAnchors": [
                  "#8DAA00"
                ],
                "secondaryAnchors": [
                  "#008267"
                ],
                "accentAnchors": [
                  "#B142E9"
                ],
                "neutral": "#F8F1E7",
                "surfaces": {
                  "page": "#F8F1E7",
                  "section": "#EDE1D0",
                  "raised": "#FFFAF2",
                  "banner": "#8DAA00"
                },
                "lightness": [
                  0.99,
                  0.918333,
                  0.846667,
                  0.775,
                  0.703333,
                  0.631667,
                  0.56,
                  0.45,
                  0.34,
                  0.23,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.16,
                "shadowChroma": 0.45
              }
            },
            {
              "family": "futuristic-lime",
              "request": "#EAB308",
              "palette": {
                "id": "futuristic-lime-yellow",
                "label": "Synthetic lime / Cryogenic shell",
                "primaryAnchors": [
                  "#A0C000"
                ],
                "secondaryAnchors": [
                  "#009375"
                ],
                "accentAnchors": [
                  "#C24BFF"
                ],
                "neutral": "#F8F1E7",
                "surfaces": {
                  "page": "#F8F1E7",
                  "section": "#EDE1D0",
                  "raised": "#FFFAF2",
                  "banner": "#A0C000"
                },
                "lightness": [
                  0.99,
                  0.928333,
                  0.866667,
                  0.805,
                  0.743333,
                  0.681667,
                  0.62,
                  0.495,
                  0.37,
                  0.245,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.18,
                "shadowChroma": 0.5
              }
            },
            {
              "family": "futuristic-lime",
              "request": "#65A30D",
              "palette": {
                "id": "futuristic-lime-lime",
                "label": "Synthetic lime / Hologram",
                "primaryAnchors": [
                  "#B3D700"
                ],
                "secondaryAnchors": [
                  "#00A483"
                ],
                "accentAnchors": [
                  "#CA6AFF"
                ],
                "neutral": "#F8F1E7",
                "surfaces": {
                  "page": "#F8F1E7",
                  "section": "#EDE1D0",
                  "raised": "#FFFAF2",
                  "banner": "#B3D700"
                },
                "lightness": [
                  0.99,
                  0.938333,
                  0.886667,
                  0.835,
                  0.783333,
                  0.731667,
                  0.68,
                  0.54,
                  0.4,
                  0.26,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.2,
                "shadowChroma": 0.55
              }
            },
            {
              "family": "futuristic-lime",
              "request": "#16A34A",
              "palette": {
                "id": "futuristic-lime-green",
                "label": "Synthetic lime / Photon bloom",
                "primaryAnchors": [
                  "#C7EE00"
                ],
                "secondaryAnchors": [
                  "#00B592"
                ],
                "accentAnchors": [
                  "#D183FF"
                ],
                "neutral": "#F8F1E7",
                "surfaces": {
                  "page": "#F8F1E7",
                  "section": "#EDE1D0",
                  "raised": "#FFFAF2",
                  "banner": "#C7EE00"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.22,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "futuristic-cyan",
              "request": "#0D9488",
              "palette": {
                "id": "futuristic-cyan-teal",
                "label": "Cryogenic cyan / Reactor core",
                "primaryAnchors": [
                  "#008397"
                ],
                "secondaryAnchors": [
                  "#03519D"
                ],
                "accentAnchors": [
                  "#B72168"
                ],
                "neutral": "#F7F0E4",
                "surfaces": {
                  "page": "#F7F0E4",
                  "section": "#EDE0CB",
                  "raised": "#FFFBF4",
                  "banner": "#008397"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.12,
                "shadowChroma": 0.35
              }
            },
            {
              "family": "futuristic-cyan",
              "request": "#0891B2",
              "palette": {
                "id": "futuristic-cyan-cyan",
                "label": "Cryogenic cyan / Photon bloom",
                "primaryAnchors": [
                  "#91EBFF"
                ],
                "secondaryAnchors": [
                  "#499DFF"
                ],
                "accentAnchors": [
                  "#FF75AA"
                ],
                "neutral": "#F7F0E4",
                "surfaces": {
                  "page": "#F7F0E4",
                  "section": "#EDE0CB",
                  "raised": "#FFFBF4",
                  "banner": "#91EBFF"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.22,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "futuristic-plasma",
              "request": "#2563EB",
              "palette": {
                "id": "futuristic-plasma-blue",
                "label": "Plasma violet / Reactor core",
                "primaryAnchors": [
                  "#7D53DB"
                ],
                "secondaryAnchors": [
                  "#881F6F"
                ],
                "accentAnchors": [
                  "#587500"
                ],
                "neutral": "#F6EDDF",
                "surfaces": {
                  "page": "#F6EDDF",
                  "section": "#EFE2CF",
                  "raised": "#FEF8EF",
                  "banner": "#7D53DB"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.12,
                "shadowChroma": 0.35
              }
            },
            {
              "family": "futuristic-plasma",
              "request": "#4F46E5",
              "palette": {
                "id": "futuristic-plasma-indigo",
                "label": "Plasma violet / Plasma field",
                "primaryAnchors": [
                  "#9D78FF"
                ],
                "secondaryAnchors": [
                  "#AB2C8C"
                ],
                "accentAnchors": [
                  "#6B8C00"
                ],
                "neutral": "#F6EDDF",
                "surfaces": {
                  "page": "#F6EDDF",
                  "section": "#EFE2CF",
                  "raised": "#FEF8EF",
                  "banner": "#9D78FF"
                },
                "lightness": [
                  0.99,
                  0.915,
                  0.84,
                  0.765,
                  0.69,
                  0.615,
                  0.54,
                  0.435,
                  0.33,
                  0.225,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.153333,
                "shadowChroma": 0.433333
              }
            },
            {
              "family": "futuristic-plasma",
              "request": "#9333EA",
              "palette": {
                "id": "futuristic-plasma-purple",
                "label": "Plasma violet / Cryogenic shell",
                "primaryAnchors": [
                  "#BAA8FF"
                ],
                "secondaryAnchors": [
                  "#D03AAB"
                ],
                "accentAnchors": [
                  "#7DA400"
                ],
                "neutral": "#F6EDDF",
                "surfaces": {
                  "page": "#F6EDDF",
                  "section": "#EFE2CF",
                  "raised": "#FEF8EF",
                  "banner": "#BAA8FF"
                },
                "lightness": [
                  0.99,
                  0.931667,
                  0.873333,
                  0.815,
                  0.756667,
                  0.698333,
                  0.64,
                  0.51,
                  0.38,
                  0.25,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.186667,
                "shadowChroma": 0.516667
              }
            },
            {
              "family": "futuristic-plasma",
              "request": "#DB2777",
              "palette": {
                "id": "futuristic-plasma-pink",
                "label": "Plasma violet / Photon bloom",
                "primaryAnchors": [
                  "#DCD4FF"
                ],
                "secondaryAnchors": [
                  "#F548CB"
                ],
                "accentAnchors": [
                  "#91BD00"
                ],
                "neutral": "#F6EDDF",
                "surfaces": {
                  "page": "#F6EDDF",
                  "section": "#EFE2CF",
                  "raised": "#FEF8EF",
                  "banner": "#DCD4FF"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.22,
                "shadowChroma": 0.6
              }
            }
          ]
        }
      }
    }
  },
  {
    "schema": "kanbien.runtime-colour/v5",
    "productId": "kanbien-platform",
    "designId": "kanbien-playful",
    "recipe": "playful--contrasting-accent",
    "recipeVersion": 4,
    "engineVersion": "oklch-srgb-v7",
    "selection": {
      "primary": "#65A30D",
      "secondary": null,
      "theme": "light"
    },
    "policy": {
      "schema": "kanbien.colour-policy/v6",
      "themes": {
        "light": {
          "schema": "kanbien.colour-policy/v4",
          "direction": "playful",
          "strategy": "contrasting-accent",
          "defaultFamily": "playful-lemon",
          "palettes": [
            {
              "id": "playful-lemon",
              "label": "Lemon and violet",
              "primaryAnchors": [
                "#F1C40F"
              ],
              "secondaryAnchors": [
                "#EF812D"
              ],
              "accentAnchors": [
                "#7D3CC8"
              ],
              "neutral": "#FFF1B8",
              "surfaces": {
                "page": "#FFF1B8",
                "section": "#FFDE7A",
                "raised": "#FFFBE8",
                "banner": "#F1C40F"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.15,
              "shadowChroma": 0.4
            },
            {
              "id": "playful-pink",
              "label": "Bubblegum and mint",
              "primaryAnchors": [
                "#F03491"
              ],
              "secondaryAnchors": [
                "#D738BD"
              ],
              "accentAnchors": [
                "#31B9AB"
              ],
              "neutral": "#FFD9EE",
              "surfaces": {
                "page": "#FFD9EE",
                "section": "#FFB9DA",
                "raised": "#FFF1F9",
                "banner": "#F03491"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.15,
              "shadowChroma": 0.4
            },
            {
              "id": "playful-turquoise",
              "label": "Turquoise playground",
              "primaryAnchors": [
                "#00B7C7"
              ],
              "secondaryAnchors": [
                "#2989E8"
              ],
              "accentAnchors": [
                "#FF8A33"
              ],
              "neutral": "#CFF8FC",
              "surfaces": {
                "page": "#CFF8FC",
                "section": "#AAEAF0",
                "raised": "#F0FFFF",
                "banner": "#00B7C7"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.15,
              "shadowChroma": 0.4
            }
          ],
          "compositions": [
            {
              "family": "playful-pink",
              "request": "#DC2626",
              "palette": {
                "id": "playful-pink-red",
                "label": "Bubblegum and mint / Toy ink",
                "primaryAnchors": [
                  "#C93C7D"
                ],
                "secondaryAnchors": [
                  "#8B0A79"
                ],
                "accentAnchors": [
                  "#007A70"
                ],
                "neutral": "#FFD9EE",
                "surfaces": {
                  "page": "#FFD9EE",
                  "section": "#FFB9DA",
                  "raised": "#FFF1F9",
                  "banner": "#C93C7D"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.12,
                "shadowChroma": 0.35
              }
            },
            {
              "family": "playful-pink",
              "request": "#EA580C",
              "palette": {
                "id": "playful-pink-orange",
                "label": "Bubblegum and mint / Candy shell",
                "primaryAnchors": [
                  "#FB519F"
                ],
                "secondaryAnchors": [
                  "#AF1699"
                ],
                "accentAnchors": [
                  "#009286"
                ],
                "neutral": "#FFD9EE",
                "surfaces": {
                  "page": "#FFD9EE",
                  "section": "#FFB9DA",
                  "raised": "#FFF1F9",
                  "banner": "#FB519F"
                },
                "lightness": [
                  0.99,
                  0.915,
                  0.84,
                  0.765,
                  0.69,
                  0.615,
                  0.54,
                  0.435,
                  0.33,
                  0.225,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.153333,
                "shadowChroma": 0.433333
              }
            },
            {
              "family": "playful-lemon",
              "request": "#D97706",
              "palette": {
                "id": "playful-lemon-amber",
                "label": "Lemon and violet / Toy ink",
                "primaryAnchors": [
                  "#947700"
                ],
                "secondaryAnchors": [
                  "#803D00"
                ],
                "accentAnchors": [
                  "#7B49BC"
                ],
                "neutral": "#FFF1B8",
                "surfaces": {
                  "page": "#FFF1B8",
                  "section": "#FFDE7A",
                  "raised": "#FFFBE8",
                  "banner": "#947700"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.12,
                "shadowChroma": 0.35
              }
            },
            {
              "family": "playful-lemon",
              "request": "#EAB308",
              "palette": {
                "id": "playful-lemon-yellow",
                "label": "Lemon and violet / Play block",
                "primaryAnchors": [
                  "#CFA800"
                ],
                "secondaryAnchors": [
                  "#B55900"
                ],
                "accentAnchors": [
                  "#9F62F0"
                ],
                "neutral": "#FFF1B8",
                "surfaces": {
                  "page": "#FFF1B8",
                  "section": "#FFDE7A",
                  "raised": "#FFFBE8",
                  "banner": "#CFA800"
                },
                "lightness": [
                  0.99,
                  0.923333,
                  0.856667,
                  0.79,
                  0.723333,
                  0.656667,
                  0.59,
                  0.4725,
                  0.355,
                  0.2375,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.17,
                "shadowChroma": 0.475
              }
            },
            {
              "family": "playful-lemon",
              "request": "#65A30D",
              "palette": {
                "id": "playful-lemon-lime",
                "label": "Lemon and violet / Confetti light",
                "primaryAnchors": [
                  "#FFDF7C"
                ],
                "secondaryAnchors": [
                  "#EC7600"
                ],
                "accentAnchors": [
                  "#BC91FF"
                ],
                "neutral": "#FFF1B8",
                "surfaces": {
                  "page": "#FFF1B8",
                  "section": "#FFDE7A",
                  "raised": "#FFFBE8",
                  "banner": "#FFDF7C"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.22,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "playful-turquoise",
              "request": "#16A34A",
              "palette": {
                "id": "playful-turquoise-green",
                "label": "Turquoise playground / Toy ink",
                "primaryAnchors": [
                  "#0B8A96"
                ],
                "secondaryAnchors": [
                  "#005399"
                ],
                "accentAnchors": [
                  "#A24E00"
                ],
                "neutral": "#CFF8FC",
                "surfaces": {
                  "page": "#CFF8FC",
                  "section": "#AAEAF0",
                  "raised": "#F0FFFF",
                  "banner": "#0B8A96"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.12,
                "shadowChroma": 0.35
              }
            },
            {
              "family": "playful-turquoise",
              "request": "#0D9488",
              "palette": {
                "id": "playful-turquoise-teal",
                "label": "Turquoise playground / Candy shell",
                "primaryAnchors": [
                  "#18A6B4"
                ],
                "secondaryAnchors": [
                  "#0364B6"
                ],
                "accentAnchors": [
                  "#BA5B00"
                ],
                "neutral": "#CFF8FC",
                "surfaces": {
                  "page": "#CFF8FC",
                  "section": "#AAEAF0",
                  "raised": "#F0FFFF",
                  "banner": "#18A6B4"
                },
                "lightness": [
                  0.99,
                  0.910833,
                  0.831667,
                  0.7525,
                  0.673333,
                  0.594167,
                  0.515,
                  0.41625,
                  0.3175,
                  0.21875,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.145,
                "shadowChroma": 0.4125
              }
            },
            {
              "family": "playful-turquoise",
              "request": "#0891B2",
              "palette": {
                "id": "playful-turquoise-cyan",
                "label": "Turquoise playground / Play block",
                "primaryAnchors": [
                  "#23C2D2"
                ],
                "secondaryAnchors": [
                  "#0A76D4"
                ],
                "accentAnchors": [
                  "#D26700"
                ],
                "neutral": "#CFF8FC",
                "surfaces": {
                  "page": "#CFF8FC",
                  "section": "#AAEAF0",
                  "raised": "#F0FFFF",
                  "banner": "#23C2D2"
                },
                "lightness": [
                  0.99,
                  0.923333,
                  0.856667,
                  0.79,
                  0.723333,
                  0.656667,
                  0.59,
                  0.4725,
                  0.355,
                  0.2375,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.17,
                "shadowChroma": 0.475
              }
            },
            {
              "family": "playful-turquoise",
              "request": "#2563EB",
              "palette": {
                "id": "playful-turquoise-blue",
                "label": "Turquoise playground / Soda fizz",
                "primaryAnchors": [
                  "#2FDFF1"
                ],
                "secondaryAnchors": [
                  "#1289F3"
                ],
                "accentAnchors": [
                  "#EA7400"
                ],
                "neutral": "#CFF8FC",
                "surfaces": {
                  "page": "#CFF8FC",
                  "section": "#AAEAF0",
                  "raised": "#F0FFFF",
                  "banner": "#2FDFF1"
                },
                "lightness": [
                  0.99,
                  0.935833,
                  0.881667,
                  0.8275,
                  0.773333,
                  0.719167,
                  0.665,
                  0.52875,
                  0.3925,
                  0.25625,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.195,
                "shadowChroma": 0.5375
              }
            },
            {
              "family": "playful-turquoise",
              "request": "#4F46E5",
              "palette": {
                "id": "playful-turquoise-indigo",
                "label": "Turquoise playground / Confetti light",
                "primaryAnchors": [
                  "#94F3FF"
                ],
                "secondaryAnchors": [
                  "#419EFF"
                ],
                "accentAnchors": [
                  "#FF8522"
                ],
                "neutral": "#CFF8FC",
                "surfaces": {
                  "page": "#CFF8FC",
                  "section": "#AAEAF0",
                  "raised": "#F0FFFF",
                  "banner": "#94F3FF"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.22,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "playful-pink",
              "request": "#9333EA",
              "palette": {
                "id": "playful-pink-purple",
                "label": "Bubblegum and mint / Comic panel",
                "primaryAnchors": [
                  "#FF9AC0"
                ],
                "secondaryAnchors": [
                  "#D522BA"
                ],
                "accentAnchors": [
                  "#00AB9D"
                ],
                "neutral": "#FFD9EE",
                "surfaces": {
                  "page": "#FFD9EE",
                  "section": "#FFB9DA",
                  "raised": "#FFF1F9",
                  "banner": "#FF9AC0"
                },
                "lightness": [
                  0.99,
                  0.931667,
                  0.873333,
                  0.815,
                  0.756667,
                  0.698333,
                  0.64,
                  0.51,
                  0.38,
                  0.25,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.186667,
                "shadowChroma": 0.516667
              }
            },
            {
              "family": "playful-pink",
              "request": "#DB2777",
              "palette": {
                "id": "playful-pink-pink",
                "label": "Bubblegum and mint / Confetti light",
                "primaryAnchors": [
                  "#FFD4E2"
                ],
                "secondaryAnchors": [
                  "#FC2EDD"
                ],
                "accentAnchors": [
                  "#00C5B5"
                ],
                "neutral": "#FFD9EE",
                "surfaces": {
                  "page": "#FFD9EE",
                  "section": "#FFB9DA",
                  "raised": "#FFF1F9",
                  "banner": "#FFD4E2"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.22,
                "shadowChroma": 0.6
              }
            }
          ]
        },
        "dark": {
          "schema": "kanbien.colour-policy/v4",
          "direction": "playful",
          "strategy": "contrasting-accent",
          "defaultFamily": "playful-lemon",
          "palettes": [
            {
              "id": "playful-lemon",
              "label": "Lemon and violet",
              "primaryAnchors": [
                "#584600"
              ],
              "secondaryAnchors": [
                "#EF812D"
              ],
              "accentAnchors": [
                "#7D3CC8"
              ],
              "neutral": "#0A0907",
              "surfaces": {
                "page": "#0A0907",
                "section": "#13120E",
                "raised": "#1C1B15",
                "banner": "#15140F"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.3,
              "shadowChroma": 0.6
            },
            {
              "id": "playful-pink",
              "label": "Bubblegum and mint",
              "primaryAnchors": [
                "#84004A"
              ],
              "secondaryAnchors": [
                "#D738BD"
              ],
              "accentAnchors": [
                "#31B9AB"
              ],
              "neutral": "#0B0809",
              "surfaces": {
                "page": "#0B0809",
                "section": "#151012",
                "raised": "#1F191B",
                "banner": "#171214"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.3,
              "shadowChroma": 0.6
            },
            {
              "id": "playful-turquoise",
              "label": "Turquoise playground",
              "primaryAnchors": [
                "#00525A"
              ],
              "secondaryAnchors": [
                "#2989E8"
              ],
              "accentAnchors": [
                "#FF8A33"
              ],
              "neutral": "#070A0A",
              "surfaces": {
                "page": "#070A0A",
                "section": "#0E1313",
                "raised": "#151C1D",
                "banner": "#0F1516"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.3,
              "shadowChroma": 0.6
            }
          ],
          "compositions": [
            {
              "family": "playful-pink",
              "request": "#DC2626",
              "palette": {
                "id": "playful-pink-red",
                "label": "Bubblegum and mint / Toy ink",
                "primaryAnchors": [
                  "#84004A"
                ],
                "secondaryAnchors": [
                  "#8B0A79"
                ],
                "accentAnchors": [
                  "#007A70"
                ],
                "neutral": "#0B0809",
                "surfaces": {
                  "page": "#0B0809",
                  "section": "#151012",
                  "raised": "#1F191B",
                  "banner": "#171214"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "playful-pink",
              "request": "#EA580C",
              "palette": {
                "id": "playful-pink-orange",
                "label": "Bubblegum and mint / Candy shell",
                "primaryAnchors": [
                  "#84004A"
                ],
                "secondaryAnchors": [
                  "#AF1699"
                ],
                "accentAnchors": [
                  "#009286"
                ],
                "neutral": "#0B0809",
                "surfaces": {
                  "page": "#0B0809",
                  "section": "#151012",
                  "raised": "#1F191B",
                  "banner": "#171214"
                },
                "lightness": [
                  0.99,
                  0.915,
                  0.84,
                  0.765,
                  0.69,
                  0.615,
                  0.54,
                  0.435,
                  0.33,
                  0.225,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "playful-lemon",
              "request": "#D97706",
              "palette": {
                "id": "playful-lemon-amber",
                "label": "Lemon and violet / Toy ink",
                "primaryAnchors": [
                  "#584600"
                ],
                "secondaryAnchors": [
                  "#803D00"
                ],
                "accentAnchors": [
                  "#7B49BC"
                ],
                "neutral": "#0A0907",
                "surfaces": {
                  "page": "#0A0907",
                  "section": "#13120E",
                  "raised": "#1C1B15",
                  "banner": "#15140F"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "playful-lemon",
              "request": "#EAB308",
              "palette": {
                "id": "playful-lemon-yellow",
                "label": "Lemon and violet / Play block",
                "primaryAnchors": [
                  "#584600"
                ],
                "secondaryAnchors": [
                  "#B55900"
                ],
                "accentAnchors": [
                  "#9F62F0"
                ],
                "neutral": "#0A0907",
                "surfaces": {
                  "page": "#0A0907",
                  "section": "#13120E",
                  "raised": "#1C1B15",
                  "banner": "#15140F"
                },
                "lightness": [
                  0.99,
                  0.923333,
                  0.856667,
                  0.79,
                  0.723333,
                  0.656667,
                  0.59,
                  0.4725,
                  0.355,
                  0.2375,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "playful-lemon",
              "request": "#65A30D",
              "palette": {
                "id": "playful-lemon-lime",
                "label": "Lemon and violet / Confetti light",
                "primaryAnchors": [
                  "#584600"
                ],
                "secondaryAnchors": [
                  "#EC7600"
                ],
                "accentAnchors": [
                  "#BC91FF"
                ],
                "neutral": "#0A0907",
                "surfaces": {
                  "page": "#0A0907",
                  "section": "#13120E",
                  "raised": "#1C1B15",
                  "banner": "#15140F"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "playful-turquoise",
              "request": "#16A34A",
              "palette": {
                "id": "playful-turquoise-green",
                "label": "Turquoise playground / Toy ink",
                "primaryAnchors": [
                  "#00525A"
                ],
                "secondaryAnchors": [
                  "#005399"
                ],
                "accentAnchors": [
                  "#A24E00"
                ],
                "neutral": "#070A0A",
                "surfaces": {
                  "page": "#070A0A",
                  "section": "#0E1313",
                  "raised": "#151C1D",
                  "banner": "#0F1516"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "playful-turquoise",
              "request": "#0D9488",
              "palette": {
                "id": "playful-turquoise-teal",
                "label": "Turquoise playground / Candy shell",
                "primaryAnchors": [
                  "#00525A"
                ],
                "secondaryAnchors": [
                  "#0364B6"
                ],
                "accentAnchors": [
                  "#BA5B00"
                ],
                "neutral": "#070A0A",
                "surfaces": {
                  "page": "#070A0A",
                  "section": "#0E1313",
                  "raised": "#151C1D",
                  "banner": "#0F1516"
                },
                "lightness": [
                  0.99,
                  0.910833,
                  0.831667,
                  0.7525,
                  0.673333,
                  0.594167,
                  0.515,
                  0.41625,
                  0.3175,
                  0.21875,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "playful-turquoise",
              "request": "#0891B2",
              "palette": {
                "id": "playful-turquoise-cyan",
                "label": "Turquoise playground / Play block",
                "primaryAnchors": [
                  "#00525A"
                ],
                "secondaryAnchors": [
                  "#0A76D4"
                ],
                "accentAnchors": [
                  "#D26700"
                ],
                "neutral": "#070A0A",
                "surfaces": {
                  "page": "#070A0A",
                  "section": "#0E1313",
                  "raised": "#151C1D",
                  "banner": "#0F1516"
                },
                "lightness": [
                  0.99,
                  0.923333,
                  0.856667,
                  0.79,
                  0.723333,
                  0.656667,
                  0.59,
                  0.4725,
                  0.355,
                  0.2375,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "playful-turquoise",
              "request": "#2563EB",
              "palette": {
                "id": "playful-turquoise-blue",
                "label": "Turquoise playground / Soda fizz",
                "primaryAnchors": [
                  "#00525A"
                ],
                "secondaryAnchors": [
                  "#1289F3"
                ],
                "accentAnchors": [
                  "#EA7400"
                ],
                "neutral": "#070A0A",
                "surfaces": {
                  "page": "#070A0A",
                  "section": "#0E1313",
                  "raised": "#151C1D",
                  "banner": "#0F1516"
                },
                "lightness": [
                  0.99,
                  0.935833,
                  0.881667,
                  0.8275,
                  0.773333,
                  0.719167,
                  0.665,
                  0.52875,
                  0.3925,
                  0.25625,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "playful-turquoise",
              "request": "#4F46E5",
              "palette": {
                "id": "playful-turquoise-indigo",
                "label": "Turquoise playground / Confetti light",
                "primaryAnchors": [
                  "#00525A"
                ],
                "secondaryAnchors": [
                  "#419EFF"
                ],
                "accentAnchors": [
                  "#FF8522"
                ],
                "neutral": "#070A0A",
                "surfaces": {
                  "page": "#070A0A",
                  "section": "#0E1313",
                  "raised": "#151C1D",
                  "banner": "#0F1516"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "playful-pink",
              "request": "#9333EA",
              "palette": {
                "id": "playful-pink-purple",
                "label": "Bubblegum and mint / Comic panel",
                "primaryAnchors": [
                  "#792149"
                ],
                "secondaryAnchors": [
                  "#D522BA"
                ],
                "accentAnchors": [
                  "#00AB9D"
                ],
                "neutral": "#0B0809",
                "surfaces": {
                  "page": "#0B0809",
                  "section": "#151012",
                  "raised": "#1F191B",
                  "banner": "#171214"
                },
                "lightness": [
                  0.99,
                  0.931667,
                  0.873333,
                  0.815,
                  0.756667,
                  0.698333,
                  0.64,
                  0.51,
                  0.38,
                  0.25,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "playful-pink",
              "request": "#DB2777",
              "palette": {
                "id": "playful-pink-pink",
                "label": "Bubblegum and mint / Confetti light",
                "primaryAnchors": [
                  "#5E3C48"
                ],
                "secondaryAnchors": [
                  "#FC2EDD"
                ],
                "accentAnchors": [
                  "#00C5B5"
                ],
                "neutral": "#0B0809",
                "surfaces": {
                  "page": "#0B0809",
                  "section": "#151012",
                  "raised": "#1F191B",
                  "banner": "#171214"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            }
          ]
        },
        "desert": {
          "schema": "kanbien.colour-policy/v4",
          "direction": "playful",
          "strategy": "contrasting-accent",
          "defaultFamily": "playful-lemon",
          "palettes": [
            {
              "id": "playful-lemon",
              "label": "Lemon and violet",
              "primaryAnchors": [
                "#F1C40F"
              ],
              "secondaryAnchors": [
                "#EF812D"
              ],
              "accentAnchors": [
                "#7D3CC8"
              ],
              "neutral": "#F7F0E4",
              "surfaces": {
                "page": "#F7F0E4",
                "section": "#EDE0CB",
                "raised": "#FFFBF4",
                "banner": "#F1C40F"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.15,
              "shadowChroma": 0.4
            },
            {
              "id": "playful-pink",
              "label": "Bubblegum and mint",
              "primaryAnchors": [
                "#F03491"
              ],
              "secondaryAnchors": [
                "#D738BD"
              ],
              "accentAnchors": [
                "#31B9AB"
              ],
              "neutral": "#F6EDDF",
              "surfaces": {
                "page": "#F6EDDF",
                "section": "#EFE2CF",
                "raised": "#FEF8EF",
                "banner": "#F03491"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.15,
              "shadowChroma": 0.4
            },
            {
              "id": "playful-turquoise",
              "label": "Turquoise playground",
              "primaryAnchors": [
                "#00B7C7"
              ],
              "secondaryAnchors": [
                "#2989E8"
              ],
              "accentAnchors": [
                "#FF8A33"
              ],
              "neutral": "#F8F1E7",
              "surfaces": {
                "page": "#F8F1E7",
                "section": "#EDE1D0",
                "raised": "#FFFAF2",
                "banner": "#00B7C7"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.15,
              "shadowChroma": 0.4
            }
          ],
          "compositions": [
            {
              "family": "playful-pink",
              "request": "#DC2626",
              "palette": {
                "id": "playful-pink-red",
                "label": "Bubblegum and mint / Toy ink",
                "primaryAnchors": [
                  "#C93C7D"
                ],
                "secondaryAnchors": [
                  "#8B0A79"
                ],
                "accentAnchors": [
                  "#007A70"
                ],
                "neutral": "#F6EDDF",
                "surfaces": {
                  "page": "#F6EDDF",
                  "section": "#EFE2CF",
                  "raised": "#FEF8EF",
                  "banner": "#C93C7D"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.12,
                "shadowChroma": 0.35
              }
            },
            {
              "family": "playful-pink",
              "request": "#EA580C",
              "palette": {
                "id": "playful-pink-orange",
                "label": "Bubblegum and mint / Candy shell",
                "primaryAnchors": [
                  "#FB519F"
                ],
                "secondaryAnchors": [
                  "#AF1699"
                ],
                "accentAnchors": [
                  "#009286"
                ],
                "neutral": "#F6EDDF",
                "surfaces": {
                  "page": "#F6EDDF",
                  "section": "#EFE2CF",
                  "raised": "#FEF8EF",
                  "banner": "#FB519F"
                },
                "lightness": [
                  0.99,
                  0.915,
                  0.84,
                  0.765,
                  0.69,
                  0.615,
                  0.54,
                  0.435,
                  0.33,
                  0.225,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.153333,
                "shadowChroma": 0.433333
              }
            },
            {
              "family": "playful-lemon",
              "request": "#D97706",
              "palette": {
                "id": "playful-lemon-amber",
                "label": "Lemon and violet / Toy ink",
                "primaryAnchors": [
                  "#947700"
                ],
                "secondaryAnchors": [
                  "#803D00"
                ],
                "accentAnchors": [
                  "#7B49BC"
                ],
                "neutral": "#F7F0E4",
                "surfaces": {
                  "page": "#F7F0E4",
                  "section": "#EDE0CB",
                  "raised": "#FFFBF4",
                  "banner": "#947700"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.12,
                "shadowChroma": 0.35
              }
            },
            {
              "family": "playful-lemon",
              "request": "#EAB308",
              "palette": {
                "id": "playful-lemon-yellow",
                "label": "Lemon and violet / Play block",
                "primaryAnchors": [
                  "#CFA800"
                ],
                "secondaryAnchors": [
                  "#B55900"
                ],
                "accentAnchors": [
                  "#9F62F0"
                ],
                "neutral": "#F7F0E4",
                "surfaces": {
                  "page": "#F7F0E4",
                  "section": "#EDE0CB",
                  "raised": "#FFFBF4",
                  "banner": "#CFA800"
                },
                "lightness": [
                  0.99,
                  0.923333,
                  0.856667,
                  0.79,
                  0.723333,
                  0.656667,
                  0.59,
                  0.4725,
                  0.355,
                  0.2375,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.17,
                "shadowChroma": 0.475
              }
            },
            {
              "family": "playful-lemon",
              "request": "#65A30D",
              "palette": {
                "id": "playful-lemon-lime",
                "label": "Lemon and violet / Confetti light",
                "primaryAnchors": [
                  "#FFDF7C"
                ],
                "secondaryAnchors": [
                  "#EC7600"
                ],
                "accentAnchors": [
                  "#BC91FF"
                ],
                "neutral": "#F7F0E4",
                "surfaces": {
                  "page": "#F7F0E4",
                  "section": "#EDE0CB",
                  "raised": "#FFFBF4",
                  "banner": "#FFDF7C"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.22,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "playful-turquoise",
              "request": "#16A34A",
              "palette": {
                "id": "playful-turquoise-green",
                "label": "Turquoise playground / Toy ink",
                "primaryAnchors": [
                  "#0B8A96"
                ],
                "secondaryAnchors": [
                  "#005399"
                ],
                "accentAnchors": [
                  "#A24E00"
                ],
                "neutral": "#F8F1E7",
                "surfaces": {
                  "page": "#F8F1E7",
                  "section": "#EDE1D0",
                  "raised": "#FFFAF2",
                  "banner": "#0B8A96"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.12,
                "shadowChroma": 0.35
              }
            },
            {
              "family": "playful-turquoise",
              "request": "#0D9488",
              "palette": {
                "id": "playful-turquoise-teal",
                "label": "Turquoise playground / Candy shell",
                "primaryAnchors": [
                  "#18A6B4"
                ],
                "secondaryAnchors": [
                  "#0364B6"
                ],
                "accentAnchors": [
                  "#BA5B00"
                ],
                "neutral": "#F8F1E7",
                "surfaces": {
                  "page": "#F8F1E7",
                  "section": "#EDE1D0",
                  "raised": "#FFFAF2",
                  "banner": "#18A6B4"
                },
                "lightness": [
                  0.99,
                  0.910833,
                  0.831667,
                  0.7525,
                  0.673333,
                  0.594167,
                  0.515,
                  0.41625,
                  0.3175,
                  0.21875,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.145,
                "shadowChroma": 0.4125
              }
            },
            {
              "family": "playful-turquoise",
              "request": "#0891B2",
              "palette": {
                "id": "playful-turquoise-cyan",
                "label": "Turquoise playground / Play block",
                "primaryAnchors": [
                  "#23C2D2"
                ],
                "secondaryAnchors": [
                  "#0A76D4"
                ],
                "accentAnchors": [
                  "#D26700"
                ],
                "neutral": "#F8F1E7",
                "surfaces": {
                  "page": "#F8F1E7",
                  "section": "#EDE1D0",
                  "raised": "#FFFAF2",
                  "banner": "#23C2D2"
                },
                "lightness": [
                  0.99,
                  0.923333,
                  0.856667,
                  0.79,
                  0.723333,
                  0.656667,
                  0.59,
                  0.4725,
                  0.355,
                  0.2375,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.17,
                "shadowChroma": 0.475
              }
            },
            {
              "family": "playful-turquoise",
              "request": "#2563EB",
              "palette": {
                "id": "playful-turquoise-blue",
                "label": "Turquoise playground / Soda fizz",
                "primaryAnchors": [
                  "#2FDFF1"
                ],
                "secondaryAnchors": [
                  "#1289F3"
                ],
                "accentAnchors": [
                  "#EA7400"
                ],
                "neutral": "#F8F1E7",
                "surfaces": {
                  "page": "#F8F1E7",
                  "section": "#EDE1D0",
                  "raised": "#FFFAF2",
                  "banner": "#2FDFF1"
                },
                "lightness": [
                  0.99,
                  0.935833,
                  0.881667,
                  0.8275,
                  0.773333,
                  0.719167,
                  0.665,
                  0.52875,
                  0.3925,
                  0.25625,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.195,
                "shadowChroma": 0.5375
              }
            },
            {
              "family": "playful-turquoise",
              "request": "#4F46E5",
              "palette": {
                "id": "playful-turquoise-indigo",
                "label": "Turquoise playground / Confetti light",
                "primaryAnchors": [
                  "#94F3FF"
                ],
                "secondaryAnchors": [
                  "#419EFF"
                ],
                "accentAnchors": [
                  "#FF8522"
                ],
                "neutral": "#F8F1E7",
                "surfaces": {
                  "page": "#F8F1E7",
                  "section": "#EDE1D0",
                  "raised": "#FFFAF2",
                  "banner": "#94F3FF"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.22,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "playful-pink",
              "request": "#9333EA",
              "palette": {
                "id": "playful-pink-purple",
                "label": "Bubblegum and mint / Comic panel",
                "primaryAnchors": [
                  "#FF9AC0"
                ],
                "secondaryAnchors": [
                  "#D522BA"
                ],
                "accentAnchors": [
                  "#00AB9D"
                ],
                "neutral": "#F6EDDF",
                "surfaces": {
                  "page": "#F6EDDF",
                  "section": "#EFE2CF",
                  "raised": "#FEF8EF",
                  "banner": "#FF9AC0"
                },
                "lightness": [
                  0.99,
                  0.931667,
                  0.873333,
                  0.815,
                  0.756667,
                  0.698333,
                  0.64,
                  0.51,
                  0.38,
                  0.25,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.186667,
                "shadowChroma": 0.516667
              }
            },
            {
              "family": "playful-pink",
              "request": "#DB2777",
              "palette": {
                "id": "playful-pink-pink",
                "label": "Bubblegum and mint / Confetti light",
                "primaryAnchors": [
                  "#FFD4E2"
                ],
                "secondaryAnchors": [
                  "#FC2EDD"
                ],
                "accentAnchors": [
                  "#00C5B5"
                ],
                "neutral": "#F6EDDF",
                "surfaces": {
                  "page": "#F6EDDF",
                  "section": "#EFE2CF",
                  "raised": "#FEF8EF",
                  "banner": "#FFD4E2"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.22,
                "shadowChroma": 0.6
              }
            }
          ]
        }
      }
    }
  },
  {
    "schema": "kanbien.runtime-colour/v5",
    "productId": "kanbien-platform",
    "designId": "kanbien-romantic",
    "recipe": "romantic--muted-accent",
    "recipeVersion": 4,
    "engineVersion": "oklch-srgb-v7",
    "selection": {
      "primary": "#DB2777",
      "secondary": null,
      "theme": "light"
    },
    "policy": {
      "schema": "kanbien.colour-policy/v6",
      "themes": {
        "light": {
          "schema": "kanbien.colour-policy/v4",
          "direction": "romantic",
          "strategy": "muted-accent",
          "defaultFamily": "romantic-rose",
          "palettes": [
            {
              "id": "romantic-rose",
              "label": "Rose and garden",
              "primaryAnchors": [
                "#B64F78"
              ],
              "secondaryAnchors": [
                "#BC6570"
              ],
              "accentAnchors": [
                "#6A8D68"
              ],
              "neutral": "#F9DFE9",
              "surfaces": {
                "page": "#F9DFE9",
                "section": "#ECC1D4",
                "raised": "#FFF5F9",
                "banner": "#B64F78"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.15,
              "shadowChroma": 0.4
            },
            {
              "id": "romantic-peach",
              "label": "Peach and dusk",
              "primaryAnchors": [
                "#CF8D72"
              ],
              "secondaryAnchors": [
                "#C4A373"
              ],
              "accentAnchors": [
                "#8475AE"
              ],
              "neutral": "#FAE4D5",
              "surfaces": {
                "page": "#FAE4D5",
                "section": "#EFC6AC",
                "raised": "#FFF7EF",
                "banner": "#CF8D72"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.15,
              "shadowChroma": 0.4
            },
            {
              "id": "romantic-mauve",
              "label": "Mauve and olive",
              "primaryAnchors": [
                "#8D618D"
              ],
              "secondaryAnchors": [
                "#AD698A"
              ],
              "accentAnchors": [
                "#9B9A5A"
              ],
              "neutral": "#EDE1F0",
              "surfaces": {
                "page": "#EDE1F0",
                "section": "#DCC8E1",
                "raised": "#FAF5FC",
                "banner": "#8D618D"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.15,
              "shadowChroma": 0.4
            }
          ],
          "compositions": [
            {
              "family": "romantic-peach",
              "request": "#DC2626",
              "palette": {
                "id": "romantic-peach-red",
                "label": "Peach and dusk / Rose ink",
                "primaryAnchors": [
                  "#865542"
                ],
                "secondaryAnchors": [
                  "#674D26"
                ],
                "accentAnchors": [
                  "#7058A6"
                ],
                "neutral": "#FAE4D5",
                "surfaces": {
                  "page": "#FAE4D5",
                  "section": "#EFC6AC",
                  "raised": "#FFF7EF",
                  "banner": "#865542"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.12,
                "shadowChroma": 0.35
              }
            },
            {
              "family": "romantic-peach",
              "request": "#EA580C",
              "palette": {
                "id": "romantic-peach-orange",
                "label": "Peach and dusk / Velvet ribbon",
                "primaryAnchors": [
                  "#9A644E"
                ],
                "secondaryAnchors": [
                  "#735932"
                ],
                "accentAnchors": [
                  "#7A63B1"
                ],
                "neutral": "#FAE4D5",
                "surfaces": {
                  "page": "#FAE4D5",
                  "section": "#EFC6AC",
                  "raised": "#FFF7EF",
                  "banner": "#9A644E"
                },
                "lightness": [
                  0.99,
                  0.906667,
                  0.823333,
                  0.74,
                  0.656667,
                  0.573333,
                  0.49,
                  0.3975,
                  0.305,
                  0.2125,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.136667,
                "shadowChroma": 0.391667
              }
            },
            {
              "family": "romantic-peach",
              "request": "#D97706",
              "palette": {
                "id": "romantic-peach-amber",
                "label": "Peach and dusk / Petal glaze",
                "primaryAnchors": [
                  "#AE725A"
                ],
                "secondaryAnchors": [
                  "#81643A"
                ],
                "accentAnchors": [
                  "#856EBD"
                ],
                "neutral": "#FAE4D5",
                "surfaces": {
                  "page": "#FAE4D5",
                  "section": "#EFC6AC",
                  "raised": "#FFF7EF",
                  "banner": "#AE725A"
                },
                "lightness": [
                  0.99,
                  0.915,
                  0.84,
                  0.765,
                  0.69,
                  0.615,
                  0.54,
                  0.435,
                  0.33,
                  0.225,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.153333,
                "shadowChroma": 0.433333
              }
            },
            {
              "family": "romantic-peach",
              "request": "#EAB308",
              "palette": {
                "id": "romantic-peach-yellow",
                "label": "Peach and dusk / Garden wash",
                "primaryAnchors": [
                  "#C28167"
                ],
                "secondaryAnchors": [
                  "#8F7041"
                ],
                "accentAnchors": [
                  "#9079C9"
                ],
                "neutral": "#FAE4D5",
                "surfaces": {
                  "page": "#FAE4D5",
                  "section": "#EFC6AC",
                  "raised": "#FFF7EF",
                  "banner": "#C28167"
                },
                "lightness": [
                  0.99,
                  0.923333,
                  0.856667,
                  0.79,
                  0.723333,
                  0.656667,
                  0.59,
                  0.4725,
                  0.355,
                  0.2375,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.17,
                "shadowChroma": 0.475
              }
            },
            {
              "family": "romantic-peach",
              "request": "#65A30D",
              "palette": {
                "id": "romantic-peach-lime",
                "label": "Peach and dusk / Blush paper",
                "primaryAnchors": [
                  "#D89174"
                ],
                "secondaryAnchors": [
                  "#9D7C49"
                ],
                "accentAnchors": [
                  "#9B84D5"
                ],
                "neutral": "#FAE4D5",
                "surfaces": {
                  "page": "#FAE4D5",
                  "section": "#EFC6AC",
                  "raised": "#FFF7EF",
                  "banner": "#D89174"
                },
                "lightness": [
                  0.99,
                  0.931667,
                  0.873333,
                  0.815,
                  0.756667,
                  0.698333,
                  0.64,
                  0.51,
                  0.38,
                  0.25,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.186667,
                "shadowChroma": 0.516667
              }
            },
            {
              "family": "romantic-peach",
              "request": "#16A34A",
              "palette": {
                "id": "romantic-peach-green",
                "label": "Peach and dusk / Satin light",
                "primaryAnchors": [
                  "#EDA081"
                ],
                "secondaryAnchors": [
                  "#AC8851"
                ],
                "accentAnchors": [
                  "#A68FE2"
                ],
                "neutral": "#FAE4D5",
                "surfaces": {
                  "page": "#FAE4D5",
                  "section": "#EFC6AC",
                  "raised": "#FFF7EF",
                  "banner": "#EDA081"
                },
                "lightness": [
                  0.99,
                  0.94,
                  0.89,
                  0.84,
                  0.79,
                  0.74,
                  0.69,
                  0.5475,
                  0.405,
                  0.2625,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.203333,
                "shadowChroma": 0.558333
              }
            },
            {
              "family": "romantic-peach",
              "request": "#0D9488",
              "palette": {
                "id": "romantic-peach-teal",
                "label": "Peach and dusk / Soft dawn",
                "primaryAnchors": [
                  "#FFB293"
                ],
                "secondaryAnchors": [
                  "#BB9459"
                ],
                "accentAnchors": [
                  "#B19BEE"
                ],
                "neutral": "#FAE4D5",
                "surfaces": {
                  "page": "#FAE4D5",
                  "section": "#EFC6AC",
                  "raised": "#FFF7EF",
                  "banner": "#FFB293"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.22,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "romantic-mauve",
              "request": "#0891B2",
              "palette": {
                "id": "romantic-mauve-cyan",
                "label": "Mauve and olive / Rose ink",
                "primaryAnchors": [
                  "#785678"
                ],
                "secondaryAnchors": [
                  "#724059"
                ],
                "accentAnchors": [
                  "#706D00"
                ],
                "neutral": "#EDE1F0",
                "surfaces": {
                  "page": "#EDE1F0",
                  "section": "#DCC8E1",
                  "raised": "#FAF5FC",
                  "banner": "#785678"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.12,
                "shadowChroma": 0.35
              }
            },
            {
              "family": "romantic-mauve",
              "request": "#2563EB",
              "palette": {
                "id": "romantic-mauve-blue",
                "label": "Mauve and olive / Petal glaze",
                "primaryAnchors": [
                  "#9C729C"
                ],
                "secondaryAnchors": [
                  "#905371"
                ],
                "accentAnchors": [
                  "#868318"
                ],
                "neutral": "#EDE1F0",
                "surfaces": {
                  "page": "#EDE1F0",
                  "section": "#DCC8E1",
                  "raised": "#FAF5FC",
                  "banner": "#9C729C"
                },
                "lightness": [
                  0.99,
                  0.915,
                  0.84,
                  0.765,
                  0.69,
                  0.615,
                  0.54,
                  0.435,
                  0.33,
                  0.225,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.153333,
                "shadowChroma": 0.433333
              }
            },
            {
              "family": "romantic-mauve",
              "request": "#4F46E5",
              "palette": {
                "id": "romantic-mauve-indigo",
                "label": "Mauve and olive / Blush paper",
                "primaryAnchors": [
                  "#C391C3"
                ],
                "secondaryAnchors": [
                  "#B0678B"
                ],
                "accentAnchors": [
                  "#9C9936"
                ],
                "neutral": "#EDE1F0",
                "surfaces": {
                  "page": "#EDE1F0",
                  "section": "#DCC8E1",
                  "raised": "#FAF5FC",
                  "banner": "#C391C3"
                },
                "lightness": [
                  0.99,
                  0.931667,
                  0.873333,
                  0.815,
                  0.756667,
                  0.698333,
                  0.64,
                  0.51,
                  0.38,
                  0.25,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.186667,
                "shadowChroma": 0.516667
              }
            },
            {
              "family": "romantic-mauve",
              "request": "#9333EA",
              "palette": {
                "id": "romantic-mauve-purple",
                "label": "Mauve and olive / Soft dawn",
                "primaryAnchors": [
                  "#EBB0EA"
                ],
                "secondaryAnchors": [
                  "#D17CA6"
                ],
                "accentAnchors": [
                  "#B3B04F"
                ],
                "neutral": "#EDE1F0",
                "surfaces": {
                  "page": "#EDE1F0",
                  "section": "#DCC8E1",
                  "raised": "#FAF5FC",
                  "banner": "#EBB0EA"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.22,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "romantic-rose",
              "request": "#DB2777",
              "palette": {
                "id": "romantic-rose-pink",
                "label": "Rose and garden / Garden wash",
                "primaryAnchors": [
                  "#D66C94"
                ],
                "secondaryAnchors": [
                  "#AD5863"
                ],
                "accentAnchors": [
                  "#5A9C58"
                ],
                "neutral": "#F9DFE9",
                "surfaces": {
                  "page": "#F9DFE9",
                  "section": "#ECC1D4",
                  "raised": "#FFF5F9",
                  "banner": "#D66C94"
                },
                "lightness": [
                  0.99,
                  0.923333,
                  0.856667,
                  0.79,
                  0.723333,
                  0.656667,
                  0.59,
                  0.4725,
                  0.355,
                  0.2375,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.17,
                "shadowChroma": 0.475
              }
            }
          ]
        },
        "dark": {
          "schema": "kanbien.colour-policy/v4",
          "direction": "romantic",
          "strategy": "muted-accent",
          "defaultFamily": "romantic-rose",
          "palettes": [
            {
              "id": "romantic-rose",
              "label": "Rose and garden",
              "primaryAnchors": [
                "#7D1948"
              ],
              "secondaryAnchors": [
                "#BC6570"
              ],
              "accentAnchors": [
                "#6A8D68"
              ],
              "neutral": "#0B0809",
              "surfaces": {
                "page": "#0B0809",
                "section": "#151012",
                "raised": "#1F191B",
                "banner": "#171214"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.3,
              "shadowChroma": 0.6
            },
            {
              "id": "romantic-peach",
              "label": "Peach and dusk",
              "primaryAnchors": [
                "#6F351C"
              ],
              "secondaryAnchors": [
                "#C4A373"
              ],
              "accentAnchors": [
                "#8475AE"
              ],
              "neutral": "#0B0807",
              "surfaces": {
                "page": "#0B0807",
                "section": "#15100F",
                "raised": "#1F1917",
                "banner": "#171311"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.3,
              "shadowChroma": 0.6
            },
            {
              "id": "romantic-mauve",
              "label": "Mauve and olive",
              "primaryAnchors": [
                "#5F365F"
              ],
              "secondaryAnchors": [
                "#AD698A"
              ],
              "accentAnchors": [
                "#9B9A5A"
              ],
              "neutral": "#0A080A",
              "surfaces": {
                "page": "#0A080A",
                "section": "#141013",
                "raised": "#1D191D",
                "banner": "#161216"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.3,
              "shadowChroma": 0.6
            }
          ],
          "compositions": [
            {
              "family": "romantic-peach",
              "request": "#DC2626",
              "palette": {
                "id": "romantic-peach-red",
                "label": "Peach and dusk / Rose ink",
                "primaryAnchors": [
                  "#683A27"
                ],
                "secondaryAnchors": [
                  "#674D26"
                ],
                "accentAnchors": [
                  "#7058A6"
                ],
                "neutral": "#0B0807",
                "surfaces": {
                  "page": "#0B0807",
                  "section": "#15100F",
                  "raised": "#1F1917",
                  "banner": "#171311"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "romantic-peach",
              "request": "#EA580C",
              "palette": {
                "id": "romantic-peach-orange",
                "label": "Peach and dusk / Velvet ribbon",
                "primaryAnchors": [
                  "#6A3823"
                ],
                "secondaryAnchors": [
                  "#735932"
                ],
                "accentAnchors": [
                  "#7A63B1"
                ],
                "neutral": "#0B0807",
                "surfaces": {
                  "page": "#0B0807",
                  "section": "#15100F",
                  "raised": "#1F1917",
                  "banner": "#171311"
                },
                "lightness": [
                  0.99,
                  0.906667,
                  0.823333,
                  0.74,
                  0.656667,
                  0.573333,
                  0.49,
                  0.3975,
                  0.305,
                  0.2125,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "romantic-peach",
              "request": "#D97706",
              "palette": {
                "id": "romantic-peach-amber",
                "label": "Peach and dusk / Petal glaze",
                "primaryAnchors": [
                  "#6D3720"
                ],
                "secondaryAnchors": [
                  "#81643A"
                ],
                "accentAnchors": [
                  "#856EBD"
                ],
                "neutral": "#0B0807",
                "surfaces": {
                  "page": "#0B0807",
                  "section": "#15100F",
                  "raised": "#1F1917",
                  "banner": "#171311"
                },
                "lightness": [
                  0.99,
                  0.915,
                  0.84,
                  0.765,
                  0.69,
                  0.615,
                  0.54,
                  0.435,
                  0.33,
                  0.225,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "romantic-peach",
              "request": "#EAB308",
              "palette": {
                "id": "romantic-peach-yellow",
                "label": "Peach and dusk / Garden wash",
                "primaryAnchors": [
                  "#6E351D"
                ],
                "secondaryAnchors": [
                  "#8F7041"
                ],
                "accentAnchors": [
                  "#9079C9"
                ],
                "neutral": "#0B0807",
                "surfaces": {
                  "page": "#0B0807",
                  "section": "#15100F",
                  "raised": "#1F1917",
                  "banner": "#171311"
                },
                "lightness": [
                  0.99,
                  0.923333,
                  0.856667,
                  0.79,
                  0.723333,
                  0.656667,
                  0.59,
                  0.4725,
                  0.355,
                  0.2375,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "romantic-peach",
              "request": "#65A30D",
              "palette": {
                "id": "romantic-peach-lime",
                "label": "Peach and dusk / Blush paper",
                "primaryAnchors": [
                  "#713318"
                ],
                "secondaryAnchors": [
                  "#9D7C49"
                ],
                "accentAnchors": [
                  "#9B84D5"
                ],
                "neutral": "#0B0807",
                "surfaces": {
                  "page": "#0B0807",
                  "section": "#15100F",
                  "raised": "#1F1917",
                  "banner": "#171311"
                },
                "lightness": [
                  0.99,
                  0.931667,
                  0.873333,
                  0.815,
                  0.756667,
                  0.698333,
                  0.64,
                  0.51,
                  0.38,
                  0.25,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "romantic-peach",
              "request": "#16A34A",
              "palette": {
                "id": "romantic-peach-green",
                "label": "Peach and dusk / Satin light",
                "primaryAnchors": [
                  "#733113"
                ],
                "secondaryAnchors": [
                  "#AC8851"
                ],
                "accentAnchors": [
                  "#A68FE2"
                ],
                "neutral": "#0B0807",
                "surfaces": {
                  "page": "#0B0807",
                  "section": "#15100F",
                  "raised": "#1F1917",
                  "banner": "#171311"
                },
                "lightness": [
                  0.99,
                  0.94,
                  0.89,
                  0.84,
                  0.79,
                  0.74,
                  0.69,
                  0.5475,
                  0.405,
                  0.2625,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "romantic-peach",
              "request": "#0D9488",
              "palette": {
                "id": "romantic-peach-teal",
                "label": "Peach and dusk / Soft dawn",
                "primaryAnchors": [
                  "#723215"
                ],
                "secondaryAnchors": [
                  "#BB9459"
                ],
                "accentAnchors": [
                  "#B19BEE"
                ],
                "neutral": "#0B0807",
                "surfaces": {
                  "page": "#0B0807",
                  "section": "#15100F",
                  "raised": "#1F1917",
                  "banner": "#171311"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "romantic-mauve",
              "request": "#0891B2",
              "palette": {
                "id": "romantic-mauve-cyan",
                "label": "Mauve and olive / Rose ink",
                "primaryAnchors": [
                  "#5B3A5B"
                ],
                "secondaryAnchors": [
                  "#724059"
                ],
                "accentAnchors": [
                  "#706D00"
                ],
                "neutral": "#0A080A",
                "surfaces": {
                  "page": "#0A080A",
                  "section": "#141013",
                  "raised": "#1D191D",
                  "banner": "#161216"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "romantic-mauve",
              "request": "#2563EB",
              "palette": {
                "id": "romantic-mauve-blue",
                "label": "Mauve and olive / Petal glaze",
                "primaryAnchors": [
                  "#5E375E"
                ],
                "secondaryAnchors": [
                  "#905371"
                ],
                "accentAnchors": [
                  "#868318"
                ],
                "neutral": "#0A080A",
                "surfaces": {
                  "page": "#0A080A",
                  "section": "#141013",
                  "raised": "#1D191D",
                  "banner": "#161216"
                },
                "lightness": [
                  0.99,
                  0.915,
                  0.84,
                  0.765,
                  0.69,
                  0.615,
                  0.54,
                  0.435,
                  0.33,
                  0.225,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "romantic-mauve",
              "request": "#4F46E5",
              "palette": {
                "id": "romantic-mauve-indigo",
                "label": "Mauve and olive / Blush paper",
                "primaryAnchors": [
                  "#603561"
                ],
                "secondaryAnchors": [
                  "#B0678B"
                ],
                "accentAnchors": [
                  "#9C9936"
                ],
                "neutral": "#0A080A",
                "surfaces": {
                  "page": "#0A080A",
                  "section": "#141013",
                  "raised": "#1D191D",
                  "banner": "#161216"
                },
                "lightness": [
                  0.99,
                  0.931667,
                  0.873333,
                  0.815,
                  0.756667,
                  0.698333,
                  0.64,
                  0.51,
                  0.38,
                  0.25,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "romantic-mauve",
              "request": "#9333EA",
              "palette": {
                "id": "romantic-mauve-purple",
                "label": "Mauve and olive / Soft dawn",
                "primaryAnchors": [
                  "#643164"
                ],
                "secondaryAnchors": [
                  "#D17CA6"
                ],
                "accentAnchors": [
                  "#B3B04F"
                ],
                "neutral": "#0A080A",
                "surfaces": {
                  "page": "#0A080A",
                  "section": "#141013",
                  "raised": "#1D191D",
                  "banner": "#161216"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "romantic-rose",
              "request": "#DB2777",
              "palette": {
                "id": "romantic-rose-pink",
                "label": "Rose and garden / Garden wash",
                "primaryAnchors": [
                  "#7D1948"
                ],
                "secondaryAnchors": [
                  "#AD5863"
                ],
                "accentAnchors": [
                  "#5A9C58"
                ],
                "neutral": "#0B0809",
                "surfaces": {
                  "page": "#0B0809",
                  "section": "#151012",
                  "raised": "#1F191B",
                  "banner": "#171214"
                },
                "lightness": [
                  0.99,
                  0.923333,
                  0.856667,
                  0.79,
                  0.723333,
                  0.656667,
                  0.59,
                  0.4725,
                  0.355,
                  0.2375,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.3,
                "shadowChroma": 0.6
              }
            }
          ]
        },
        "desert": {
          "schema": "kanbien.colour-policy/v4",
          "direction": "romantic",
          "strategy": "muted-accent",
          "defaultFamily": "romantic-rose",
          "palettes": [
            {
              "id": "romantic-rose",
              "label": "Rose and garden",
              "primaryAnchors": [
                "#B64F78"
              ],
              "secondaryAnchors": [
                "#BC6570"
              ],
              "accentAnchors": [
                "#6A8D68"
              ],
              "neutral": "#F7F0E4",
              "surfaces": {
                "page": "#F7F0E4",
                "section": "#EDE0CB",
                "raised": "#FFFBF4",
                "banner": "#B64F78"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.15,
              "shadowChroma": 0.4
            },
            {
              "id": "romantic-peach",
              "label": "Peach and dusk",
              "primaryAnchors": [
                "#CF8D72"
              ],
              "secondaryAnchors": [
                "#C4A373"
              ],
              "accentAnchors": [
                "#8475AE"
              ],
              "neutral": "#F6EDDF",
              "surfaces": {
                "page": "#F6EDDF",
                "section": "#EFE2CF",
                "raised": "#FEF8EF",
                "banner": "#CF8D72"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.15,
              "shadowChroma": 0.4
            },
            {
              "id": "romantic-mauve",
              "label": "Mauve and olive",
              "primaryAnchors": [
                "#8D618D"
              ],
              "secondaryAnchors": [
                "#AD698A"
              ],
              "accentAnchors": [
                "#9B9A5A"
              ],
              "neutral": "#F8F1E7",
              "surfaces": {
                "page": "#F8F1E7",
                "section": "#EDE1D0",
                "raised": "#FFFAF2",
                "banner": "#8D618D"
              },
              "lightness": [
                0.99,
                0.96,
                0.92,
                0.86,
                0.78,
                0.68,
                0.58,
                0.48,
                0.38,
                0.28,
                0.18
              ],
              "maximumChroma": 0.35,
              "highlightChroma": 0.15,
              "shadowChroma": 0.4
            }
          ],
          "compositions": [
            {
              "family": "romantic-peach",
              "request": "#DC2626",
              "palette": {
                "id": "romantic-peach-red",
                "label": "Peach and dusk / Rose ink",
                "primaryAnchors": [
                  "#865542"
                ],
                "secondaryAnchors": [
                  "#674D26"
                ],
                "accentAnchors": [
                  "#7058A6"
                ],
                "neutral": "#F6EDDF",
                "surfaces": {
                  "page": "#F6EDDF",
                  "section": "#EFE2CF",
                  "raised": "#FEF8EF",
                  "banner": "#865542"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.12,
                "shadowChroma": 0.35
              }
            },
            {
              "family": "romantic-peach",
              "request": "#EA580C",
              "palette": {
                "id": "romantic-peach-orange",
                "label": "Peach and dusk / Velvet ribbon",
                "primaryAnchors": [
                  "#9A644E"
                ],
                "secondaryAnchors": [
                  "#735932"
                ],
                "accentAnchors": [
                  "#7A63B1"
                ],
                "neutral": "#F6EDDF",
                "surfaces": {
                  "page": "#F6EDDF",
                  "section": "#EFE2CF",
                  "raised": "#FEF8EF",
                  "banner": "#9A644E"
                },
                "lightness": [
                  0.99,
                  0.906667,
                  0.823333,
                  0.74,
                  0.656667,
                  0.573333,
                  0.49,
                  0.3975,
                  0.305,
                  0.2125,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.136667,
                "shadowChroma": 0.391667
              }
            },
            {
              "family": "romantic-peach",
              "request": "#D97706",
              "palette": {
                "id": "romantic-peach-amber",
                "label": "Peach and dusk / Petal glaze",
                "primaryAnchors": [
                  "#AE725A"
                ],
                "secondaryAnchors": [
                  "#81643A"
                ],
                "accentAnchors": [
                  "#856EBD"
                ],
                "neutral": "#F6EDDF",
                "surfaces": {
                  "page": "#F6EDDF",
                  "section": "#EFE2CF",
                  "raised": "#FEF8EF",
                  "banner": "#AE725A"
                },
                "lightness": [
                  0.99,
                  0.915,
                  0.84,
                  0.765,
                  0.69,
                  0.615,
                  0.54,
                  0.435,
                  0.33,
                  0.225,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.153333,
                "shadowChroma": 0.433333
              }
            },
            {
              "family": "romantic-peach",
              "request": "#EAB308",
              "palette": {
                "id": "romantic-peach-yellow",
                "label": "Peach and dusk / Garden wash",
                "primaryAnchors": [
                  "#C28167"
                ],
                "secondaryAnchors": [
                  "#8F7041"
                ],
                "accentAnchors": [
                  "#9079C9"
                ],
                "neutral": "#F6EDDF",
                "surfaces": {
                  "page": "#F6EDDF",
                  "section": "#EFE2CF",
                  "raised": "#FEF8EF",
                  "banner": "#C28167"
                },
                "lightness": [
                  0.99,
                  0.923333,
                  0.856667,
                  0.79,
                  0.723333,
                  0.656667,
                  0.59,
                  0.4725,
                  0.355,
                  0.2375,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.17,
                "shadowChroma": 0.475
              }
            },
            {
              "family": "romantic-peach",
              "request": "#65A30D",
              "palette": {
                "id": "romantic-peach-lime",
                "label": "Peach and dusk / Blush paper",
                "primaryAnchors": [
                  "#D89174"
                ],
                "secondaryAnchors": [
                  "#9D7C49"
                ],
                "accentAnchors": [
                  "#9B84D5"
                ],
                "neutral": "#F6EDDF",
                "surfaces": {
                  "page": "#F6EDDF",
                  "section": "#EFE2CF",
                  "raised": "#FEF8EF",
                  "banner": "#D89174"
                },
                "lightness": [
                  0.99,
                  0.931667,
                  0.873333,
                  0.815,
                  0.756667,
                  0.698333,
                  0.64,
                  0.51,
                  0.38,
                  0.25,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.186667,
                "shadowChroma": 0.516667
              }
            },
            {
              "family": "romantic-peach",
              "request": "#16A34A",
              "palette": {
                "id": "romantic-peach-green",
                "label": "Peach and dusk / Satin light",
                "primaryAnchors": [
                  "#EDA081"
                ],
                "secondaryAnchors": [
                  "#AC8851"
                ],
                "accentAnchors": [
                  "#A68FE2"
                ],
                "neutral": "#F6EDDF",
                "surfaces": {
                  "page": "#F6EDDF",
                  "section": "#EFE2CF",
                  "raised": "#FEF8EF",
                  "banner": "#EDA081"
                },
                "lightness": [
                  0.99,
                  0.94,
                  0.89,
                  0.84,
                  0.79,
                  0.74,
                  0.69,
                  0.5475,
                  0.405,
                  0.2625,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.203333,
                "shadowChroma": 0.558333
              }
            },
            {
              "family": "romantic-peach",
              "request": "#0D9488",
              "palette": {
                "id": "romantic-peach-teal",
                "label": "Peach and dusk / Soft dawn",
                "primaryAnchors": [
                  "#FFB293"
                ],
                "secondaryAnchors": [
                  "#BB9459"
                ],
                "accentAnchors": [
                  "#B19BEE"
                ],
                "neutral": "#F6EDDF",
                "surfaces": {
                  "page": "#F6EDDF",
                  "section": "#EFE2CF",
                  "raised": "#FEF8EF",
                  "banner": "#FFB293"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.22,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "romantic-mauve",
              "request": "#0891B2",
              "palette": {
                "id": "romantic-mauve-cyan",
                "label": "Mauve and olive / Rose ink",
                "primaryAnchors": [
                  "#785678"
                ],
                "secondaryAnchors": [
                  "#724059"
                ],
                "accentAnchors": [
                  "#706D00"
                ],
                "neutral": "#F8F1E7",
                "surfaces": {
                  "page": "#F8F1E7",
                  "section": "#EDE1D0",
                  "raised": "#FFFAF2",
                  "banner": "#785678"
                },
                "lightness": [
                  0.99,
                  0.898333,
                  0.806667,
                  0.715,
                  0.623333,
                  0.531667,
                  0.44,
                  0.36,
                  0.28,
                  0.2,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.12,
                "shadowChroma": 0.35
              }
            },
            {
              "family": "romantic-mauve",
              "request": "#2563EB",
              "palette": {
                "id": "romantic-mauve-blue",
                "label": "Mauve and olive / Petal glaze",
                "primaryAnchors": [
                  "#9C729C"
                ],
                "secondaryAnchors": [
                  "#905371"
                ],
                "accentAnchors": [
                  "#868318"
                ],
                "neutral": "#F8F1E7",
                "surfaces": {
                  "page": "#F8F1E7",
                  "section": "#EDE1D0",
                  "raised": "#FFFAF2",
                  "banner": "#9C729C"
                },
                "lightness": [
                  0.99,
                  0.915,
                  0.84,
                  0.765,
                  0.69,
                  0.615,
                  0.54,
                  0.435,
                  0.33,
                  0.225,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.153333,
                "shadowChroma": 0.433333
              }
            },
            {
              "family": "romantic-mauve",
              "request": "#4F46E5",
              "palette": {
                "id": "romantic-mauve-indigo",
                "label": "Mauve and olive / Blush paper",
                "primaryAnchors": [
                  "#C391C3"
                ],
                "secondaryAnchors": [
                  "#B0678B"
                ],
                "accentAnchors": [
                  "#9C9936"
                ],
                "neutral": "#F8F1E7",
                "surfaces": {
                  "page": "#F8F1E7",
                  "section": "#EDE1D0",
                  "raised": "#FFFAF2",
                  "banner": "#C391C3"
                },
                "lightness": [
                  0.99,
                  0.931667,
                  0.873333,
                  0.815,
                  0.756667,
                  0.698333,
                  0.64,
                  0.51,
                  0.38,
                  0.25,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.186667,
                "shadowChroma": 0.516667
              }
            },
            {
              "family": "romantic-mauve",
              "request": "#9333EA",
              "palette": {
                "id": "romantic-mauve-purple",
                "label": "Mauve and olive / Soft dawn",
                "primaryAnchors": [
                  "#EBB0EA"
                ],
                "secondaryAnchors": [
                  "#D17CA6"
                ],
                "accentAnchors": [
                  "#B3B04F"
                ],
                "neutral": "#F8F1E7",
                "surfaces": {
                  "page": "#F8F1E7",
                  "section": "#EDE1D0",
                  "raised": "#FFFAF2",
                  "banner": "#EBB0EA"
                },
                "lightness": [
                  0.99,
                  0.948333,
                  0.906667,
                  0.865,
                  0.823333,
                  0.781667,
                  0.74,
                  0.585,
                  0.43,
                  0.275,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.22,
                "shadowChroma": 0.6
              }
            },
            {
              "family": "romantic-rose",
              "request": "#DB2777",
              "palette": {
                "id": "romantic-rose-pink",
                "label": "Rose and garden / Garden wash",
                "primaryAnchors": [
                  "#D66C94"
                ],
                "secondaryAnchors": [
                  "#AD5863"
                ],
                "accentAnchors": [
                  "#5A9C58"
                ],
                "neutral": "#F7F0E4",
                "surfaces": {
                  "page": "#F7F0E4",
                  "section": "#EDE0CB",
                  "raised": "#FFFBF4",
                  "banner": "#D66C94"
                },
                "lightness": [
                  0.99,
                  0.923333,
                  0.856667,
                  0.79,
                  0.723333,
                  0.656667,
                  0.59,
                  0.4725,
                  0.355,
                  0.2375,
                  0.12
                ],
                "maximumChroma": 0.35,
                "highlightChroma": 0.17,
                "shadowChroma": 0.475
              }
            }
          ]
        }
      }
    }
  }
].map(defineRuntimeColour);
