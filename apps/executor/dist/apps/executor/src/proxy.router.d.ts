import { ProcessRegistry } from './process.registry';
import { WorkspaceManager } from './workspace.manager';
import { Executor } from './executor.interface';
export declare class ProxyRouter {
    private registry;
    private workspaceManager;
    private executor;
    private port;
    private proxy;
    private server;
    private wakingApps;
    constructor(registry: ProcessRegistry, workspaceManager: WorkspaceManager, executor: Executor, port?: number);
    /**
     * Starts the proxy router listening on the port.
     */
    start(): void;
    /**
     * Stops the proxy server.
     */
    stop(): void;
    /**
     * Request dispatcher.
     */
    private handleRequest;
    /**
     * Spawns a sleeping app runner back to life.
     */
    private triggerColdStart;
    /**
     * Premium UI indicating the application container is warming up.
     */
    private sendWakingUpPage;
    /**
     * Dynamic error screen.
     */
    private sendErrorPage;
}
export default ProxyRouter;
//# sourceMappingURL=proxy.router.d.ts.map