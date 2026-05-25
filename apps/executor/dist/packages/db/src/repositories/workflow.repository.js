"use strict";
// =============================================================================
// packages/db/src/repositories/workflow.repository.ts
// Data-access layer for Workflow and WorkflowRun models.
// Workflow is org-scoped via its parent Project.orgId.
// WorkflowRun has a direct orgId column.
// =============================================================================
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkflowRepository = void 0;
const client_1 = require("../client");
// ---------------------------------------------------------------------------
// Repository
// ---------------------------------------------------------------------------
class WorkflowRepository {
    // -------------------------------------------------------------------------
    // Workflow CRUD
    // -------------------------------------------------------------------------
    /** Find a workflow by id, scoped to org via project. */
    async findById(id, orgId) {
        return client_1.prisma.workflow.findFirst({
            where: { id, project: { orgId } },
        });
    }
    /** List workflows for a project within an org. */
    async findMany(params) {
        const page = Math.max(1, params.page ?? 1);
        const limit = Math.min(100, Math.max(1, params.limit ?? 20));
        const skip = (page - 1) * limit;
        const where = {
            projectId: params.projectId,
            project: { orgId: params.orgId },
            ...(params.status ? { status: params.status } : {}),
        };
        const [data, total] = await client_1.prisma.$transaction([
            client_1.prisma.workflow.findMany({
                where,
                skip,
                take: limit,
                orderBy: { createdAt: "desc" },
            }),
            client_1.prisma.workflow.count({ where }),
        ]);
        return { data, total };
    }
    /** Create a workflow under a project (org-scoped). */
    async create(projectId, orgId, data) {
        // Verify project belongs to the org
        const project = await client_1.prisma.project.findFirst({
            where: { id: projectId, orgId },
        });
        if (!project) {
            throw new Error(`Project ${projectId} not found in org ${orgId}`);
        }
        return client_1.prisma.workflow.create({
            data: {
                ...data,
                project: { connect: { id: projectId } },
            },
        });
    }
    /** Update a workflow (verified via org scope). */
    async update(id, orgId, data) {
        const workflow = await client_1.prisma.workflow.findFirst({
            where: { id, project: { orgId } },
        });
        if (!workflow) {
            throw new Error(`Workflow ${id} not found in org ${orgId}`);
        }
        return client_1.prisma.workflow.update({ where: { id }, data });
    }
    /** Delete a workflow (verified via org scope). */
    async delete(id, orgId) {
        const workflow = await client_1.prisma.workflow.findFirst({
            where: { id, project: { orgId } },
        });
        if (!workflow) {
            throw new Error(`Workflow ${id} not found in org ${orgId}`);
        }
        return client_1.prisma.workflow.delete({ where: { id } });
    }
    /** Find a workflow with its recent runs. */
    async findByIdWithRuns(id, orgId, runLimit = 10) {
        return client_1.prisma.workflow.findFirst({
            where: { id, project: { orgId } },
            include: {
                runs: {
                    orderBy: { createdAt: "desc" },
                    take: runLimit,
                },
            },
        });
    }
    // -------------------------------------------------------------------------
    // WorkflowRun CRUD
    // -------------------------------------------------------------------------
    /** Find a workflow run by id, scoped by orgId. */
    async findRunById(runId, orgId) {
        return client_1.prisma.workflowRun.findFirst({
            where: { id: runId, orgId },
        });
    }
    /** List runs for a workflow, scoped by orgId. */
    async findRuns(params) {
        const page = Math.max(1, params.page ?? 1);
        const limit = Math.min(100, Math.max(1, params.limit ?? 20));
        const skip = (page - 1) * limit;
        const where = {
            workflowId: params.workflowId,
            orgId: params.orgId,
            ...(params.status ? { status: params.status } : {}),
        };
        const [data, total] = await client_1.prisma.$transaction([
            client_1.prisma.workflowRun.findMany({
                where,
                skip,
                take: limit,
                orderBy: { createdAt: "desc" },
            }),
            client_1.prisma.workflowRun.count({ where }),
        ]);
        return { data, total };
    }
    /** Create a workflow run. */
    async createRun(workflowId, orgId, data) {
        return client_1.prisma.workflowRun.create({
            data: {
                ...data,
                orgId,
                workflow: { connect: { id: workflowId } },
            },
        });
    }
    /** Update a workflow run status and optional output data. */
    async updateRun(runId, orgId, data) {
        const run = await client_1.prisma.workflowRun.findFirst({
            where: { id: runId, orgId },
        });
        if (!run) {
            throw new Error(`WorkflowRun ${runId} not found in org ${orgId}`);
        }
        return client_1.prisma.workflowRun.update({ where: { id: runId }, data });
    }
    // -------------------------------------------------------------------------
    // Stats helpers
    // -------------------------------------------------------------------------
    /**
     * Increment the totalRuns counter and the success/failed counter
     * on the parent workflow. Called after a run completes.
     */
    async incrementRunStats(workflowId, orgId, outcome) {
        const workflow = await client_1.prisma.workflow.findFirst({
            where: { id: workflowId, project: { orgId } },
        });
        if (!workflow) {
            throw new Error(`Workflow ${workflowId} not found in org ${orgId}`);
        }
        return client_1.prisma.workflow.update({
            where: { id: workflowId },
            data: {
                totalRuns: { increment: 1 },
                ...(outcome === "success"
                    ? { successRuns: { increment: 1 } }
                    : { failedRuns: { increment: 1 } }),
                lastRunAt: new Date(),
            },
        });
    }
}
exports.WorkflowRepository = WorkflowRepository;
//# sourceMappingURL=workflow.repository.js.map