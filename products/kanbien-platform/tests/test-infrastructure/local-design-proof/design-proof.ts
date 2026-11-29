import {readFileSync} from 'node:fs';
import {randomBytes} from 'node:crypto';
import {isAbsolute} from 'node:path';
import {Pool} from 'pg';
import {createPostgreSqlFixture} from '@kanbien/platform-testing/postgresql-fixture';
import {createPlatformTestMountDeps} from '@kanbien/platform-testing';
import {createPlatformServerShell} from '@kanbien/platform-server';
import {nodePoolAdapter,withPostgreSqlTransaction,createPostgreSqlMigrationRunner,postgreSqlPersistenceConfiguration,postgreSqlMigrationChecksum,type PostgreSqlConnectionPool} from '@kanbien/platform-adapter-aws-persistence-postgresql';
import {relationalDesignAuthoringRepository,relationalDesignSystemRepository,designAuthoringMigrations,designAuthoringPermissions,type DesignRelationalExecutor} from '@kanbien/app-design-system-authoring';
import {designSystemDefinitions} from '@kanbien/product-design-system-catalogue/design-systems';
import {ok} from '@kanbien/core/shared';
import {createKanbienDesignAuthoringApps} from '../../../src/design-authoring';
import {publishedDesignReadPermission} from '@kanbien/platform-designs';
import {resolvePanelOverrides} from '@kanbien/design-system-contracts';
import {validateDesignSettings} from '@kanbien/design-system-contracts/settings';
export type LocalDesignDatabase={readonly host:'127.0.0.1';readonly port:number;readonly database:string;readonly username:string}&(
 {readonly passwordFile:string;readonly socketDirectory?:never}|{readonly socketDirectory:string;readonly passwordFile?:never});

/** Local-only composition: the established disposable fixture, real adapter and public app interfaces. */
export async function createLocalDesignProof(options:{readonly database?:LocalDesignDatabase}={}){
 const owned=options.database?undefined:createPostgreSqlFixture(),fixture=options.database??owned!,schema='design_authoring',token=randomBytes(24).toString('base64url'),consumerToken=randomBytes(24).toString('base64url');
 if(fixture.host!=='127.0.0.1'||!Number.isSafeInteger(fixture.port)||fixture.port<1||fixture.port>65535)throw Error('local.design-database-selection');
 const closeDatabase=()=>owned?.close();
 const socket='socketDirectory' in fixture?fixture.socketDirectory:undefined;
 if(socket!==undefined&&(!isAbsolute(socket)||socket.includes('\0')||fixture.passwordFile!==undefined))throw Error('local.design-database-selection');
 if(socket===undefined&&typeof fixture.passwordFile!=='string')throw Error('local.design-database-selection');
 const password=fixture.passwordFile===undefined?undefined:readFileSync(fixture.passwordFile,'utf8').trim().replace(/^POSTGRES_PASSWORD=/,'');
 const poolFor=()=>nodePoolAdapter(new Pool({host:socket??fixture.host,port:fixture.port,database:fixture.database,user:fixture.username,...(password!==undefined?{password}:{}),ssl:false,max:4,connectionTimeoutMillis:5000}));
 let pool=poolFor();let handle:{port:number;close():Promise<void>}|undefined;
 const configuration=postgreSqlPersistenceConfiguration({host:fixture.host,port:fixture.port,database:fixture.database,schema,runtimeCredentialSecretReference:'arn:aws:secretsmanager:eu-west-1:000000000000:secret:local-design-fixture',maximumPoolSize:4,connectionTimeoutMs:5000,idleTimeoutMs:10000,statementTimeoutMs:5000,tls:{mode:'verify-full',certificateAuthoritySource:'injected'}});
 if(!configuration.ok){await pool.end();closeDatabase();throw new Error('local.design-configuration');}
 const bind=(text:string)=>text.replaceAll('__SCHEMA__','"'+schema+'"');
 const executorFor=(connection:PostgreSqlConnectionPool):DesignRelationalExecutor=>({
  async execute(statement){const result=await connection.query({text:bind(statement.text),values:statement.values});return {rows:result.rows,rowCount:result.rowCount};},
  async transaction(operation){const result=await withPostgreSqlTransaction({pool:connection},async client=>ok(await operation({async execute(statement){const result=await client.query({text:bind(statement.text),values:statement.values});return {rows:result.rows,rowCount:result.rowCount};}})));if(!result.ok)throw result.error;return result.value;},
 });
 async function start(port=0){
  const repository=relationalDesignAuthoringRepository(executorFor(pool));
  const designSystems={repository:relationalDesignSystemRepository(executorFor(pool)),definitions:designSystemDefinitions};
  const apps=createKanbienDesignAuthoringApps({repository,designSystems,clock:{now:()=>new Date()},targetsFor:actor=>actor.id==='local-design-author'?['catalogue','app.entity-smoke']:[],authorize:actor=>actor.id==='local-design-author'});
  const permissions=[...Object.values(designAuthoringPermissions),publishedDesignReadPermission],deps=createPlatformTestMountDeps();
  const built=await createPlatformServerShell({apps,deps,auth:{grantedPermissions:()=>permissions,async authenticate(request){const editor=request.headers?.authorization==='Bearer '+token,consumer=request.headers?.authorization==='Bearer '+consumerToken;return editor||consumer?{authenticated:true,permissions:editor?permissions:[publishedDesignReadPermission],principalId:editor?'local-design-author':'local-design-consumer',principalType:'user',subject:editor?'local-design-author':'local-design-consumer'}:{authenticated:false,permissions:[]};}}});
  if(!built.ok)throw built.error;handle=await built.value.listen({host:'127.0.0.1',port});return {repository,server:built.value};
 }
 try{
  const migrations=designAuthoringMigrations.map(m=>{const statements=m.statements.map(s=>({text:bind(s.text)}));return {id:m.id,statements,checksum:postgreSqlMigrationChecksum(statements)};});
  const applied=await createPostgreSqlMigrationRunner(configuration.value,{pool},'local-design-proof').apply({schema,migrations});if(!applied.ok)throw applied.error;
  // Explicit compatibility adoption for this local product's former panel demo.
  // Legacy rows/publications remain unchanged. Ambiguous sources never win silently.
  const systems=relationalDesignSystemRepository(executorFor(pool));
  for(const definition of designSystemDefinitions){if(!('settings' in definition)||!definition.settings||await systems.load(definition.id))continue;
   const legacy=await pool.query({text:'SELECT settings FROM design_authoring.design_configuration WHERE design_id=$1',values:[definition.id]});
   if(!legacy.rows.length)continue;const policies=legacy.rows.map(r=>resolvePanelOverrides(r.settings));
   if(new Set(policies.map(p=>JSON.stringify(p))).size!==1)throw Error('local.legacy-design-conflict');
   const settings=validateDesignSettings({...definition.settings,surfaces:{...definition.settings.surfaces,panel:policies[0]}});
   if(!await systems.save({designSystemId:definition.id,expectedRevision:0,settings},'local-design-author',new Date().toISOString()))throw Error('local.legacy-design-conflict');
  }
  let current=await start();
  return {get port(){return handle!.port;},token,consumerToken,fixture,configuration:configuration.value,get repository(){return current.repository;},get pool(){return pool;},get server(){return current.server;},
   async restart(){const port=handle!.port;await handle!.close();await pool.end();pool=poolFor();current=await start(port);},
   async close(){try{await handle?.close();}finally{try{await pool.end();}finally{closeDatabase();}}},
  };
 }catch(cause){try{await handle?.close();await pool.end();}finally{closeDatabase();}throw cause;}
}
