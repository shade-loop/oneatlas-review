export type ErrorCategory = 'import' | 'dependency' | 'prisma' | 'jsx' | 'typescript' | 'tailwind' | 'router' | 'env' | 'unknown';
export interface Diagnostic {
    category: ErrorCategory;
    severity: 'fatal' | 'warning';
    file?: string;
    line?: number;
    column?: number;
    message: string;
    suggestedRepair?: string;
}
export declare class ErrorClassifier {
    /**
     * Parses compilation output logs and extracts structured diagnostics.
     */
    classify(logs: string): Diagnostic[];
}
export default ErrorClassifier;
//# sourceMappingURL=error.classifier.d.ts.map