/**
 * API Configuration
 * Shared constants for frontend-backend communication
 */
export declare const API_BASE_URL: string;
export declare const API_ENDPOINTS: {
    AI: {
        HEALTH: string;
        COMPLETE: string;
        GENERATE_CODE: string;
        GENERATE_SCHEMA: string;
        UNDERSTAND: string;
    };
    DB: {
        HEALTH: string;
    };
};
export interface APIClientConfig {
    baseURL: string;
    timeout?: number;
    headers?: Record<string, string>;
}
export declare const DEFAULT_API_CLIENT_CONFIG: APIClientConfig;
export declare function buildURL(endpoint: string, baseURL?: string): string;
//# sourceMappingURL=api-config.d.ts.map