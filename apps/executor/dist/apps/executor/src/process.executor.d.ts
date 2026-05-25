import { Executor } from './executor.interface';
import { ExecutorOptions } from './types';
import { ProcessRegistry } from './process.registry';
import { WorkspaceManager } from './workspace.manager';
export declare class ProcessExecutor implements Executor {
    private registry;
    private workspaceManager;
    constructor(registry: ProcessRegistry, workspaceManager: WorkspaceManager);
    /**
     * Helper to execute a command asynchronously while streaming output.
     */
    private runCommand;
    /**
     * Builds the application inside the workspace.
     */
    build(options: ExecutorOptions): Promise<boolean>;
    /**
     * Spawns the Next.js production runner process.
     */
    start(options: ExecutorOptions): Promise<void>;
    /**
     * Stops the execution of a running workspace.
     */
    stop(appId: string): Promise<void>;
    /**
     * Checks if process is alive in registry.
     */
    isAlive(appId: string): Promise<boolean>;
    /**
     * Polls the port using http requests to verify next start has fully booted.
     */
    private pollServerListening;
}
export default ProcessExecutor;
//# sourceMappingURL=process.executor.d.ts.map