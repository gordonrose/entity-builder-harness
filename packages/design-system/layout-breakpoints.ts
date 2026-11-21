/** Single viewport breakpoint map shared by responsive props and semantic spacing. */
export const layoutBreakpoints=Object.freeze({initial:0,xs:40,sm:48,md:64,lg:80,xl:96,xxl:128});
export type LayoutBreakpoint=keyof typeof layoutBreakpoints;
export type Responsive<T>=T|Readonly<{initial:T}&Partial<Record<Exclude<LayoutBreakpoint,'initial'>,T>>>;
