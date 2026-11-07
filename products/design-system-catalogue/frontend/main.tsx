import {StrictMode} from "react";
import {createRoot} from "react-dom/client";
import {App} from "@kanbien/design-system-preview/browser";
import {DesignRegistryProvider} from "@kanbien/design-system";
import {designRegistry} from "../design/registry";
import "@kanbien/design-catalogue/styles.css";
import "@kanbien/design-system-preview/inspection.css";
const root=document.getElementById("root");if(!root)throw new Error("catalogue.root-missing");
createRoot(root).render(<StrictMode><DesignRegistryProvider registry={designRegistry}><App/></DesignRegistryProvider></StrictMode>);
