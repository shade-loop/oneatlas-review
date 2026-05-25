/**
 * Structured logging system for the AI Understanding Layer pipeline.
 * Emits observable, parseable, structured JSON logs compatible with
 * log aggregators like Datadog, Grafana Loki, and AWS CloudWatch.
 */
export type LogLevel = 'DEBUG' | 'INFO' | 'WARN' | 'ERROR';
export interface PipelineLogEntry {
    level: LogLevel;
    module: string;
    event: string;
    message: string;
    timestamp: string;
    durationMs?: number;
    meta?: Record<string, any>;
}
declare class PipelineLogger {
    private enabled;
    constructor();
    private emit;
    info(module: string, event: string, message: string, meta?: Record<string, any>): void;
    warn(module: string, event: string, message: string, meta?: Record<string, any>): void;
    error(module: string, event: string, message: string, meta?: Record<string, any>): void;
    /**
     * Records the latency of any async operation and emits a structured trace.
     */
    trace<T>(module: string, event: string, fn: () => Promise<T>): Promise<T>;
}
export declare const logger: PipelineLogger;
export {};
//# sourceMappingURL=logger.d.ts.map