/**
 * Common shared types for the AI Understanding Layer.
 * Includes confidence scoring interfaces and orchestration metadata.
 */
export interface ConfidenceScore {
    score: number;
    method: 'heuristic' | 'ai' | 'fallback';
    reliable: boolean;
}
export declare const CONFIDENCE_THRESHOLD = 0.65;
export interface PipelineMetrics {
    sessionId?: string;
    latencyMs: number;
    retryCount: number;
    recoveryAttempted: boolean;
    confidence: ConfidenceScore;
    providerUsed: string;
    modelTierUsed: string;
}
//# sourceMappingURL=common.types.d.ts.map