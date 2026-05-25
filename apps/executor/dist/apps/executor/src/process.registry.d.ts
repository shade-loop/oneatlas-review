import { ChildProcess } from 'node:child_process';
export interface ActiveProcess {
    appId: string;
    generationId: string;
    process: ChildProcess;
    port: number;
    dbSchema: string;
    createdAt: Date;
    lastActiveAt: Date;
    idleTimeoutTimer: NodeJS.Timeout;
    hardLimitTimer: NodeJS.Timeout;
}
export declare class ProcessRegistry {
    private registry;
    private startPort;
    private endPort;
    constructor();
    /**
     * Checks if a local port is free.
     */
    private isPortFree;
    /**
     * Finds a free port in the registry port range.
     */
    allocatePort(): Promise<number>;
    /**
     * Registers a spawned Next.js process.
     */
    register(appId: string, generationId: string, proc: ChildProcess, port: number, dbSchema: string, onIdleTimeout: () => void, onHardLimit: () => void): ActiveProcess;
    /**
     * Records HTTP request activity to reset the idle timeout.
     */
    recordActivity(appId: string, onIdleTimeout: () => void): void;
    /**
     * Terminates an active process.
     */
    kill(appId: string): boolean;
    /**
     * Retreives registry entry.
     */
    get(appId: string): ActiveProcess | undefined;
    /**
     * Retrieves all running apps in the registry.
     */
    getAll(): ActiveProcess[];
    /**
     * Checks if an appId is active in the registry.
     */
    has(appId: string): boolean;
}
export default ProcessRegistry;
//# sourceMappingURL=process.registry.d.ts.map