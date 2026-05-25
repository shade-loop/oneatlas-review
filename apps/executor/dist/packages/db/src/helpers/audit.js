"use strict";
// =============================================================================
// packages/db/src/helpers/audit.ts
// Helper for creating audit log entries consistently across the codebase.
// =============================================================================
Object.defineProperty(exports, "__esModule", { value: true });
exports.createAuditLog = createAuditLog;
const client_1 = require("../client");
/**
 * Write an audit log entry. Fire-and-forget — does not throw.
 * Call after the main operation succeeds.
 */
async function createAuditLog(params) {
    try {
        await client_1.prisma.auditLog.create({
            data: {
                orgId: params.orgId,
                userId: params.userId,
                projectId: params.projectId,
                action: params.action,
                metadata: (params.metadata ?? {}),
                ipAddress: params.ipAddress,
                userAgent: params.userAgent,
            },
        });
    }
    catch (error) {
        // Audit logs should never break the main flow
        console.error("[AuditLog] Failed to write audit log:", error);
    }
}
//# sourceMappingURL=audit.js.map