"use strict";
// =============================================================================
// packages/shared/src/errors.ts
// Typed error classes for consistent error handling across the API.
// =============================================================================
Object.defineProperty(exports, "__esModule", { value: true });
exports.InternalError = exports.DeploymentError = exports.AIGenerationError = exports.RateLimitError = exports.PlanLimitError = exports.ValidationError = exports.ConflictError = exports.NotFoundError = exports.ForbiddenError = exports.UnauthorizedError = exports.AppError = void 0;
exports.isAppError = isAppError;
exports.toApiError = toApiError;
const constants_1 = require("./constants");
class AppError extends Error {
    code;
    status;
    details;
    constructor(code, message, status, details) {
        super(message);
        this.name = "AppError";
        this.code = code;
        this.status = status;
        this.details = details;
    }
    toJSON() {
        return {
            code: this.code,
            message: this.message,
            status: this.status,
            details: this.details,
        };
    }
}
exports.AppError = AppError;
// ── Convenience constructors ──────────────────────────────────────────────────
class UnauthorizedError extends AppError {
    constructor(message = "Unauthorized") {
        super("UNAUTHORIZED", message, constants_1.HTTP_STATUS.UNAUTHORIZED);
    }
}
exports.UnauthorizedError = UnauthorizedError;
class ForbiddenError extends AppError {
    constructor(message = "You do not have permission to perform this action") {
        super("FORBIDDEN", message, constants_1.HTTP_STATUS.FORBIDDEN);
    }
}
exports.ForbiddenError = ForbiddenError;
class NotFoundError extends AppError {
    constructor(resource = "Resource") {
        super("NOT_FOUND", `${resource} not found`, constants_1.HTTP_STATUS.NOT_FOUND);
    }
}
exports.NotFoundError = NotFoundError;
class ConflictError extends AppError {
    constructor(message) {
        super("CONFLICT", message, constants_1.HTTP_STATUS.CONFLICT);
    }
}
exports.ConflictError = ConflictError;
class ValidationError extends AppError {
    constructor(message, details) {
        super("VALIDATION_ERROR", message, constants_1.HTTP_STATUS.UNPROCESSABLE_ENTITY, details);
    }
}
exports.ValidationError = ValidationError;
class PlanLimitError extends AppError {
    constructor(message) {
        super("PLAN_LIMIT_EXCEEDED", message, constants_1.HTTP_STATUS.FORBIDDEN);
    }
}
exports.PlanLimitError = PlanLimitError;
class RateLimitError extends AppError {
    constructor(message = "Too many requests. Please slow down.") {
        super("RATE_LIMIT_EXCEEDED", message, constants_1.HTTP_STATUS.TOO_MANY_REQUESTS);
    }
}
exports.RateLimitError = RateLimitError;
class AIGenerationError extends AppError {
    constructor(message, details) {
        super("AI_GENERATION_FAILED", message, constants_1.HTTP_STATUS.INTERNAL_SERVER_ERROR, details);
    }
}
exports.AIGenerationError = AIGenerationError;
class DeploymentError extends AppError {
    constructor(message, details) {
        super("DEPLOYMENT_FAILED", message, constants_1.HTTP_STATUS.INTERNAL_SERVER_ERROR, details);
    }
}
exports.DeploymentError = DeploymentError;
class InternalError extends AppError {
    constructor(message = "An unexpected error occurred") {
        super("INTERNAL_ERROR", message, constants_1.HTTP_STATUS.INTERNAL_SERVER_ERROR);
    }
}
exports.InternalError = InternalError;
/**
 * Check if an unknown thrown value is an AppError.
 */
function isAppError(error) {
    return error instanceof AppError;
}
/**
 * Convert any thrown error to a safe ApiErrorShape for JSON responses.
 */
function toApiError(error) {
    if (isAppError(error))
        return error.toJSON();
    console.error("[UnhandledError]", error);
    return {
        code: "INTERNAL_ERROR",
        message: "An unexpected error occurred",
        status: constants_1.HTTP_STATUS.INTERNAL_SERVER_ERROR,
    };
}
//# sourceMappingURL=errors.js.map