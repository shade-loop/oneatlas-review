/**
 * API Configuration
 * Shared constants for frontend-backend communication
 */
// Backend API base URL
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
// API endpoints
export const API_ENDPOINTS = {
    // AI Gateway
    AI: {
        HEALTH: "/api/v1/ai/health",
        COMPLETE: "/api/v1/ai/complete",
        GENERATE_CODE: "/api/v1/ai/generate/code",
        GENERATE_SCHEMA: "/api/v1/ai/generate/schema",
        UNDERSTAND: "/api/v1/ai/understand",
    },
    // Database
    DB: {
        HEALTH: "/api/v1/db/health",
    },
};
export const DEFAULT_API_CLIENT_CONFIG = {
    baseURL: API_BASE_URL,
    timeout: 30000,
};
export function buildURL(endpoint, baseURL) {
    const base = baseURL || API_BASE_URL;
    return `${base}${endpoint}`;
}
//# sourceMappingURL=api-config.js.map