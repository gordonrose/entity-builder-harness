import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import type { IncomingMessage, ServerResponse } from "node:http";
import type { Plugin, PreviewServer, ResolvedConfig, ViteDevServer } from "vite";
import {
  invalidPerformanceRecord, unavailablePerformanceRecord, validateFrontendPerformanceBatch, validateFrontendOperations,
  type FrontendPerformanceSource, type PerformanceOperationDefinition, type PerformanceResult,
} from "@kanbien/platform-contracts/frontend-performance";
import {
  createFrontendPerformanceCollector, type FrontendPerformanceCollector, type FrontendPerformanceCollectorOptions,
} from "@kanbien/platform-observability";
import { createFrontendPerformanceHttpHandler } from "@kanbien/platform-observability/frontend-performance-node";
import {
  collectFrontendInputSnapshot, createFrontendPerformanceSource, frontendInputNeedsRestart,
  frontendPerformanceInputRoots, frontendPerformanceSidecar, isFrontendInput,
  readFrontendBuildSource, readFrontendOutputFiles, serializeFrontendBuildSource,
  type FrontendInput, type FrontendInputSnapshot,
} from "./frontend-performance-source";

export const frontendPerformancePluginName = "kanbien-local-frontend-performance";
export interface FrontendPerformancePluginApi {
  attachCollector(collector: FrontendPerformanceCollector | null): PerformanceResult<void>;
  getInputManifest(): FrontendInputSnapshot | null;
}
export interface FrontendPerformancePluginOptions {
  readonly appId: string;
  readonly measurementVersion: string;
  readonly repositoryRoot: string;
  /** Omission deliberately installs metadata only until application definitions exist. */
  readonly collector?: FrontendPerformanceCollector;
}

