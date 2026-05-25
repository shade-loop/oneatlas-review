"use strict";
// =============================================================================
// packages/shared/src/utils.ts
// Pure utility functions — no external dependencies.
// =============================================================================
Object.defineProperty(exports, "__esModule", { value: true });
exports.toSlug = toSlug;
exports.isValidSlug = isValidSlug;
exports.isValidSubdomain = isValidSubdomain;
exports.buildAppUrl = buildAppUrl;
exports.truncate = truncate;
exports.capitalize = capitalize;
exports.stripNullish = stripNullish;
exports.pick = pick;
exports.omit = omit;
exports.formatDate = formatDate;
exports.timeAgo = timeAgo;
exports.sleep = sleep;
exports.withRetry = withRetry;
exports.generateToken = generateToken;
exports.generateApiKey = generateApiKey;
exports.sha256 = sha256;
const constants_1 = require("./constants");
// ── String utilities ──────────────────────────────────────────────────────────
/**
 * Convert any string to a URL-safe slug.
 * "My CRM App" → "my-crm-app"
 */
function toSlug(input) {
    return input
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-")
        .slice(0, 63);
}
/**
 * Check if a slug is valid and not reserved.
 */
function isValidSlug(slug) {
    if (!constants_1.SLUG_REGEX.test(slug))
        return false;
    if (constants_1.RESERVED_SLUGS.includes(slug))
        return false;
    return slug.length >= 2 && slug.length <= 63;
}
/**
 * Check if a subdomain is valid.
 */
function isValidSubdomain(subdomain) {
    return constants_1.SUBDOMAIN_REGEX.test(subdomain) && subdomain.length <= 63;
}
/**
 * Build the full app URL for a deployed project.
 * "crm-acme" → "https://crm-acme.oneatlas.app"
 */
function buildAppUrl(subdomain, domain = "oneatlas.app") {
    return `https://${subdomain}.${domain}`;
}
/**
 * Truncate a string to maxLength with ellipsis.
 */
function truncate(str, maxLength) {
    if (str.length <= maxLength)
        return str;
    return str.slice(0, maxLength - 3) + "...";
}
/**
 * Capitalize first letter only.
 */
function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}
// ── Object utilities ──────────────────────────────────────────────────────────
/**
 * Remove undefined/null keys from an object (useful for Prisma updates).
 */
function stripNullish(obj) {
    return Object.fromEntries(Object.entries(obj).filter(([, v]) => v != null));
}
/**
 * Pick specific keys from an object.
 */
function pick(obj, keys) {
    return keys.reduce((acc, key) => {
        if (key in obj)
            acc[key] = obj[key];
        return acc;
    }, {});
}
/**
 * Omit specific keys from an object.
 */
function omit(obj, keys) {
    const copy = { ...obj };
    keys.forEach((k) => delete copy[k]);
    return copy;
}
// ── Date utilities ────────────────────────────────────────────────────────────
/**
 * Format a date as "Jan 14, 2026".
 */
function formatDate(date) {
    return new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    }).format(new Date(date));
}
/**
 * Format as "2h 34m ago" etc.
 */
function timeAgo(date) {
    const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
    if (seconds < 60)
        return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60)
        return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24)
        return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    if (days < 30)
        return `${days}d ago`;
    return formatDate(date);
}
// ── Async utilities ───────────────────────────────────────────────────────────
/**
 * Sleep for ms milliseconds.
 */
function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}
/**
 * Retry an async function up to maxAttempts times with exponential backoff.
 */
async function withRetry(fn, maxAttempts = 3, baseDelayMs = 300) {
    let lastError;
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
            return await fn();
        }
        catch (error) {
            lastError = error;
            if (attempt < maxAttempts) {
                await sleep(baseDelayMs * 2 ** (attempt - 1));
            }
        }
    }
    throw lastError;
}
// ── Crypto utilities ──────────────────────────────────────────────────────────
/**
 * Generate a secure random token (e.g. for API keys, webhook secrets).
 * Returns a hex string of length `bytes * 2`.
 */
function generateToken(bytes = 32) {
    const array = new Uint8Array(bytes);
    crypto.getRandomValues(array);
    return Array.from(array)
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
}
/**
 * Generate an API key with a prefix. "oa_live_abc123..."
 */
function generateApiKey(env = "live") {
    const token = generateToken(32);
    const key = `oa_${env}_${token}`;
    const prefix = key.slice(0, 12);
    return { key, prefix };
}
/**
 * SHA-256 hash a string (for API key storage).
 * Works in both Node.js and edge runtime.
 */
async function sha256(input) {
    const encoder = new TextEncoder();
    const data = encoder.encode(input);
    const hash = await crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(hash))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
}
//# sourceMappingURL=utils.js.map