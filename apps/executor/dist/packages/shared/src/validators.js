"use strict";
// =============================================================================
// packages/shared/src/validators.ts
// Zod schemas used for API request validation across all routes.
// =============================================================================
Object.defineProperty(exports, "__esModule", { value: true });
exports.iterateAppSchema = exports.generateAppSchema = exports.updateWorkflowSchema = exports.createWorkflowSchema = exports.workflowDefinitionSchema = exports.workflowEdgeSchema = exports.workflowNodeSchema = exports.createDeploymentSchema = exports.projectEnvVarSchema = exports.updateProjectSchema = exports.createProjectSchema = exports.updateMemberRoleSchema = exports.inviteMemberSchema = exports.updateOrgSchema = exports.createOrgSchema = exports.updateUserSchema = exports.paginationSchema = exports.slugSchema = void 0;
const zod_1 = require("zod");
const constants_1 = require("./constants");
// ── Primitives ────────────────────────────────────────────────────────────────
exports.slugSchema = zod_1.z
    .string()
    .min(2)
    .max(63)
    .regex(constants_1.SLUG_REGEX, "Slug must only contain lowercase letters, numbers, and hyphens");
exports.paginationSchema = zod_1.z.object({
    page: zod_1.z.coerce.number().int().min(1).default(1),
    limit: zod_1.z.coerce.number().int().min(1).max(100).default(20),
    cursor: zod_1.z.string().optional(),
});
// ── User ─────────────────────────────────────────────────────────────────────
exports.updateUserSchema = zod_1.z.object({
    name: zod_1.z.string().min(1).max(100).optional(),
    avatarUrl: zod_1.z.string().url().optional(),
});
// ── Organization ──────────────────────────────────────────────────────────────
exports.createOrgSchema = zod_1.z.object({
    name: zod_1.z.string().min(2).max(100),
    slug: exports.slugSchema,
});
exports.updateOrgSchema = zod_1.z.object({
    name: zod_1.z.string().min(2).max(100).optional(),
    logoUrl: zod_1.z.string().url().optional(),
});
exports.inviteMemberSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    role: zod_1.z.enum(["ADMIN", "MEMBER", "VIEWER"]).default("MEMBER"),
});
exports.updateMemberRoleSchema = zod_1.z.object({
    role: zod_1.z.enum(["ADMIN", "MEMBER", "VIEWER"]),
});
// ── Project ───────────────────────────────────────────────────────────────────
exports.createProjectSchema = zod_1.z.object({
    name: zod_1.z.string().min(2).max(100),
    prompt: zod_1.z.string().min(10).max(5000),
    type: zod_1.z
        .enum(["CRUD_APP", "DASHBOARD", "ADMIN_PANEL", "WORKFLOW_APP", "CUSTOM"])
        .default("CRUD_APP"),
    description: zod_1.z.string().max(500).optional(),
});
exports.updateProjectSchema = zod_1.z.object({
    name: zod_1.z.string().min(2).max(100).optional(),
    description: zod_1.z.string().max(500).optional(),
    customDomain: zod_1.z.string().max(253).optional(),
});
exports.projectEnvVarSchema = zod_1.z.object({
    key: zod_1.z
        .string()
        .min(1)
        .max(100)
        .regex(/^[A-Z0-9_]+$/, "Env var key must be uppercase letters, numbers, or underscores"),
    value: zod_1.z.string().max(5000),
    isSecret: zod_1.z.boolean().default(true),
});
// ── Deployment ────────────────────────────────────────────────────────────────
exports.createDeploymentSchema = zod_1.z.object({
    env: zod_1.z.enum(["PREVIEW", "PRODUCTION"]).default("PRODUCTION"),
});
// ── Workflow ──────────────────────────────────────────────────────────────────
exports.workflowNodeSchema = zod_1.z.object({
    id: zod_1.z.string(),
    type: zod_1.z.enum(["trigger", "action", "condition", "ai_step", "delay"]),
    triggerType: zod_1.z
        .enum(["MANUAL", "SCHEDULE", "WEBHOOK", "DATABASE_EVENT", "FORM_SUBMIT", "API_CALL"])
        .optional(),
    provider: zod_1.z
        .enum(["SLACK", "GMAIL", "GOOGLE_SHEETS", "GOOGLE_DRIVE", "NOTION", "GITHUB", "JIRA", "STRIPE", "ZAPIER", "WEBHOOK", "CUSTOM"])
        .optional(),
    config: zod_1.z.record(zod_1.z.unknown()).default({}),
});
exports.workflowEdgeSchema = zod_1.z.object({
    from: zod_1.z.string(),
    to: zod_1.z.string(),
    condition: zod_1.z.string().optional(),
});
exports.workflowDefinitionSchema = zod_1.z.object({
    nodes: zod_1.z.array(exports.workflowNodeSchema),
    edges: zod_1.z.array(exports.workflowEdgeSchema),
});
exports.createWorkflowSchema = zod_1.z.object({
    name: zod_1.z.string().min(2).max(100),
    description: zod_1.z.string().max(500).optional(),
    triggerType: zod_1.z
        .enum(["MANUAL", "SCHEDULE", "WEBHOOK", "DATABASE_EVENT", "FORM_SUBMIT", "API_CALL"])
        .default("MANUAL"),
    definition: exports.workflowDefinitionSchema.optional(),
    cronExpression: zod_1.z.string().optional(),
    timezone: zod_1.z.string().default("UTC"),
});
exports.updateWorkflowSchema = zod_1.z.object({
    name: zod_1.z.string().min(2).max(100).optional(),
    description: zod_1.z.string().max(500).optional(),
    definition: exports.workflowDefinitionSchema.optional(),
    cronExpression: zod_1.z.string().optional(),
    status: zod_1.z.enum(["DRAFT", "ACTIVE", "PAUSED"]).optional(),
});
// ── AI Generation ─────────────────────────────────────────────────────────────
exports.generateAppSchema = zod_1.z.object({
    prompt: zod_1.z.string().min(10).max(5000),
    projectType: zod_1.z
        .enum(["CRUD_APP", "DASHBOARD", "ADMIN_PANEL", "WORKFLOW_APP", "CUSTOM"])
        .default("CRUD_APP"),
    orgId: zod_1.z.string().cuid(),
});
exports.iterateAppSchema = zod_1.z.object({
    projectId: zod_1.z.string().cuid(),
    instruction: zod_1.z.string().min(5).max(2000),
});
//# sourceMappingURL=validators.js.map