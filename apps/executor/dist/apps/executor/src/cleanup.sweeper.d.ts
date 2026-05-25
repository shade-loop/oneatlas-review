import { ProcessRegistry } from './process.registry';
import { WorkspaceManager } from './workspace.manager';
export declare class CleanupSweeper {
    private registry;
    private workspaceManager;
    private intervalMs;
    private sweepInterval;
    constructor(registry: ProcessRegistry, workspaceManager: WorkspaceManager, intervalMs?: number);
    /**
     * Starts the sweeper cron.
     */
    start(): void;
    /**
     * Stops the sweeper.
     */
    stop(): void;
    /**
     * Sweeps workspaces and processes to clean up orphans, zombies, and inactive runtimes.
     */
    sweep(): void;
    /**
     * Cross-platform port cleaner.
     */
    private killProcessOnPort;
}
export default CleanupSweeper;
//# sourceMappingURL=cleanup.sweeper.d.ts.map