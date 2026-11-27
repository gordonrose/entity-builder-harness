import { useState } from "react";
import {PageContainer,Text} from "@kanbien/design-system";
import {DesignProvider,useCatalogueDefaultDesign} from "@kanbien/design-catalogue";

import { PreviewControls, type PreviewSettings } from "../inspection/PreviewControls";
import { TypographySpecimen } from "../specimens/TypographySpecimen";
import { FontFoundationsSpecimen } from "../specimens/FontFoundationsSpecimen";
import { BrandSpectrumControls } from "../inspection/BrandSpectrumControls";
import { PreviewHeader } from "../inspection/PreviewHeader";
import type { SwitchRole } from "../inspection/TypographyRolePreview";
import fontLicensesUrl from "@kanbien/design-catalogue/font-licenses.txt?url";

export function TypographyPage() {
  const defaultDesign=useCatalogueDefaultDesign();
  const [settings, setSettings] = useState<PreviewSettings>({
    design: defaultDesign, composition: "single", width: "reading", placement: "center",
    available: 1280, overlay: false, enlarged: false, longContent: false, compare: false, direction: "ltr",
  });
  const switchRole: SwitchRole = (role, selection) => setSettings(previous => {
    const rolePairings = { ...previous.rolePairings };
    if (selection) rolePairings[role] = selection;
    else delete rolePairings[role];
    return { ...previous, rolePairings };
  });
  return <>
    <PreviewHeader>
      <BrandSpectrumControls selection={settings.typography} change={typography => setSettings(previous => ({ ...previous, typography, rolePairings: {} }))} />
      <details className="preview-disclosure preview-layout-settings" data-testid="layout-settings">
        <summary>Layout settings</summary>
        <PreviewControls settings={settings} change={patch => setSettings(previous => ({
          ...previous, ...patch, ...(patch.design ? { rolePairings: {} } : {}),
        }))} />
      </details>
    </PreviewHeader>
    <main className="preview-page">
    <section className="preview-stage" aria-label="Interactive typography specimen" dir={settings.direction}>
      <div className="stage-heading"><h2>{settings.compare ? "Compare typography configurations" : "Typography catalogue"}</h2><span>{settings.width} / {settings.design}</span></div>
      <div className={settings.compare ? "specimen-comparison" : ""}>
        <TypographySpecimen {...settings} switchRole={switchRole} />
        {settings.compare && <TypographySpecimen {...settings} switchRole={switchRole} design={settings.design === "design-one" ? "design-two" : "design-one"} testId="typography-comparison" />}
      </div>
      <p className="stage-note">Marker cycles are shared behaviour. Narrow lists reduce indentation and keep native relationships; block code owns local scrolling. The catalogue deliberately demonstrates every heading level, not a recommended page outline.</p>
    </section>
    <section className="nested-section" aria-label="Nested typography scope">
      <div className="stage-heading"><h2>Independent nested configuration</h2></div>
      <DesignProvider design={settings.design} typography={settings.typography} data-testid="typography-outer">
        <PageContainer width="reading"><Text>Outer design paragraph.</Text>
          <DesignProvider design={settings.design === "design-one" ? "design-two" : "design-one"} data-testid="typography-inner">
            <Text>Inner design paragraph.</Text>
          </DesignProvider>
          <Text>Outer design continues.</Text>
        </PageContainer>
      </DesignProvider>
    </section>
    <FontFoundationsSpecimen settings={settings} />
    <footer className="preview-footer">Layout reviewed · typography/font visual acceptance pending · colours and modes remain future subsets.
      {" "}<a href={fontLicensesUrl}>Bundled font licences and notices</a></footer>
  </main></>;
}
