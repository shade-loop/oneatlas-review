"use strict";
/**
 * API Configuration
 * Shared constants for frontend-backend communication
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.DEFAULT_API_CLIENT_CONFIG = exports.API_ENDPOINTS = exports.API_BASE_URL = void 0;
exports.buildURL = buildURL;
// Backend API base URL
exports.API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
// API endpoints
exports.API_ENDPOINTS = {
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
exports.DEFAULT_API_CLIENT_CONFIG = {
    baseURL: exports.API_BASE_URL,
    timeout: 30000,
};
function buildURL(endpoint, baseURL) {
    const base = baseURL || exports.API_BASE_URL;
    return `${base}${endpoint}`;
}
//# sourceMappingURL=api-config.js.map