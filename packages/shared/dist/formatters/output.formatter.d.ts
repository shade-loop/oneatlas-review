/**
 * Standardized formatter for AI outputs across the pipeline.
 * Ensures data is cleaned, valid JSON before it hits the validation orchestrator.
 */
export declare class OutputFormatter {
    /**
     * Sanitizes raw LLM output strings into clean, parseable JSON strings.
     */
    static format(rawContent: string): string;
}
//# sourceMappingURL=output.formatter.d.ts.map