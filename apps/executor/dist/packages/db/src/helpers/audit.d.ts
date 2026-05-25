export type AuditAction = "auth.sign_in" | "auth.sign_out" | "org.created" | "org.updated" | "org.deleted" | "org.member_invited" | "org.member_removed" | "org.member_role_changed" | "project.created" | "project.updated" | "project.archived" | "project.deleted" | "project.generation.started" | "project.generation.completed" | "deployment.triggered" | "deployment.succeeded" | "deployment.failed" | "deployment.rolled_back" | "deployment.live" | "deployment.undeployed" | "deployment.cf_confirmed_live" | "deployment.cf_failed" | "workflow.created" | "workflow.updated" | "workflow.activated" | "workflow.paused" | "workflow.deleted" | "workflow.archived" | "workflow.run_triggered" | "workflow.run.triggered" | "env_var.upserted" | "env_var.deleted" | "integration.connected" | "integration.disconnected" | "api_key.created" | "api_key.revoked";
interface CreateAuditLogParams {
    orgId: string;
    action: AuditAction;
    userId?: string;
    projectId?: string;
    metadata?: Record<string, unknown>;
    ipAddress?: string;
    userAgent?: string;
}
/**
 * Write an audit log entry. Fire-and-forget — does not throw.
 * Call after the main operation succeeds.
 */
export declare function createAuditLog(params: CreateAuditLogParams): Promise<void>;
export {};
//# sourceMappingURL=audit.d.ts.map