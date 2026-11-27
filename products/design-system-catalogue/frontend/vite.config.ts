import {defineConfig} from "vite";
import react from "@vitejs/plugin-react";
import {fileURLToPath} from "node:url";
const target=process.env.DESIGN_LOCAL_API_ORIGIN;
if(target&&!/^http:\/\/127\.0\.0\.1:\d{1,5}$/.test(target))throw new Error('local.design-api-origin');
const token=process.env.DESIGN_LOCAL_PROOF_TOKEN;
export default defineConfig({root:fileURLToPath(new URL(".",import.meta.url)),plugins:[react()],server:{host:"127.0.0.1",port:5185,...(target?{proxy:{'/authoring':{target,headers:token?{authorization:'Bearer '+token}:{}},'/designs':{target,headers:token?{authorization:'Bearer '+token}:{}}}}:{})},build:{outDir:"dist"}});
