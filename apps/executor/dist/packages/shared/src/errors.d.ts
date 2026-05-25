export type ErrorCode = "UNAUTHORIZED" | "FORBIDDEN" | "TOKEN_EXPIRED" | "VALIDATION_ERROR" | "INVALID_INPUT" | "NOT_FOUND" | "ALREADY_EXISTS" | "CONFLICT" | "PLAN_LIMIT_EXCEEDED" | "RATE_LIMIT_EXCEEDED" | "QUOTA_EXCEEDED" | "AI_GENERATION_FAILED" | "AI_PROVIDER_ERROR" | "DEPLOYMENT_FAILED" | "DEPLOYMENT_IN_PROGRESS" | "INTERNAL_ERROR" | "SERVICE_UNAVAILABLE";
export interface ApiErrorShape {
    code: ErrorCode;
    message: string;
    status: number;
    details?: unknown;
}
export declare class AppError extends Error {
    readonly code: ErrorCode;
    readonly status: number;
    readonly details?: unknown;
    constructor(code: ErrorCode, message: string, status: number, details?: unknown);
    toJSON(): ApiErrorShape;
}
export declare class UnauthorizedError extends AppError {
    constructor(message?: string);
}
export declare class ForbiddenError extends AppError {
    constructor(message?: string);
}
export declare class NotFoundError extends AppError {
    constructor(resource?: string);
}
export declare class ConflictError extends AppError {
    constructor(message: string);
}
export declare class ValidationError extends AppError {
    constructor(message: string, details?: unknown);
}
export declare class PlanLimitError extends AppError {
    constructor(message: string);
}
export declare class RateLimitError extends AppError {
    constructor(message?: string);
}
export declare class AIGenerationError extends AppError {
    constructor(message: string, details?: unknown);
}
export declare class DeploymentError extends AppError {
    constructor(message: string, details?: unknown);
}
export declare class InternalError extends AppError {
    constructor(message?: string);
}
/**
 * Check if an unknown thrown value is an AppError.
 */
export declare function isAppError(error: unknown): error is AppError;
/**
 * Convert any thrown error to a safe ApiErrorShape for JSON responses.
 */
export declare function toApiError(error: unknown): ApiErrorShape;
//# sourceMappingURL=errors.d.ts.map