/** Product-local Vite glue; shared collection and HTTP logic remain in Platform. */
export function createFrontendPerformancePlugin(options: FrontendPerformancePluginOptions): Plugin<FrontendPerformancePluginApi> {
  const selected = { appId: options.appId, measurementVersion: options.measurementVersion,
    repositoryRoot: resolve(options.repositoryRoot) };
  let config: ResolvedConfig;
  let collector: FrontendPerformanceCollector | null = null;
  let operations: readonly PerformanceOperationDefinition[] = [];
  let snapshot: FrontendInputSnapshot | null = null;
  let source: FrontendPerformanceSource | null = null;
  let pendingSource: FrontendPerformanceSource | null = null;
  let restartRequired = false;
  let generation = 0;
  let refreshTimer: ReturnType<typeof setTimeout> | undefined;
  let dev: ViteDevServer | undefined;
  let onChange: ((event: string, path: string) => void) | undefined;

  function attachCollector(value: FrontendPerformanceCollector | null): PerformanceResult<void> {
    collector = null; operations = [];
    if (value === null) return { ok: true, value: undefined };
    try {
      const report = value.report();
      if (!report.ok) return report;
      const checked = validateFrontendOperations(report.value.operations);
      if (!checked.ok) return checked;
      collector = value; operations = checked.value;
      return { ok: true, value: undefined };
    } catch { return { ok: false, error: unavailablePerformanceRecord("operations", "setup", "dependency-failed") }; }
  }
  const initialCollector = attachCollector(options.collector ?? null);

  function freeze(): FrontendPerformanceSource | null {
    const captured = collectFrontendInputSnapshot(selected.repositoryRoot);
    if (!captured.ok) { snapshot = null; return null; }
    snapshot = captured.value;
    const checked = createFrontendPerformanceSource({ appId: selected.appId,
      measurementVersion: selected.measurementVersion, mode: "development", inputDigest: snapshot.inputDigest });
    return checked.ok ? checked.value : null;
  }
  function clearCollector(): void {
    try { collector?.clear(); }
    catch { config.logger.warn("Frontend performance collection could not be cleared; evidence is unavailable."); collector = null; }
  }
  function invalidate(path: string): void {
    source = null; pendingSource = null; clearCollector(); generation += 1;
    restartRequired ||= frontendInputNeedsRestart(path, selected.repositoryRoot);
    if (refreshTimer !== undefined) clearTimeout(refreshTimer);
    refreshTimer = setTimeout(() => {
      refreshTimer = undefined;
      if (!restartRequired) pendingSource = freeze();
      // Vite's normal config/package restart rules still apply. No host restart is initiated here.
      dev?.environments.client?.hot.send({ type: "full-reload", path: "*" });
    }, 50);
  }
  function attach(host: ViteDevServer | PreviewServer, getSource: () => FrontendPerformanceSource | null): void {
    let handler: ReturnType<typeof createFrontendPerformanceHttpHandler> | undefined;
    let boundCollector: FrontendPerformanceCollector | null | undefined;
    let boundOrigin = "";
    // Vite has already installed CORS. Its public Connect stack lets only these exact
    // routes run first; all other requests retain the host's existing middleware behavior.
    host.middlewares.stack.unshift({ route: "", handle(request: IncomingMessage, response: ServerResponse, next: () => void) {
      if (!["/__performance/context", "/__performance/report", "/__performance/observations"].includes(request.url ?? "")) { next(); return; }
      const address = host.httpServer?.address();
      if (!address || typeof address === "string" || !["127.0.0.1", "::1", "::ffff:127.0.0.1"].includes(address.address)) {
        response.writeHead(503, { "Content-Type": "application/json", "Cache-Control": "no-store" });
        response.end('{"error":"Performance evidence is unavailable."}'); return;
      }
      const origin = `http://${address.address === "::1" ? "[::1]" : "127.0.0.1"}:${address.port}`;
      if (!handler || boundCollector !== collector || boundOrigin !== origin) {
        boundCollector = collector; boundOrigin = origin;
        const active = collector;
        const scoped: FrontendPerformanceCollector | null = active === null ? null : {
          accept(raw) {
            const current = getSource();
            if (!current) return { ok: false, error: unavailablePerformanceRecord("source", "lifecycle", "not-active") };
            const batch = validateFrontendPerformanceBatch(raw, operations);
            if (!batch.ok) return batch;
            if (batch.value.contexts.some(context => context.appId !== current.appId || context.sourceId !== current.sourceId
              || context.measurementVersion !== current.measurementVersion || context.mode !== current.mode)) {
              return { ok: false, error: invalidPerformanceRecord("batch", "context", "definition-mismatch") };
            }
            return active.accept(batch.value);
          },
          report: () => active.report(), clear: () => active.clear(),
        };
        handler = createFrontendPerformanceHttpHandler({ collector: scoped,
          allowedOrigins: [origin, `http://localhost:${address.port}`], getSource });
      }
      if (!handler(request, response)) next();
    } });
  }
  function close(): void {
    generation += 1; source = null; pendingSource = null;
    if (refreshTimer !== undefined) clearTimeout(refreshTimer);
    if (onChange && dev) dev.watcher.off("all", onChange);
    clearCollector(); dev = undefined;
  }
  return {
    name: frontendPerformancePluginName, enforce: "post",
    api: { attachCollector, getInputManifest: () => snapshot },
    configResolved(value) {
      config = value;
      if (!initialCollector.ok) config.logger.warn("Frontend performance collector configuration is unavailable.");
    },
    async configureServer(server) {
      dev = server; restartRequired = false;
      server.watcher.add(frontendPerformanceInputRoots.map(path => resolve(selected.repositoryRoot, path)));
      onChange = (event, path) => {
        if (["add", "change", "unlink"].includes(event) && isFrontendInput(path, selected.repositoryRoot)) invalidate(path);
      };
      server.watcher.on("all", onChange);
      const before = generation; const initial = freeze();
      source = before === generation ? initial : null;
      attach(server, () => source);
    },
    handleHotUpdate(context) {
      if (isFrontendInput(context.file, selected.repositoryRoot)) { invalidate(context.file); return []; }
    },
    transformIndexHtml: {
      order: "pre",
      handler() {
        // A new document can activate the prepared snapshot. Existing tabs retain their old contexts.
        if (!restartRequired && pendingSource) { source = pendingSource; pendingSource = null; }
        // Bind development observations to this document, not a later context response.
        // Built output identity includes HTML, so it cannot be embedded in its own bytes.
        if (config.command === "serve" && source?.mode === "development") {
          return [{ tag: "meta", attrs: { name: "kanbien-frontend-performance-source", content: JSON.stringify(source) }, injectTo: "head" }];
        }
      },
    },
    configurePreviewServer(server) {
      const outputRoot = resolve(config.root, config.build.outDir);
      let originalSidecar: Buffer | null = null;
      try { originalSidecar = readFileSync(resolve(outputRoot, frontendPerformanceSidecar)); } catch { /* No verified build metadata. */ }
      const verifiedSource=()=>{
        try {
          if (!originalSidecar || !originalSidecar.equals(readFileSync(resolve(outputRoot, frontendPerformanceSidecar)))) return null;
          const checked = readFrontendBuildSource(outputRoot, selected);
          return checked.ok ? checked.value : null;
        } catch { return null; }
      };
      attach(server,verifiedSource);
      const serveVerifiedHtml=(request:IncomingMessage,response:ServerResponse,next:()=>void)=>{
        const path=(request.url??'').split('?')[0]!;
        if(request.method!=='GET'||path.startsWith('/__performance/')||path.startsWith('/authoring/')||path.startsWith('/designs/')||/\.[a-z0-9]+$/i.test(path)){next();return;}
        const current=verifiedSource();if(!current){next();return;}
        try{
          const html=readFileSync(resolve(outputRoot,'index.html'),'utf8');
          const content=JSON.stringify(current).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
          response.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'});
          const tag='<meta name="kanbien-frontend-performance-source" content="'+content+'">';
          const served=/<head(?:\s[^>]*)?>/i.test(html)?html.replace(/<head(?:\s[^>]*)?>/i,head=>head+tag)
            :/<html(?:\s[^>]*)?>/i.test(html)?html.replace(/<html(?:\s[^>]*)?>/i,element=>element+'<head>'+tag+'</head>'):'<head>'+tag+'</head>'+html;
          response.end(served);
        }catch{next();}
      };
      // Install after Vite has added CORS, before static/fallback HTML serving.
      return ()=>{
        const stack=server.middlewares.stack;
        const cors=stack.findIndex(layer=>typeof layer.handle==='function'&&layer.handle.name==='corsMiddleware');
        stack.splice(cors+1,0,{route:'',handle:serveVerifiedHtml});
      };
    },
    buildStart() {
      if (config.command === "build") {
        const captured = collectFrontendInputSnapshot(selected.repositoryRoot);
        snapshot = captured.ok ? captured.value : null;
      }
    },
    generateBundle: {
      order: "post",
      handler(_output, bundle) {
        if (!snapshot) { config.logger.warn("Frontend performance build identity is unavailable."); return; }
        const outputs = new Map<string, FrontendInput>();
        if (config.publicDir && existsSync(config.publicDir)) {
          for (const file of readFrontendOutputFiles(config.publicDir)) outputs.set(file.path, file);
        }
        for (const file of Object.values(bundle)) {
          const bytes = file.type === "chunk" ? Buffer.from(file.code) : typeof file.source === "string" ? Buffer.from(file.source) : file.source;
          outputs.set(file.fileName, { path: file.fileName, bytes });
        }
        const sidecar = serializeFrontendBuildSource({ appId: selected.appId,
          measurementVersion: selected.measurementVersion, inputDigest: snapshot.inputDigest, outputs: [...outputs.values()] });
        if (!sidecar.ok) { config.logger.warn("Frontend performance build identity is unavailable."); return; }
        this.emitFile({ type: "asset", fileName: frontendPerformanceSidecar, source: sidecar.value });
      },
    },
    closeServer: close, closePreviewServer: close,
  };
}

/** Both local servers share one collector only when the host supplies real definitions. */
export function connectFrontendPerformanceHosts(hosts: readonly ViteDevServer[], options?: FrontendPerformanceCollectorOptions): PerformanceResult<() => void> {
  const plugins = hosts.map(host => host.config.plugins.find(entry => entry.name === frontendPerformancePluginName) as Plugin<FrontendPerformancePluginApi> | undefined);
  if (plugins.some(plugin => !plugin?.api)) return { ok: false, error: unavailablePerformanceRecord("operations", "setup", "not-active") };
  const created = options === undefined ? null : createFrontendPerformanceCollector(options);
  if (created !== null && !created.ok) return created;
  const collector = created?.ok ? created.value : null;
  for (const plugin of plugins) {
    const connected = plugin!.api!.attachCollector(collector);
    if (!connected.ok) {
      for (const current of plugins) current!.api!.attachCollector(null);
      return connected;
    }
  }
  return { ok: true, value: () => collector?.clear() };
}
