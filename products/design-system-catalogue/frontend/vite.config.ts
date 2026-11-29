import {defineConfig} from "vite";
import react from "@vitejs/plugin-react";
import {fileURLToPath} from "node:url";
import {createFrontendPerformancePlugin} from "@kanbien/product-kanbien-platform-frontend/frontend-performance-plugin";
import {createFrontendPerformanceCollector} from "@kanbien/platform-observability";
import {cataloguePerformanceOperations} from "@kanbien/design-system-authoring-frontend/performance/operations";
const target=process.env.DESIGN_LOCAL_API_ORIGIN;
if(target&&!/^http:\/\/127\.0\.0\.1:\d{1,5}$/.test(target))throw new Error('local.design-api-origin');
const token=process.env.DESIGN_LOCAL_PROOF_TOKEN;
// Exploratory recording only: no invented scenario coverage or accepted baseline.
const collection=createFrontendPerformanceCollector({operations:cataloguePerformanceOperations,requiredOperations:[],now:Date.now});
if(!collection.ok)console.warn('Catalogue performance collection unavailable.',collection.error.diagnosticRecord);
export default defineConfig({root:fileURLToPath(new URL(".",import.meta.url)),plugins:[react(),createFrontendPerformancePlugin({appId:"design-system-authoring",measurementVersion:"frontend-performance-v1",repositoryRoot:fileURLToPath(new URL("../../..",import.meta.url)),...(collection.ok?{collector:collection.value}:{})})],server:{host:"127.0.0.1",port:5185,...(target?{proxy:{'/authoring':{target,headers:token?{authorization:'Bearer '+token}:{}},'/designs':{target,headers:token?{authorization:'Bearer '+token}:{}}}}:{})},preview:{host:"127.0.0.1"},build:{outDir:"dist",manifest:true}});
