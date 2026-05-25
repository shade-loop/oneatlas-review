"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OutputFormatter = void 0;
const json_utils_1 = require("../utils/json.utils");
/**
 * Standardized formatter for AI outputs across the pipeline.
 * Ensures data is cleaned, valid JSON before it hits the validation orchestrator.
 */
class OutputFormatter {
    /**
     * Sanitizes raw LLM output strings into clean, parseable JSON strings.
     */
    static format(rawContent) {
        if (!rawContent)
            return '';
        // Step 1: Strip markdown wrappers
        const cleaned = json_utils_1.JsonUtils.cleanMarkdown(rawContent);
        // Step 2: Handle edge cases (like trailing commas if needed, or non-printable chars)
        // For now, cleanMarkdown handles 99% of cases.
        return cleaned;
    }
}
exports.OutputFormatter = OutputFormatter;
//# sourceMappingURL=output.formatter.js.map