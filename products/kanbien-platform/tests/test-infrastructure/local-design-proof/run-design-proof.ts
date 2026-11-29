import {createServer,preview} from 'vite';
import {resolve} from 'node:path';
import {createLocalDesignProof} from './design-proof';
import {loadLocalDesignOptions,LocalDesignStartupError,localDesignUsage} from './local-design-options';
async function main(){
 if(process.argv.slice(2).length===1&&process.argv[2]==='--help'){console.log(localDesignUsage);return;}
 let proof:Awaited<ReturnType<typeof createLocalDesignProof>>|undefined;
 let author:Pick<Awaited<ReturnType<typeof createServer>>,'close'|'printUrls'>|undefined,consumer:typeof author;
 let closing=false;
 async function close(){
  if(closing)return;closing=true;
  const pages=await Promise.allSettled([author?.close(),consumer?.close()]);
  try{await proof?.close();}catch{console.error('Local design database cleanup failed.');process.exitCode=1;}
  if(pages.some(result=>result.status==='rejected')){console.error('Local design frontend cleanup failed.');process.exitCode=1;}
 }
 let stage='configuration';
 try{
  const options=loadLocalDesignOptions(process.argv.slice(2));
  stage='API/database';
  proof=await createLocalDesignProof(options.database?{database:options.database}:{});
  process.env.DESIGN_LOCAL_API_ORIGIN='http://127.0.0.1:'+proof.port;
  process.env.DESIGN_LOCAL_PROOF_TOKEN=proof.token;
  process.env.DESIGN_LOCAL_CONSUMER_TOKEN=proof.consumerToken;
  stage='frontend';
  if(options.built){
   author=await preview({configFile:resolve('products/design-system-catalogue/frontend/vite.config.ts'),configLoader:'runner',preview:{host:'127.0.0.1',port:options.authorPort,strictPort:true}});
   consumer=await preview({configFile:resolve('products/kanbien-platform/frontend/vite.config.ts'),configLoader:'runner',preview:{host:'127.0.0.1',port:options.consumerPort,strictPort:true}});
  }else{
   const editor=await createServer({configFile:resolve('products/design-system-catalogue/frontend/vite.config.ts'),configLoader:'runner',server:{port:options.authorPort,strictPort:true}});
   author=editor;await editor.listen();
   const application=await createServer({configFile:resolve('products/kanbien-platform/frontend/vite.config.ts'),configLoader:'runner',server:{port:options.consumerPort,strictPort:true}});
   consumer=application;await application.listen();
  }
  // Each frontend config owns its collector. Do not replace catalogue recording
  // with the consumer's intentionally metadata-only setup.
  console.log('Authoring frontend:');author.printUrls();console.log('Entity-smoke consumer:');consumer.printUrls();
  console.log(options.mode==='persistent'?'Persistent local database connected. Ctrl+C stops the API and frontends; database and saved designs remain.':'DISPOSABLE proof only. Ctrl+C removes this temporary database and its saved designs.');
  process.once('SIGINT',()=>void close());process.once('SIGTERM',()=>void close());
 }catch(cause){console.error(cause instanceof LocalDesignStartupError?cause.message:'Local design '+stage+' startup failed. Inspect the selected connection or occupied preview ports; no retry was attempted.');process.exitCode=1;await close();}
}
void main();
