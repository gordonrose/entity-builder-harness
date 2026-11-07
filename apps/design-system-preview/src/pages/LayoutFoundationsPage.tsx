import { useState } from "react";
import {PageContainer,Grid,GridItem} from "@kanbien/design-system";
import {DesignProvider,useCatalogueDefaultDesign} from "@kanbien/design-catalogue";

import { LayoutSpecimen } from "../specimens/LayoutSpecimen";
import { PreviewControls, type PreviewSettings } from "../inspection/PreviewControls";

export function LayoutFoundationsPage() {
  const defaultDesign=useCatalogueDefaultDesign();
  const [settings, setSettings] = useState<PreviewSettings>({
    design: defaultDesign, composition: "three", width: "wide", placement: "center",
    available: 1280, overlay: false, enlarged: false, longContent: false, compare: false, direction: "ltr",
  });
  return <main className="preview-page">
    <header className="preview-header">
      <div className="preview-brand"><span className="track-mark" aria-hidden="true">24</span><span>Kanbien / design foundations</span></div>
      <span className="status-label">Layout v1 · working specimen</span>
      <h1>One grid. Different possibilities.</h1>
      <p>Explore the shared 24-track layout. Change its design configuration, available space and composition.</p>
    </header>
    <PreviewControls settings={settings} change={patch => setSettings(previous => ({ ...previous, ...patch }))} />
    <section className="preview-stage" aria-label="Interactive specimen" dir={settings.direction}>
      <div className="stage-heading"><h2>{settings.compare ? "Compare configurations" : "Live specimen"}</h2><span>{settings.width} / {settings.design}</span></div>
      <div className={settings.compare ? "specimen-comparison" : ""}>
        <LayoutSpecimen {...settings} />
        {settings.compare && <LayoutSpecimen {...settings} design={settings.design === "design-one" ? "design-two" : "design-one"} testId="comparison-specimen" />}
      </div>
      <p className="stage-note">The white canvas and region outlines are inspection aids. Gutters, gaps and width limits come from the selected design. Column gaps shrink when needed to keep 24 tracks inside a narrow region.</p>
    </section>
    <section className="nested-section" aria-label="Nested grid specimen" dir={settings.direction}>
      <div className="stage-heading"><h2>Nested, independently scoped</h2><span>Same components / another available width</span></div>
      <DesignProvider design={settings.design}>
        <PageContainer width="full">
          <Grid composition="two" data-testid="nested-host">
            <GridItem className="nested-cell"><span>Parent region</span>
              <DesignProvider design={settings.design === "design-one" ? "design-two" : "design-one"} data-testid="nested-design">
                <PageContainer width="full"><Grid composition="two" data-testid="nested-grid">
                  <GridItem className="specimen-cell">Nested 01</GridItem><GridItem className="specimen-cell">Nested 02</GridItem>
                </Grid></PageContainer>
              </DesignProvider>
            </GridItem>
            <GridItem className="specimen-cell">Parent region 02</GridItem>
          </Grid>
        </PageContainer>
      </DesignProvider>
    </section>
    <footer className="preview-footer">Layout visual review complete · typography has its own specimen · colour systems follow</footer>
  </main>;
}

