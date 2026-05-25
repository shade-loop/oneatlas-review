import { z } from "zod";
export declare const slugSchema: z.ZodString;
export declare const paginationSchema: z.ZodObject<{
    page: z.ZodDefault<z.ZodNumber>;
    limit: z.ZodDefault<z.ZodNumber>;
    cursor: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    page: number;
    limit: number;
    cursor?: string | undefined;
}, {
    page?: number | undefined;
    limit?: number | undefined;
    cursor?: string | undefined;
}>;
export declare const updateUserSchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    avatarUrl: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    name?: string | undefined;
    avatarUrl?: string | undefined;
}, {
    name?: string | undefined;
    avatarUrl?: string | undefined;
}>;
export declare const createOrgSchema: z.ZodObject<{
    name: z.ZodString;
    slug: z.ZodString;
}, "strip", z.ZodTypeAny, {
    name: string;
    slug: string;
}, {
    name: string;
    slug: string;
}>;
export declare const updateOrgSchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    logoUrl: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    name?: string | undefined;
    logoUrl?: string | undefined;
}, {
    name?: string | undefined;
    logoUrl?: string | undefined;
}>;
export declare const inviteMemberSchema: z.ZodObject<{
    email: z.ZodString;
    role: z.ZodDefault<z.ZodEnum<["ADMIN", "MEMBER", "VIEWER"]>>;
}, "strip", z.ZodTypeAny, {
    email: string;
    role: "ADMIN" | "MEMBER" | "VIEWER";
}, {
    email: string;
    role?: "ADMIN" | "MEMBER" | "VIEWER" | undefined;
}>;
export declare const updateMemberRoleSchema: z.ZodObject<{
    role: z.ZodEnum<["ADMIN", "MEMBER", "VIEWER"]>;
}, "strip", z.ZodTypeAny, {
    role: "ADMIN" | "MEMBER" | "VIEWER";
}, {
    role: "ADMIN" | "MEMBER" | "VIEWER";
}>;
export declare const createProjectSchema: z.ZodObject<{
    name: z.ZodString;
    prompt: z.ZodString;
    type: z.ZodDefault<z.ZodEnum<["CRUD_APP", "DASHBOARD", "ADMIN_PANEL", "WORKFLOW_APP", "CUSTOM"]>>;
    description: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    type: "CRUD_APP" | "DASHBOARD" | "ADMIN_PANEL" | "WORKFLOW_APP" | "CUSTOM";
    name: string;
    prompt: string;
    description?: string | undefined;
}, {
    name: string;
    prompt: string;
    type?: "CRUD_APP" | "DASHBOARD" | "ADMIN_PANEL" | "WORKFLOW_APP" | "CUSTOM" | undefined;
    description?: string | undefined;
}>;
export declare const updateProjectSchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    customDomain: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    name?: string | undefined;
    description?: string | undefined;
    customDomain?: string | undefined;
}, {
    name?: string | undefined;
    description?: string | undefined;
    customDomain?: string | undefined;
}>;
export declare const projectEnvVarSchema: z.ZodObject<{
    key: z.ZodString;
    value: z.ZodString;
    isSecret: z.ZodDefault<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    value: string;
    key: string;
    isSecret: boolean;
}, {
    value: string;
    key: string;
    isSecret?: boolean | undefined;
}>;
export declare const createDeploymentSchema: z.ZodObject<{
    env: z.ZodDefault<z.ZodEnum<["PREVIEW", "PRODUCTION"]>>;
}, "strip", z.ZodTypeAny, {
    env: "PREVIEW" | "PRODUCTION";
}, {
    env?: "PREVIEW" | "PRODUCTION" | undefined;
}>;
export declare const workflowNodeSchema: z.ZodObject<{
    id: z.ZodString;
    type: z.ZodEnum<["trigger", "action", "condition", "ai_step", "delay"]>;
    triggerType: z.ZodOptional<z.ZodEnum<["MANUAL", "SCHEDULE", "WEBHOOK", "DATABASE_EVENT", "FORM_SUBMIT", "API_CALL"]>>;
    provider: z.ZodOptional<z.ZodEnum<["SLACK", "GMAIL", "GOOGLE_SHEETS", "GOOGLE_DRIVE", "NOTION", "GITHUB", "JIRA", "STRIPE", "ZAPIER", "WEBHOOK", "CUSTOM"]>>;
    config: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
}, "strip", z.ZodTypeAny, {
    type: "trigger" | "action" | "condition" | "ai_step" | "delay";
    id: string;
    config: Record<string, unknown>;
    triggerType?: "MANUAL" | "SCHEDULE" | "WEBHOOK" | "DATABASE_EVENT" | "FORM_SUBMIT" | "API_CALL" | undefined;
    provider?: "CUSTOM" | "WEBHOOK" | "SLACK" | "GMAIL" | "GOOGLE_SHEETS" | "GOOGLE_DRIVE" | "NOTION" | "GITHUB" | "JIRA" | "STRIPE" | "ZAPIER" | undefined;
}, {
    type: "trigger" | "action" | "condition" | "ai_step" | "delay";
    id: string;
    triggerType?: "MANUAL" | "SCHEDULE" | "WEBHOOK" | "DATABASE_EVENT" | "FORM_SUBMIT" | "API_CALL" | undefined;
    provider?: "CUSTOM" | "WEBHOOK" | "SLACK" | "GMAIL" | "GOOGLE_SHEETS" | "GOOGLE_DRIVE" | "NOTION" | "GITHUB" | "JIRA" | "STRIPE" | "ZAPIER" | undefined;
    config?: Record<string, unknown> | undefined;
}>;
export declare const workflowEdgeSchema: z.ZodObject<{
    from: z.ZodString;
    to: z.ZodString;
    condition: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    from: string;
    to: string;
    condition?: string | undefined;
}, {
    from: string;
    to: string;
    condition?: string | undefined;
}>;
export declare const workflowDefinitionSchema: z.ZodObject<{
    nodes: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        type: z.ZodEnum<["trigger", "action", "condition", "ai_step", "delay"]>;
        triggerType: z.ZodOptional<z.ZodEnum<["MANUAL", "SCHEDULE", "WEBHOOK", "DATABASE_EVENT", "FORM_SUBMIT", "API_CALL"]>>;
        provider: z.ZodOptional<z.ZodEnum<["SLACK", "GMAIL", "GOOGLE_SHEETS", "GOOGLE_DRIVE", "NOTION", "GITHUB", "JIRA", "STRIPE", "ZAPIER", "WEBHOOK", "CUSTOM"]>>;
        config: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    }, "strip", z.ZodTypeAny, {
        type: "trigger" | "action" | "condition" | "ai_step" | "delay";
        id: string;
        config: Record<string, unknown>;
        triggerType?: "MANUAL" | "SCHEDULE" | "WEBHOOK" | "DATABASE_EVENT" | "FORM_SUBMIT" | "API_CALL" | undefined;
        provider?: "CUSTOM" | "WEBHOOK" | "SLACK" | "GMAIL" | "GOOGLE_SHEETS" | "GOOGLE_DRIVE" | "NOTION" | "GITHUB" | "JIRA" | "STRIPE" | "ZAPIER" | undefined;
    }, {
        type: "trigger" | "action" | "condition" | "ai_step" | "delay";
        id: string;
        triggerType?: "MANUAL" | "SCHEDULE" | "WEBHOOK" | "DATABASE_EVENT" | "FORM_SUBMIT" | "API_CALL" | undefined;
        provider?: "CUSTOM" | "WEBHOOK" | "SLACK" | "GMAIL" | "GOOGLE_SHEETS" | "GOOGLE_DRIVE" | "NOTION" | "GITHUB" | "JIRA" | "STRIPE" | "ZAPIER" | undefined;
        config?: Record<string, unknown> | undefined;
    }>, "many">;
    edges: z.ZodArray<z.ZodObject<{
        from: z.ZodString;
        to: z.ZodString;
        condition: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        from: string;
        to: string;
        condition?: string | undefined;
    }, {
        from: string;
        to: string;
        condition?: string | undefined;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    nodes: {
        type: "trigger" | "action" | "condition" | "ai_step" | "delay";
        id: string;
        config: Record<string, unknown>;
        triggerType?: "MANUAL" | "SCHEDULE" | "WEBHOOK" | "DATABASE_EVENT" | "FORM_SUBMIT" | "API_CALL" | undefined;
        provider?: "CUSTOM" | "WEBHOOK" | "SLACK" | "GMAIL" | "GOOGLE_SHEETS" | "GOOGLE_DRIVE" | "NOTION" | "GITHUB" | "JIRA" | "STRIPE" | "ZAPIER" | undefined;
    }[];
    edges: {
        from: string;
        to: string;
        condition?: string | undefined;
    }[];
}, {
    nodes: {
        type: "trigger" | "action" | "condition" | "ai_step" | "delay";
        id: string;
        triggerType?: "MANUAL" | "SCHEDULE" | "WEBHOOK" | "DATABASE_EVENT" | "FORM_SUBMIT" | "API_CALL" | undefined;
        provider?: "CUSTOM" | "WEBHOOK" | "SLACK" | "GMAIL" | "GOOGLE_SHEETS" | "GOOGLE_DRIVE" | "NOTION" | "GITHUB" | "JIRA" | "STRIPE" | "ZAPIER" | undefined;
        config?: Record<string, unknown> | undefined;
    }[];
    edges: {
        from: string;
        to: string;
        condition?: string | undefined;
    }[];
}>;
export declare const createWorkflowSchema: z.ZodObject<{
    name: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    triggerType: z.ZodDefault<z.ZodEnum<["MANUAL", "SCHEDULE", "WEBHOOK", "DATABASE_EVENT", "FORM_SUBMIT", "API_CALL"]>>;
    definition: z.ZodOptional<z.ZodObject<{
        nodes: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            type: z.ZodEnum<["trigger", "action", "condition", "ai_step", "delay"]>;
            triggerType: z.ZodOptional<z.ZodEnum<["MANUAL", "SCHEDULE", "WEBHOOK", "DATABASE_EVENT", "FORM_SUBMIT", "API_CALL"]>>;
            provider: z.ZodOptional<z.ZodEnum<["SLACK", "GMAIL", "GOOGLE_SHEETS", "GOOGLE_DRIVE", "NOTION", "GITHUB", "JIRA", "STRIPE", "ZAPIER", "WEBHOOK", "CUSTOM"]>>;
            config: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        }, "strip", z.ZodTypeAny, {
            type: "trigger" | "action" | "condition" | "ai_step" | "delay";
            id: string;
            config: Record<string, unknown>;
            triggerType?: "MANUAL" | "SCHEDULE" | "WEBHOOK" | "DATABASE_EVENT" | "FORM_SUBMIT" | "API_CALL" | undefined;
            provider?: "CUSTOM" | "WEBHOOK" | "SLACK" | "GMAIL" | "GOOGLE_SHEETS" | "GOOGLE_DRIVE" | "NOTION" | "GITHUB" | "JIRA" | "STRIPE" | "ZAPIER" | undefined;
        }, {
            type: "trigger" | "action" | "condition" | "ai_step" | "delay";
            id: string;
            triggerType?: "MANUAL" | "SCHEDULE" | "WEBHOOK" | "DATABASE_EVENT" | "FORM_SUBMIT" | "API_CALL" | undefined;
            provider?: "CUSTOM" | "WEBHOOK" | "SLACK" | "GMAIL" | "GOOGLE_SHEETS" | "GOOGLE_DRIVE" | "NOTION" | "GITHUB" | "JIRA" | "STRIPE" | "ZAPIER" | undefined;
            config?: Record<string, unknown> | undefined;
        }>, "many">;
        edges: z.ZodArray<z.ZodObject<{
            from: z.ZodString;
            to: z.ZodString;
            condition: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            from: string;
            to: string;
            condition?: string | undefined;
        }, {
            from: string;
            to: string;
            condition?: string | undefined;
        }>, "many">;
    }, "strip", z.ZodTypeAny, {
        nodes: {
            type: "trigger" | "action" | "condition" | "ai_step" | "delay";
            id: string;
            config: Record<string, unknown>;
            triggerType?: "MANUAL" | "SCHEDULE" | "WEBHOOK" | "DATABASE_EVENT" | "FORM_SUBMIT" | "API_CALL" | undefined;
            provider?: "CUSTOM" | "WEBHOOK" | "SLACK" | "GMAIL" | "GOOGLE_SHEETS" | "GOOGLE_DRIVE" | "NOTION" | "GITHUB" | "JIRA" | "STRIPE" | "ZAPIER" | undefined;
        }[];
        edges: {
            from: string;
            to: string;
            condition?: string | undefined;
        }[];
    }, {
        nodes: {
            type: "trigger" | "action" | "condition" | "ai_step" | "delay";
            id: string;
            triggerType?: "MANUAL" | "SCHEDULE" | "WEBHOOK" | "DATABASE_EVENT" | "FORM_SUBMIT" | "API_CALL" | undefined;
            provider?: "CUSTOM" | "WEBHOOK" | "SLACK" | "GMAIL" | "GOOGLE_SHEETS" | "GOOGLE_DRIVE" | "NOTION" | "GITHUB" | "JIRA" | "STRIPE" | "ZAPIER" | undefined;
            config?: Record<string, unknown> | undefined;
        }[];
        edges: {
            from: string;
            to: string;
            condition?: string | undefined;
        }[];
    }>>;
    cronExpression: z.ZodOptional<z.ZodString>;
    timezone: z.ZodDefault<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    name: string;
    triggerType: "MANUAL" | "SCHEDULE" | "WEBHOOK" | "DATABASE_EVENT" | "FORM_SUBMIT" | "API_CALL";
    timezone: string;
    description?: string | undefined;
    definition?: {
        nodes: {
            type: "trigger" | "action" | "condition" | "ai_step" | "delay";
            id: string;
            config: Record<string, unknown>;
            triggerType?: "MANUAL" | "SCHEDULE" | "WEBHOOK" | "DATABASE_EVENT" | "FORM_SUBMIT" | "API_CALL" | undefined;
            provider?: "CUSTOM" | "WEBHOOK" | "SLACK" | "GMAIL" | "GOOGLE_SHEETS" | "GOOGLE_DRIVE" | "NOTION" | "GITHUB" | "JIRA" | "STRIPE" | "ZAPIER" | undefined;
        }[];
        edges: {
            from: string;
            to: string;
            condition?: string | undefined;
        }[];
    } | undefined;
    cronExpression?: string | undefined;
}, {
    name: string;
    description?: string | undefined;
    triggerType?: "MANUAL" | "SCHEDULE" | "WEBHOOK" | "DATABASE_EVENT" | "FORM_SUBMIT" | "API_CALL" | undefined;
    definition?: {
        nodes: {
            type: "trigger" | "action" | "condition" | "ai_step" | "delay";
            id: string;
            triggerType?: "MANUAL" | "SCHEDULE" | "WEBHOOK" | "DATABASE_EVENT" | "FORM_SUBMIT" | "API_CALL" | undefined;
            provider?: "CUSTOM" | "WEBHOOK" | "SLACK" | "GMAIL" | "GOOGLE_SHEETS" | "GOOGLE_DRIVE" | "NOTION" | "GITHUB" | "JIRA" | "STRIPE" | "ZAPIER" | undefined;
            config?: Record<string, unknown> | undefined;
        }[];
        edges: {
            from: string;
            to: string;
            condition?: string | undefined;
        }[];
    } | undefined;
    cronExpression?: string | undefined;
    timezone?: string | undefined;
}>;
export declare const updateWorkflowSchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    definition: z.ZodOptional<z.ZodObject<{
        nodes: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            type: z.ZodEnum<["trigger", "action", "condition", "ai_step", "delay"]>;
            triggerType: z.ZodOptional<z.ZodEnum<["MANUAL", "SCHEDULE", "WEBHOOK", "DATABASE_EVENT", "FORM_SUBMIT", "API_CALL"]>>;
            provider: z.ZodOptional<z.ZodEnum<["SLACK", "GMAIL", "GOOGLE_SHEETS", "GOOGLE_DRIVE", "NOTION", "GITHUB", "JIRA", "STRIPE", "ZAPIER", "WEBHOOK", "CUSTOM"]>>;
            config: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        }, "strip", z.ZodTypeAny, {
            type: "trigger" | "action" | "condition" | "ai_step" | "delay";
            id: string;
            config: Record<string, unknown>;
            triggerType?: "MANUAL" | "SCHEDULE" | "WEBHOOK" | "DATABASE_EVENT" | "FORM_SUBMIT" | "API_CALL" | undefined;
            provider?: "CUSTOM" | "WEBHOOK" | "SLACK" | "GMAIL" | "GOOGLE_SHEETS" | "GOOGLE_DRIVE" | "NOTION" | "GITHUB" | "JIRA" | "STRIPE" | "ZAPIER" | undefined;
        }, {
            type: "trigger" | "action" | "condition" | "ai_step" | "delay";
            id: string;
            triggerType?: "MANUAL" | "SCHEDULE" | "WEBHOOK" | "DATABASE_EVENT" | "FORM_SUBMIT" | "API_CALL" | undefined;
            provider?: "CUSTOM" | "WEBHOOK" | "SLACK" | "GMAIL" | "GOOGLE_SHEETS" | "GOOGLE_DRIVE" | "NOTION" | "GITHUB" | "JIRA" | "STRIPE" | "ZAPIER" | undefined;
            config?: Record<string, unknown> | undefined;
        }>, "many">;
        edges: z.ZodArray<z.ZodObject<{
            from: z.ZodString;
            to: z.ZodString;
            condition: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            from: string;
            to: string;
            condition?: string | undefined;
        }, {
            from: string;
            to: string;
            condition?: string | undefined;
        }>, "many">;
    }, "strip", z.ZodTypeAny, {
        nodes: {
            type: "trigger" | "action" | "condition" | "ai_step" | "delay";
            id: string;
            config: Record<string, unknown>;
            triggerType?: "MANUAL" | "SCHEDULE" | "WEBHOOK" | "DATABASE_EVENT" | "FORM_SUBMIT" | "API_CALL" | undefined;
            provider?: "CUSTOM" | "WEBHOOK" | "SLACK" | "GMAIL" | "GOOGLE_SHEETS" | "GOOGLE_DRIVE" | "NOTION" | "GITHUB" | "JIRA" | "STRIPE" | "ZAPIER" | undefined;
        }[];
        edges: {
            from: string;
            to: string;
            condition?: string | undefined;
        }[];
    }, {
        nodes: {
            type: "trigger" | "action" | "condition" | "ai_step" | "delay";
            id: string;
            triggerType?: "MANUAL" | "SCHEDULE" | "WEBHOOK" | "DATABASE_EVENT" | "FORM_SUBMIT" | "API_CALL" | undefined;
            provider?: "CUSTOM" | "WEBHOOK" | "SLACK" | "GMAIL" | "GOOGLE_SHEETS" | "GOOGLE_DRIVE" | "NOTION" | "GITHUB" | "JIRA" | "STRIPE" | "ZAPIER" | undefined;
            config?: Record<string, unknown> | undefined;
        }[];
        edges: {
            from: string;
            to: string;
            condition?: string | undefined;
        }[];
    }>>;
    cronExpression: z.ZodOptional<z.ZodString>;
    status: z.ZodOptional<z.ZodEnum<["DRAFT", "ACTIVE", "PAUSED"]>>;
}, "strip", z.ZodTypeAny, {
    status?: "DRAFT" | "ACTIVE" | "PAUSED" | undefined;
    name?: string | undefined;
    description?: string | undefined;
    definition?: {
        nodes: {
            type: "trigger" | "action" | "condition" | "ai_step" | "delay";
            id: string;
            config: Record<string, unknown>;
            triggerType?: "MANUAL" | "SCHEDULE" | "WEBHOOK" | "DATABASE_EVENT" | "FORM_SUBMIT" | "API_CALL" | undefined;
            provider?: "CUSTOM" | "WEBHOOK" | "SLACK" | "GMAIL" | "GOOGLE_SHEETS" | "GOOGLE_DRIVE" | "NOTION" | "GITHUB" | "JIRA" | "STRIPE" | "ZAPIER" | undefined;
        }[];
        edges: {
            from: string;
            to: string;
            condition?: string | undefined;
        }[];
    } | undefined;
    cronExpression?: string | undefined;
}, {
    status?: "DRAFT" | "ACTIVE" | "PAUSED" | undefined;
    name?: string | undefined;
    description?: string | undefined;
    definition?: {
        nodes: {
            type: "trigger" | "action" | "condition" | "ai_step" | "delay";
            id: string;
            triggerType?: "MANUAL" | "SCHEDULE" | "WEBHOOK" | "DATABASE_EVENT" | "FORM_SUBMIT" | "API_CALL" | undefined;
            provider?: "CUSTOM" | "WEBHOOK" | "SLACK" | "GMAIL" | "GOOGLE_SHEETS" | "GOOGLE_DRIVE" | "NOTION" | "GITHUB" | "JIRA" | "STRIPE" | "ZAPIER" | undefined;
            config?: Record<string, unknown> | undefined;
        }[];
        edges: {
            from: string;
            to: string;
            condition?: string | undefined;
        }[];
    } | undefined;
    cronExpression?: string | undefined;
}>;
export declare const generateAppSchema: z.ZodObject<{
    prompt: z.ZodString;
    projectType: z.ZodDefault<z.ZodEnum<["CRUD_APP", "DASHBOARD", "ADMIN_PANEL", "WORKFLOW_APP", "CUSTOM"]>>;
    orgId: z.ZodString;
}, "strip", z.ZodTypeAny, {
    prompt: string;
    projectType: "CRUD_APP" | "DASHBOARD" | "ADMIN_PANEL" | "WORKFLOW_APP" | "CUSTOM";
    orgId: string;
}, {
    prompt: string;
    orgId: string;
    projectType?: "CRUD_APP" | "DASHBOARD" | "ADMIN_PANEL" | "WORKFLOW_APP" | "CUSTOM" | undefined;
}>;
export declare const iterateAppSchema: z.ZodObject<{
    projectId: z.ZodString;
    instruction: z.ZodString;
}, "strip", z.ZodTypeAny, {
    projectId: string;
    instruction: string;
}, {
    projectId: string;
    instruction: string;
}>;
export type CreateOrgInput = z.infer<typeof createOrgSchema>;
export type UpdateOrgInput = z.infer<typeof updateOrgSchema>;
export type InviteMemberInput = z.infer<typeof inviteMemberSchema>;
export type CreateProjectInput = z.infer<typeof createProjectSchema>;
export type UpdateProjectInput = z.infer<typeof updateProjectSchema>;
export type ProjectEnvVarInput = z.infer<typeof projectEnvVarSchema>;
export type CreateDeploymentInput = z.infer<typeof createDeploymentSchema>;
export type CreateWorkflowInput = z.infer<typeof createWorkflowSchema>;
export type UpdateWorkflowInput = z.infer<typeof updateWorkflowSchema>;
export type GenerateAppInput = z.infer<typeof generateAppSchema>;
export type IterateAppInput = z.infer<typeof iterateAppSchema>;
export type PaginationInput = z.infer<typeof paginationSchema>;
//# sourceMappingURL=validators.d.ts.map