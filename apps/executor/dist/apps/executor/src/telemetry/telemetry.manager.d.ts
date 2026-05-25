import { prisma as _prisma } from '@oneatlas/db';
type PrismaClientType = typeof _prisma;
export interface TelemetrySuccess {
    buildDurationMs: number;
    startupTimeMs?: number;
    repairCount?: number;
    previewUptimeSec?: number;
    memoryUsageMb?: number;
    crashCount?: number;
    repairedErrors?: any;
}
/**
 * TelemetryManager — aggregates and persists deployment lifecycle metrics.
 * Writes are done once at completion/failure to minimise DB write noise.
 */
export declare class TelemetryManager {
    private prisma;
    constructor(prisma: PrismaClientType);
    /**
     * Records telemetry for a successfully deployed application.
     */
    recordSuccess(deploymentId: string, data: TelemetrySuccess): Promise<void>;
    /**
     * Records telemetry when a deployment ultimately fails.
     * @param failureCategory - High-level error category: 'BUILD', 'RUNTIME', 'PRISMA', etc.
     * @param logBuffer       - The raw build log text for post-mortem analysis.
     */
    recordFailure(deploymentId: string, failureCategory: string, logBuffer: string): Promise<void>;
    /**
     * Increments crash counter for a running deployment (called by RuntimeMonitor on crash recovery).
     */
    incrementCrashCount(deploymentId: string): Promise<void>;
    /**
     * Updates the repair count for a deployment (called after each successful repair iteration).
     */
    incrementRepairCount(deploymentId: string): Promise<void>;
}
export default TelemetryManager;
//# sourceMappingURL=telemetry.manager.d.ts.map