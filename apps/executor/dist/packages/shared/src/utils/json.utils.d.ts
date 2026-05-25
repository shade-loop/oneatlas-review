/**
 * Utility functions for robust JSON parsing and handling.
 * Specifically handles the common "markdown-wrapped" JSON issue from LLMs.
 */
export declare class JsonUtils {
    /**
     * Cleans a string that potentially contains markdown code blocks
     * and returns only the content inside the first JSON block.
     */
    static cleanMarkdown(content: string): string;
    /**
     * Deeply repairs truncated JSON by closing dangling braces/brackets.
     * Essential for recovering partial semantic state from cut-off provider outputs.
     */
    static tryRepairTruncated(content: string): string;
    /**
     * Safe JSON parse that handles errors gracefully.
     * Now with aggressive truncated recovery.
     */
    static safeParse<T>(content: string): T | null;
}
//# sourceMappingURL=json.utils.d.ts.map