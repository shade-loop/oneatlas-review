export declare class DbProvisioner {
    /**
     * Helper to build the connection string for a given tenant schema.
     */
    getTenantDbUrl(baseDbUrl: string, schemaName: string): string;
    /**
     * Pre-creates the PostgreSQL schema using raw SQL query and pushes the Prisma schema.
     */
    provision(appId: string, workspacePath: string, dbSchemaName: string, onLog: (source: 'stdout' | 'stderr' | 'system', line: string) => void): Promise<string>;
}
export default DbProvisioner;
//# sourceMappingURL=db.provisioner.d.ts.map