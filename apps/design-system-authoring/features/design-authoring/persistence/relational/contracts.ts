/** Provider-neutral application repository seam. Composition supplies the existing PostgreSQL transaction facility. */
export interface DesignStatement {readonly text:string;readonly values:readonly unknown[]}
export interface DesignQueryExecutor {execute(statement:DesignStatement):Promise<{readonly rows:readonly Readonly<Record<string,unknown>>[];readonly rowCount:number|null}>}
export interface DesignRelationalExecutor extends DesignQueryExecutor {transaction<T>(operation:(executor:DesignQueryExecutor)=>Promise<T>):Promise<T>}
