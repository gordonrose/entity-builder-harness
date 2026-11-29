import type {ShellLayoutPolicy} from "@kanbien/design-system";
export interface ShellTemplate {
  readonly id:string;readonly version:1|2|3|4;readonly label:string;readonly description:string;
  readonly parameters:readonly ("bars"|"sides"|"mainMinimum"|"sideMinimum"|"panelOrder")[];
  readonly policy:ShellLayoutPolicy;
}
