import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {EntitySmokeFrontend} from '@kanbien/app-entity-smoke-frontend/browser';
import '@kanbien/product-kanbien-platform-design/fonts.css';
import '@kanbien/design-system/styles.css';
import {consumerPerformance} from './performance';
// Local product composition may select a different published version for proof.
const params=new URLSearchParams(location.search),selection={designSystemId:params.get('designSystem')??'design-one',version:Number(params.get('version')??1)};
const root=document.getElementById('root');if(!root)throw new Error('entity-smoke.root-missing');
const recording=consumerPerformance();
if(import.meta.hot)import.meta.hot.dispose(()=>recording.dispose());
createRoot(root).render(<StrictMode><EntitySmokeFrontend selection={selection} onReady={recording.onReady} onError={recording.onError}/></StrictMode>);
