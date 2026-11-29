import type {HTMLAttributes} from "react";
export type LayoutRegionProps=Omit<HTMLAttributes<HTMLElement>,"style">&{readonly region:string;readonly as?:"div"|"section"|"header"|"aside"};
