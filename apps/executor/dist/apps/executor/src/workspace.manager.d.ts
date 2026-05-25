import { GeneratedFile } from '@oneatlas/shared';
import { RuntimeMetadata } from './types';
export declare class WorkspaceManager {
    private baseDir;
    private templateDir;
    private workspacesDir;
    constructor();
    /**
     * Warm up base template node_modules if not already cached.
     */
    ensureBaseTemplateWarmed(): void;
    /**
     * Provision a workspace for a generated application.
     */
    provisionWorkspace(appId: string, generationId: string, files: GeneratedFile[], dbSchema: string): {
        workspacePath: string;
        metadataPath: string;
    };
    resetToGoldenTemplate(workspacePath: string): void;
    /**
     * Reads the current runtime metadata file for a workspace.
     */
    readMetadata(workspacePath: string): RuntimeMetadata | null;
    /**
     * Updates the runtime metadata file for a workspace.
     */
    updateMetadata(workspacePath: string, updates: Partial<RuntimeMetadata>): void;
}
//# sourceMappingURL=workspace.manager.d.ts.map