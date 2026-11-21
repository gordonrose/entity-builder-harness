import {useEffect, useMemo, useRef, useState} from "react";
import {namedColourCategories, validateNamedColourIndex, type NamedColourIndex} from "@kanbien/colour-catalogue";
import {contrastRatio} from "@kanbien/design-system/colour";
import catalogueUrl from "@kanbien/colour-catalogue/named-colours.json?url";
import indexUrl from "@kanbien/colour-catalogue/named-colours-index.json?url";
import {ColourViewNavigation} from "./ColourViewNavigation";
import {PreviewNavigation} from "../inspection/PreviewNavigation";
import {PreviewDocumentScrollbar} from '../inspection/PreviewDocumentScrollbar';
import "./colour-shell.css";
import "./named-colours.css";

type Resource = {status: "loading"} | {status: "error"} | {status: "ready"; catalogue: NamedColourIndex};
const pageSize = 96;
const toneOptions = [{id: "pastel", label: "Pastel"}, {id: "neon", label: "Neon"}, {id: "jewel", label: "Jewel tone"}, {id: "earth", label: "Earth tone"}] as const;
type Tone = "all" | typeof toneOptions[number]["id"];
type Sort = "catalogue" | "darkest" | "lightest";
const toneThreshold = .5;
const searchable = (text: string) => text.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase();
export function NamedColoursPage() {
  const [resource, setResource] = useState<Resource>({status: "loading"});
  const [attempt, setAttempt] = useState(0), [open, setOpen] = useState(true);
  const [query, setQuery] = useState(""), [category, setCategory] = useState("all");
  const [tone, setTone] = useState<Tone>("all"), [sort, setSort] = useState<Sort>("catalogue");
  const [visibleCount, setVisibleCount] = useState(pageSize);
  const [copyMessage, setCopyMessage] = useState("");
  const copyRequest = useRef(0);
  const copyHex = async (hex: string) => {
    const request = ++copyRequest.current; setCopyMessage("");
    try {
      await navigator.clipboard.writeText(hex);
      if (request === copyRequest.current) setCopyMessage(hex + " copied.");
    } catch {
      if (request === copyRequest.current) setCopyMessage("Copy unavailable. Select the HEX value to copy manually: " + hex);
    }
  };
  const loadMore = useRef<HTMLDivElement>(null);
  const resetBatch = () => {setVisibleCount(pageSize); window.scrollTo(0, 0);};
  useEffect(() => {
    const controller = new AbortController(); setResource({status: "loading"});
    void (async () => {
      try {
        const response = await fetch(indexUrl, {signal: controller.signal});
        if (!response.ok) throw new Error();
        const catalogue = validateNamedColourIndex(await response.json());
        if (!controller.signal.aborted) setResource({status: "ready", catalogue});
      } catch {if (!controller.signal.aborted) setResource({status: "error"});}
    })();
    return () => controller.abort();
  }, [attempt]);
  const catalogue = resource.status === "ready" ? resource.catalogue : null;
  const entries = useMemo(() => catalogue?.colours.map(colour => ({colour, search: searchable(colour.name) + " " + colour.hex})) ?? [], [catalogue]);
  const results = useMemo(() => {
    const term = searchable(query.trim());
    const filtered = entries.filter(({colour, search}) => (category === "all" || colour.category === category) &&
      (tone === "all" || colour.tone[tone] >= toneThreshold) && search.includes(term));
    // Stable sorting preserves source order for equal stored lightness values.
    if (sort !== "catalogue") filtered.sort((a, b) => (a.colour.lightness - b.colour.lightness) * (sort === "darkest" ? 1 : -1));
    return filtered;
  }, [entries, category, query, tone, sort]);
  const visible = results.slice(0, visibleCount), hasMore = visible.length < results.length;
  const advanceBatch = () => setVisibleCount(count => count === visibleCount ? Math.min(count + pageSize, results.length) : count);
  useEffect(() => {
    if (!hasMore || !loadMore.current || typeof IntersectionObserver === "undefined") return;
    let active = true;
    const observer = new IntersectionObserver(entries => {
      if (active && entries.some(entry => entry.isIntersecting)) {
        active = false; observer.disconnect();
        setVisibleCount(count => count === visibleCount ? Math.min(count + pageSize, results.length) : count);
      }
    }, {rootMargin: "400px 0px"});
    observer.observe(loadMore.current);
    return () => {active = false; observer.disconnect();};
  }, [hasMore, visibleCount, results]);
  return <div className={"colour-workbench named-colours" + (open ? "" : " colour-workbench--closed")}>
    <PreviewDocumentScrollbar/>
    <a href="#named-colours-content" className="colour-skip">Skip to named colours</a>
    <header className="colour-header"><div><strong>Design catalogue</strong><span>Named colours</span></div><PreviewNavigation/>
      <button type="button" aria-expanded={open} aria-controls="named-colour-settings" onClick={() => setOpen(!open)}>{open ? "Hide settings" : "Show settings"}</button>
    </header>
    <aside className="colour-sidebar ds-scrollbar--minor" id="named-colour-settings" aria-label="Named colour settings" hidden={!open}>
      <ColourViewNavigation/>
      <p className="colour-kicker">Explore the collection</p>
      <label htmlFor="named-colour-search">Search name or HEX</label>
      <input id="named-colour-search" type="search" value={query} onChange={e => {setQuery(e.target.value); resetBatch();}} placeholder="Try coral or #ff7f50"/>
      <label htmlFor="named-colour-category">Colour category</label>
      <select id="named-colour-category" value={category} onChange={e => {setCategory(e.target.value); resetBatch();}}>
        <option value="all">All colours{catalogue ? " (" + catalogue.colours.length.toLocaleString("en-GB") + ")" : ""}</option>
        {namedColourCategories.map(id => <option key={id} value={id}>{id[0]!.toUpperCase() + id.slice(1)}{catalogue ? " (" + catalogue.categories.find(c => c.id === id)!.count.toLocaleString("en-GB") + ")" : ""}</option>)}
      </select>
      <label htmlFor="named-colour-tone">Colour tone</label>
      <select id="named-colour-tone" value={tone} onChange={e => {setTone(e.target.value as Tone); resetBatch();}}>
        <option value="all">All tones</option>
        {toneOptions.map(option => <option key={option.id} value={option.id}>{option.label}</option>)}
      </select>
      <label htmlFor="named-colour-sort">Sort colours</label>
      <select id="named-colour-sort" value={sort} onChange={e => {setSort(e.target.value as Sort); resetBatch();}}>
        <option value="catalogue">Catalogue order</option>
        <option value="darkest">Darkest first</option>
        <option value="lightest">Lightest first</option>
      </select>
      <p><a href={catalogueUrl} download="named-colours.json">Download complete JSON</a></p>
      <details className="colour-disclosure"><summary>Source and classification</summary>
        <p>All names and HEX values come from <a href="https://github.com/meodai/color-names">Color Names</a>, by David Aerne and contributors, under the MIT licence. This is a pinned local snapshot, not a live feed.</p>
        <p>Our eleven browsing categories are calculated from each HEX value. They are not Colorguide classifications, source-supplied tags or design-direction recommendations. Some boundary colours can reasonably belong to another family.</p>
        <p>Tone filters include stored membership scores of 50% or more. These are heuristic strengths, not confidence probabilities; tones can overlap. Lightest/darkest sorting uses perceptual OKLCH lightness, not saturation.</p>
        {catalogue && <><p>{catalogue.classification.description}</p><p>Source revision: <code>{catalogue.source.revision}</code></p><details><summary>MIT licence</summary><pre>{catalogue.source.licenseText}</pre></details></>}
      </details>
    </aside>
    <main id="named-colours-content" tabIndex={-1} className="colour-main">
      <div className="colour-page-heading"><div><p className="colour-kicker">Colour / reference library</p><h1>Named colours</h1></div><p>Names, HEX values and colour families</p></div>
      {resource.status === "loading" && <p role="status">Loading named colours…</p>}
      {resource.status === "error" && <div role="alert"><p>The colour collection could not be loaded. Your filters have been kept.</p><button type="button" onClick={() => setAttempt(attempt + 1)}>Retry loading colours</button></div>}
      {resource.status === "ready" && <>
        <p role="status" aria-label="Clipboard" aria-live="polite" className="named-colour-copy-status">{copyMessage}</p>
        <p role="status" aria-label="Colour results" aria-live="polite" className="named-colour-count">{results.length.toLocaleString("en-GB")} colours{results.length ? " · Showing 1–" + visible.length.toLocaleString("en-GB") : ""}</p>
        {!results.length ? <p>No colours match these filters. Try another name, HEX, category or tone.</p> : <ul className="named-colour-grid" aria-label="Named colour cards">
          {visible.map(({colour}) => <li key={colour.name} className="named-colour-card">
            <div className="named-colour-swatch" style={{backgroundColor: colour.hex, color: contrastRatio(colour.hex, "#000000") >= contrastRatio(colour.hex, "#ffffff") ? "#000000" : "#ffffff"}}>
              <button className="named-colour-copy" type="button" aria-label={"Copy " + colour.hex + " for " + colour.name} title="Copy HEX" onClick={() => void copyHex(colour.hex)}><code>{colour.hex}</code></button>
            </div>
            <div className="named-colour-caption"><h2>{colour.name}</h2><span>{colour.category}</span></div>
          </li>)}
        </ul>}
        <div className="named-colour-load-more" ref={loadMore}>
          <button type="button" disabled={!hasMore} onClick={advanceBatch}>Load more colours</button>
          {!!results.length && !hasMore && <span>All matching colours shown</span>}
        </div>
      </>}
    </main>
  </div>;
}
