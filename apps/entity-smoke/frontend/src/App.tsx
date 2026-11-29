import {useState,useRef} from 'react';
import {PublishedDesignSystemRoot,type PublishedDesignSystemRootProps} from '@kanbien/platform-designs-browser';
import {Button,Heading,SidePanelLayout,Text} from '@kanbien/design-system';
import type {DesignSystemSelection} from '@kanbien/design-system-contracts/design-system';
import {entitySmokeDesignSelection} from './design-selection';
import {NavigationSurfaceConsumer} from './NavigationSurfaceConsumer';
export function EntitySmokeFrontend({selection=entitySmokeDesignSelection,onReady,onError}:{readonly selection?:DesignSystemSelection}&Pick<PublishedDesignSystemRootProps,'onReady'|'onError'>){
 const [open,setOpen]=useState(true),trigger=useRef<HTMLButtonElement>(null);
 return <PublishedDesignSystemRoot selection={selection} {...(onReady?{onReady}:{})} {...(onError?{onError}:{})}><main><Heading level={1}>Entity smoke — published design consumer</Heading><Text>This page reads published settings. It does not read authoring drafts.</Text>
  <SidePanelLayout open={open} onOpenChange={setOpen} title="Entity details" triggerRef={trigger} panel={<><Text>Example entity: readiness check</Text><Text>Status: active</Text></>}>
   <Heading level={2}>Entity workspace</Heading><Text>The app supplies this content and open state. Shared platform and design-system code apply the selected panel settings.</Text><Button ref={trigger} onClick={()=>setOpen(true)}>Open entity details</Button>
  </SidePanelLayout>
  <NavigationSurfaceConsumer/>
 </main></PublishedDesignSystemRoot>;
}
