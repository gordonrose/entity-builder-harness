import {readFileSync,statSync} from 'node:fs';
import {homedir} from 'node:os';
import {dirname,isAbsolute,resolve} from 'node:path';
import type {LocalDesignDatabase} from './design-proof';

const messages={
 arguments:'Local design startup arguments are invalid. Choose a database configuration or explicit --disposable, and distinct valid preview ports.',
 missing:'Persistent database configuration is missing. Follow the local guide to configure an existing database; use --disposable only for temporary proof.',
 read:'Local database configuration could not be read. Check the connection file and permissions; no database was started.',
 invalid:'Local database configuration is invalid. Supply loopback host, port, database, username, and exactly one socketDirectory or passwordFile; no database was started.',
} as const;
export class LocalDesignStartupError extends Error {
 constructor(readonly reason:keyof typeof messages){super(messages[reason]);this.name='LocalDesignStartupError';}
}
export interface LocalDesignOptions {
 readonly built?:boolean;
 readonly database?:LocalDesignDatabase;
 readonly mode:'persistent'|'disposable';
 readonly authorPort:number;
 readonly consumerPort:number;
}
export const localDesignUsage='Usage: npm run design:local -- [--database-config /absolute/database.json | --disposable] [--author-port 5194] [--consumer-port 5196]; use design:local:dev for source editing.';

/** Connection selection only: never creates a database, changes credentials or falls back. */
export function loadLocalDesignOptions(args:readonly string[],defaultFile=resolve(homedir(),'.config/kanbien/design-authoring/database.json')):LocalDesignOptions {
 let file:string|undefined,disposable=false,built=false,authorPort=5194,consumerPort=5196;
 const seen=new Set<string>();
 for(let i=0;i<args.length;i++){
  const flag=args[i]!;
  if(seen.has(flag))throw new LocalDesignStartupError('arguments');seen.add(flag);
  if(flag==='--disposable'){disposable=true;continue;}
  if(flag==='--built'){built=true;continue;}
  if(!['--database-config','--author-port','--consumer-port'].includes(flag))throw new LocalDesignStartupError('arguments');
  const value=args[++i];if(!value||value.startsWith('--'))throw new LocalDesignStartupError('arguments');
  if(flag==='--database-config'){file=resolve(value);continue;}
  if(!/^\d+$/.test(value)||Number(value)<1||Number(value)>65535)throw new LocalDesignStartupError('arguments');
  if(flag==='--author-port')authorPort=Number(value);else consumerPort=Number(value);
 }
 if((disposable&&file)||authorPort===consumerPort)throw new LocalDesignStartupError('arguments');
 if(disposable)return {mode:'disposable',authorPort,consumerPort,...(built?{built:true}:{})};
 const configFile=file??defaultFile;let text:string;
 try{
  const stat=statSync(configFile);if(!stat.isFile()||stat.size>16384)throw new LocalDesignStartupError('invalid');
  text=readFileSync(configFile,'utf8');
 }catch(cause){
  if(cause instanceof LocalDesignStartupError)throw cause;
  throw new LocalDesignStartupError(cause&&typeof cause==='object'&&'code' in cause&&cause.code==='ENOENT'?'missing':'read');
 }
 let value:unknown;try{value=JSON.parse(text);}catch{throw new LocalDesignStartupError('invalid');}
 const invalid=()=>{throw new LocalDesignStartupError('invalid');};
 if(!value||typeof value!=='object'||Array.isArray(value))invalid();
 const input=value as Record<string,unknown>;
 if(Object.keys(input).some(key=>!['host','port','database','username','socketDirectory','passwordFile'].includes(key)))invalid();
 if(input.host!=='127.0.0.1'||!Number.isSafeInteger(input.port)||(input.port as number)<1||(input.port as number)>65535)invalid();
 for(const key of ['database','username'])if(typeof input[key]!=='string'||!/^[_a-z][_a-z0-9]{0,62}$/.test(input[key] as string))invalid();
 const socket=input.socketDirectory,password=input.passwordFile;
 const pathValue=(v:unknown):v is string=>typeof v==='string'&&v.length>0&&v.trim()===v&&!v.includes('\0');
 if((socket===undefined)===(password===undefined))invalid();
 if(socket!==undefined&&(!pathValue(socket)||!isAbsolute(socket)))invalid();
 if(password!==undefined&&!pathValue(password))invalid();
 const database:LocalDesignDatabase={host:'127.0.0.1',port:input.port as number,database:input.database as string,username:input.username as string,
  ...(socket!==undefined?{socketDirectory:socket as string}:{passwordFile:resolve(dirname(configFile),password as string)})};
 return {mode:'persistent',database,authorPort,consumerPort,...(built?{built:true}:{})};
}
