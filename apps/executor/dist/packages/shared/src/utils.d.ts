/**
 * Convert any string to a URL-safe slug.
 * "My CRM App" → "my-crm-app"
 */
export declare function toSlug(input: string): string;
/**
 * Check if a slug is valid and not reserved.
 */
export declare function isValidSlug(slug: string): boolean;
/**
 * Check if a subdomain is valid.
 */
export declare function isValidSubdomain(subdomain: string): boolean;
/**
 * Build the full app URL for a deployed project.
 * "crm-acme" → "https://crm-acme.oneatlas.app"
 */
export declare function buildAppUrl(subdomain: string, domain?: string): string;
/**
 * Truncate a string to maxLength with ellipsis.
 */
export declare function truncate(str: string, maxLength: number): string;
/**
 * Capitalize first letter only.
 */
export declare function capitalize(str: string): string;
/**
 * Remove undefined/null keys from an object (useful for Prisma updates).
 */
export declare function stripNullish<T extends Record<string, unknown>>(obj: T): Partial<T>;
/**
 * Pick specific keys from an object.
 */
export declare function pick<T extends object, K extends keyof T>(obj: T, keys: K[]): Pick<T, K>;
/**
 * Omit specific keys from an object.
 */
export declare function omit<T extends object, K extends keyof T>(obj: T, keys: K[]): Omit<T, K>;
/**
 * Format a date as "Jan 14, 2026".
 */
export declare function formatDate(date: Date | string): string;
/**
 * Format as "2h 34m ago" etc.
 */
export declare function timeAgo(date: Date | string): string;
/**
 * Sleep for ms milliseconds.
 */
export declare function sleep(ms: number): Promise<void>;
/**
 * Retry an async function up to maxAttempts times with exponential backoff.
 */
export declare function withRetry<T>(fn: () => Promise<T>, maxAttempts?: number, baseDelayMs?: number): Promise<T>;
/**
 * Generate a secure random token (e.g. for API keys, webhook secrets).
 * Returns a hex string of length `bytes * 2`.
 */
export declare function generateToken(bytes?: number): string;
/**
 * Generate an API key with a prefix. "oa_live_abc123..."
 */
export declare function generateApiKey(env?: "live" | "test"): {
    key: string;
    prefix: string;
};
/**
 * SHA-256 hash a string (for API key storage).
 * Works in both Node.js and edge runtime.
 */
export declare function sha256(input: string): Promise<string>;
//# sourceMappingURL=utils.d.ts.map