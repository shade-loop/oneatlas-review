export declare const APP_NAME: "OneAtlas";
export declare const APP_DOMAIN: "oneatlas.app";
export declare const APP_URL: string;
export declare const PLAN_LIMITS: {
    readonly FREE: {
        readonly maxApps: 3;
        readonly maxWorkflows: 5;
        readonly maxMembers: 3;
        readonly maxStorageMb: 500;
        readonly aiCallsPerMonth: 50;
        readonly workflowRunsPerDay: 10;
    };
    readonly PRO: {
        readonly maxApps: -1;
        readonly maxWorkflows: -1;
        readonly maxMembers: 25;
        readonly maxStorageMb: 10000;
        readonly aiCallsPerMonth: 2000;
        readonly workflowRunsPerDay: -1;
    };
    readonly ENTERPRISE: {
        readonly maxApps: -1;
        readonly maxWorkflows: -1;
        readonly maxMembers: -1;
        readonly maxStorageMb: -1;
        readonly aiCallsPerMonth: -1;
        readonly workflowRunsPerDay: -1;
    };
};
export declare const AI_MODELS: {
    readonly FAST: {
        readonly openai: "gpt-4o-mini";
        readonly google: "gemini-1.5-flash";
        readonly deepseek: "deepseek-chat";
    };
    readonly SMART: {
        readonly openai: "gpt-4o";
        readonly google: "gemini-1.5-pro";
        readonly deepseek: "deepseek-reasoner";
    };
    readonly EMBED: {
        readonly openai: "text-embedding-3-small";
    };
};
export declare const API_VERSION: "v1";
export declare const API_BASE: string;
export declare const RATE_LIMITS: {
    readonly DEFAULT: {
        readonly requests: 60;
        readonly windowMs: 60000;
    };
    readonly AI_GENERATE: {
        readonly requests: 10;
        readonly windowMs: 60000;
    };
    readonly DEPLOY: {
        readonly requests: 5;
        readonly windowMs: 60000;
    };
    readonly AUTH: {
        readonly requests: 20;
        readonly windowMs: 60000;
    };
};
export declare const SUBDOMAIN_REGEX: RegExp;
export declare const SLUG_REGEX: RegExp;
export declare const MAX_SUBDOMAIN_LENGTH = 63;
export declare const RESERVED_SLUGS: readonly ["www", "app", "api", "admin", "dashboard", "billing", "docs", "status", "mail", "smtp", "ftp", "cdn", "assets", "static", "oneatlas", "support", "help", "blog", "dev", "staging"];
export declare const DEFAULT_PAGE_SIZE = 20;
export declare const MAX_PAGE_SIZE = 100;
export declare const MAX_UPLOAD_SIZE_MB = 10;
export declare const MAX_UPLOAD_SIZE_BYTES: number;
export declare const CACHE_TTL: {
    readonly SHORT: 60;
    readonly MEDIUM: 300;
    readonly LONG: 3600;
    readonly DAY: 86400;
};
export declare const HTTP_STATUS: {
    readonly OK: 200;
    readonly CREATED: 201;
    readonly NO_CONTENT: 204;
    readonly BAD_REQUEST: 400;
    readonly UNAUTHORIZED: 401;
    readonly FORBIDDEN: 403;
    readonly NOT_FOUND: 404;
    readonly CONFLICT: 409;
    readonly UNPROCESSABLE_ENTITY: 422;
    readonly TOO_MANY_REQUESTS: 429;
    readonly INTERNAL_SERVER_ERROR: 500;
    readonly BAD_GATEWAY: 502;
    readonly SERVICE_UNAVAILABLE: 503;
};
//# sourceMappingURL=constants.d.ts.map