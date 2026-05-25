import { ProcessRegistry } from './process.registry';
import { ProcessExecutor } from './process.executor';
import { ExecutorOptions } from './types';
export declare class RuntimeMonitor {
    private registry;
    private executor;
    private optionsMap;
    private restartAttempts;
    private intervalId;
    private memoryLimitMb;
    constructor(registry: ProcessRegistry, executor: ProcessExecutor);
    /**
     * Starts the background health check worker.
     */
    start(intervalMs?: number): void;
    /**
     * Stops the background health check worker.
     */
    stop(): void;
    /**
     * Registers a running workspace config for health tracking and crash recovery.
     */
    register(appId: string, options: ExecutorOptions): void;
    /**
     * Removes a workspace from tracking.
     */
    deregister(appId: string): void;
    /**
     * Evaluates runtime metrics and schedules reboots for unresponsive/crashed applications.
     */
    private checkHealth;
    /**
     * Connects to local port to verify HTTP services are responsive.
     */
    private pollPort;
    /**
     * Calculates memory utilization of spawned server processes.
     */
    private getProcessMemoryUsage;
    /**
     * Spawns reboots with exponential backoff on crash detection.
     */
    private handleCrash;
}
export default RuntimeMonitor;
//# sourceMappingURL=runtime.monitor.d.ts.map