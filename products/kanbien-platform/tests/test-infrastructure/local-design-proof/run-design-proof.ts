import {createServer} from 'vite';
import {resolve} from 'node:path';
import {createLocalDesignProof} from './design-proof';
async function main(){
 let proof:Awaited<ReturnType<typeof createLocalDesignProof>>|undefined;
 let author:Awaited<ReturnType<typeof createServer>>|undefined,consumer:typeof author;
 let closing=false;
 async function close(){
  if(closing)return;closing=true;
  const pages=await Promise.allSettled([author?.close(),consumer?.close()]);
  try{await proof?.close();}catch{console.error('Local design database cleanup failed.');process.exitCode=1;}
  if(pages.some(result=>result.status==='rejected')){console.error('Local design frontend cleanup failed.');process.exitCode=1;}
 }
 try{
  proof=await createLocalDesignProof();
  process.env.DESIGN_LOCAL_API_ORIGIN='http://127.0.0.1:'+proof.port;
  process.env.DESIGN_LOCAL_PROOF_TOKEN=proof.token;
  process.env.DESIGN_LOCAL_CONSUMER_TOKEN=proof.consumerToken;
  author=await createServer({configFile:resolve('products/design-system-catalogue/frontend/vite.config.ts'),server:{port:5190}});
  consumer=await createServer({configFile:resolve('products/kanbien-platform/frontend/vite.config.ts'),server:{port:5192}});
  await author.listen();await consumer.listen();
  console.log('Authoring frontend:');author.printUrls();console.log('Entity-smoke consumer:');consumer.printUrls();
  console.log('Local-only PostgreSQL fixture. Publish app.entity-smoke / design-one, then open the consumer. Ctrl+C stops the servers and removes this disposable database.');
  process.once('SIGINT',()=>void close());process.once('SIGTERM',()=>void close());
 }catch{console.error('Local design proof startup failed; no retry was attempted.');process.exitCode=1;await close();}
}
void main();
