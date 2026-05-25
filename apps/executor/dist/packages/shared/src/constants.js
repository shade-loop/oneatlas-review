"use strict";
// =============================================================================
// packages/shared/src/constants.ts
// App-wide constants shared across all packages and apps.
// =============================================================================
Object.defineProperty(exports, "__esModule", { value: true });
exports.HTTP_STATUS = exports.CACHE_TTL = exports.MAX_UPLOAD_SIZE_BYTES = exports.MAX_UPLOAD_SIZE_MB = exports.MAX_PAGE_SIZE = exports.DEFAULT_PAGE_SIZE = exports.RESERVED_SLUGS = exports.MAX_SUBDOMAIN_LENGTH = exports.SLUG_REGEX = exports.SUBDOMAIN_REGEX = exports.RATE_LIMITS = exports.API_BASE = exports.API_VERSION = exports.AI_MODELS = exports.PLAN_LIMITS = exports.APP_URL = exports.APP_DOMAIN = exports.APP_NAME = void 0;
// ── App ───────────────────────────────────────────────────────────────────────
exports.APP_NAME = "OneAtlas";
exports.APP_DOMAIN = "oneatlas.app";
exports.APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
// ── Plan Limits ────────────────────────────────────────────────────────────────
exports.PLAN_LIMITS = {
    FREE: {
        maxApps: 3,
        maxWorkflows: 5,
        maxMembers: 3,
        maxStorageMb: 500,
        aiCallsPerMonth: 50,
        workflowRunsPerDay: 10,
    },
    PRO: {
        maxApps: -1, // unlimited
        maxWorkflows: -1, // unlimited
        maxMembers: 25,
        maxStorageMb: 10_000,
        aiCallsPerMonth: 2_000,
        workflowRunsPerDay: -1,
    },
    ENTERPRISE: {
        maxApps: -1,
        maxWorkflows: -1,
        maxMembers: -1,
        maxStorageMb: -1,
        aiCallsPerMonth: -1,
        workflowRunsPerDay: -1,
    },
};
// ── AI Models ─────────────────────────────────────────────────────────────────
exports.AI_MODELS = {
    // Fast/cheap — use for boilerplate, CRUD, UI
    FAST: {
        openai: "gpt-4o-mini",
        google: "gemini-1.5-flash",
        deepseek: "deepseek-chat",
    },
    // Smart — use for complex generation, reasoning
    SMART: {
        openai: "gpt-4o",
        google: "gemini-1.5-pro",
        deepseek: "deepseek-reasoner",
    },
    // Embed
    EMBED: {
        openai: "text-embedding-3-small",
    },
};
// ── API ───────────────────────────────────────────────────────────────────────
exports.API_VERSION = "v1";
exports.API_BASE = `/api/${exports.API_VERSION}`;
// Rate limits (requests per window)
exports.RATE_LIMITS = {
    DEFAULT: { requests: 60, windowMs: 60_000 }, // 60/min
    AI_GENERATE: { requests: 10, windowMs: 60_000 }, // 10/min
    DEPLOY: { requests: 5, windowMs: 60_000 }, // 5/min
    AUTH: { requests: 20, windowMs: 60_000 }, // 20/min
};
// ── Deployment ────────────────────────────────────────────────────────────────
exports.SUBDOMAIN_REGEX = /^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/;
exports.SLUG_REGEX = /^[a-z0-9-]+$/;
exports.MAX_SUBDOMAIN_LENGTH = 63;
// Reserved slugs — users cannot pick these
exports.RESERVED_SLUGS = [
    "www", "app", "api", "admin", "dashboard", "billing", "docs",
    "status", "mail", "smtp", "ftp", "cdn", "assets", "static",
    "oneatlas", "support", "help", "blog", "dev", "staging",
];
// ── Pagination ────────────────────────────────────────────────────────────────
exports.DEFAULT_PAGE_SIZE = 20;
exports.MAX_PAGE_SIZE = 100;
// ── File sizes ────────────────────────────────────────────────────────────────
exports.MAX_UPLOAD_SIZE_MB = 10;
exports.MAX_UPLOAD_SIZE_BYTES = exports.MAX_UPLOAD_SIZE_MB * 1024 * 1024;
// ── Cache TTLs (seconds) ──────────────────────────────────────────────────────
exports.CACHE_TTL = {
    SHORT: 60, // 1 min
    MEDIUM: 300, // 5 min
    LONG: 3_600, // 1 hr
    DAY: 86_400, // 24 hr
};
// ── HTTP Status Codes ─────────────────────────────────────────────────────────
exports.HTTP_STATUS = {
    OK: 200,
    CREATED: 201,
    NO_CONTENT: 204,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    CONFLICT: 409,
    UNPROCESSABLE_ENTITY: 422,
    TOO_MANY_REQUESTS: 429,
    INTERNAL_SERVER_ERROR: 500,
    BAD_GATEWAY: 502,
    SERVICE_UNAVAILABLE: 503,
};
//# sourceMappingURL=constants.js.map