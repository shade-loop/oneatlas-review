export interface IntelligenceSpan {
    id: string;
    tokensIn: number;
    tokensOut: number;
    latencyMs: number;
    success: boolean;
    retries: number;
    model: string;
}
/**
 * Singleton tracer to aggregate metrics across a single pipeline request.
 * In a real-world multi-user environment, this would be tied to a RequestID/AsyncLocalStorage.
 * For this local build, we use a simple stateful tracer.
 */
declare class IntelligenceTracer {
    private spans;
    private securityTriggers;
    reset(): void;
    recordSpan(span: IntelligenceSpan): void;
    recordSecurityTrigger(guardName: string): void;
    getSummary(): {
        totalTokens: number;
        breakdown: {
            tokensIn: number;
            tokensOut: number;
        };
        totalLatencyMs: number;
        totalRetries: number;
        spanCount: number;
        securityTriggers: string[];
        spans: {
            id: string;
            model: string;
            latency: number;
            success: boolean;
        }[];
    };
    emitTrace(): void;
}
export declare const tracer: IntelligenceTracer;
export {};
//# sourceMappingURL=intelligence-trace.d.ts.map