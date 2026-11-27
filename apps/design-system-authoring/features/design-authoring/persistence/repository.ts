import type {ConfigurationKey,DesignConfiguration,SaveConfiguration,PublishConfiguration,PublishedDesign,DesignSelection} from '../contract/types';
export interface DesignAuthoringRepository {
 load(key:ConfigurationKey):Promise<DesignConfiguration|null>;
 save(input:SaveConfiguration,actor:string,at:string):Promise<DesignConfiguration|null>;
 publish(input:PublishConfiguration,actor:string,at:string):Promise<PublishedDesign|null>;
 readPublished(selection:DesignSelection):Promise<PublishedDesign|null>;
}
