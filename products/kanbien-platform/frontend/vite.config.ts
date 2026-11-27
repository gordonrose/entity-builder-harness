import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import {fileURLToPath} from 'node:url';
const target=process.env.DESIGN_LOCAL_API_ORIGIN;
const token=process.env.DESIGN_LOCAL_CONSUMER_TOKEN;
if(target&&!/^http:\/\/127\.0\.0\.1:\d{1,5}$/.test(target))throw new Error('local.design-api-origin');
export default defineConfig({root:fileURLToPath(new URL('.',import.meta.url)),plugins:[react()],server:{host:'127.0.0.1',port:5192,...(target?{proxy:{'/designs':{target,headers:token?{authorization:'Bearer '+token}:{}}}}:{})},build:{outDir:'dist'}});
