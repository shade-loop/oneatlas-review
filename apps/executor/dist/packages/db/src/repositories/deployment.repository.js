"use strict";
// =============================================================================
// packages/db/src/repositories/deployment.repository.ts
// Data-access layer for Deployment and DeploymentTelemetry models.
// Deployment has no direct orgId — tenant isolation is enforced via
// the parent Project.orgId join on every query.
// =============================================================================
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeploymentRepository = void 0;
const client_1 = require("../client");
// ---------------------------------------------------------------------------
// Repository
// ---------------------------------------------------------------------------
class DeploymentRepository {
    // -------------------------------------------------------------------------
    // Core CRUD
    // -------------------------------------------------------------------------
    /** Find a deployment by id, scoped to org via project. */
    async findById(id, orgId) {
        return client_1.prisma.deployment.findFirst({
            where: { id, project: { orgId } },
        });
    }
    /** Find a deployment with its telemetry record. */
    async findByIdWithTelemetry(id, orgId) {
        return client_1.prisma.deployment.findFirst({
            where: { id, project: { orgId } },
            include: { telemetry: true },
        });
    }
    /** List deployments for a project within an org. */
    async findMany(params) {
        const page = Math.max(1, params.page ?? 1);
        const limit = Math.min(100, Math.max(1, params.limit ?? 20));
        const skip = (page - 1) * limit;
        const where = {
            projectId: params.projectId,
            project: { orgId: params.orgId },
            ...(params.status ? { status: params.status } : {}),
            ...(params.env ? { env: params.env } : {}),
        };
        const [data, total] = await client_1.prisma.$transaction([
            client_1.prisma.deployment.findMany({
                where,
                skip,
                take: limit,
                orderBy: { createdAt: "desc" },
            }),
            client_1.prisma.deployment.count({ where }),
        ]);
        return { data, total };
    }
    /** Get the latest deployment for a project (any status). */
    async findLatest(projectId, orgId) {
        return client_1.prisma.deployment.findFirst({
            where: { projectId, project: { orgId } },
            orderBy: { version: "desc" },
        });
    }
    /** Get the current live deployment for a project. */
    async findLive(projectId, orgId) {
        return client_1.prisma.deployment.findFirst({
            where: {
                projectId,
                project: { orgId },
                status: "LIVE",
            },
        });
    }
    /** Create a new deployment for a project. */
    async create(projectId, orgId, data) {
        // Verify project belongs to the org
        const project = await client_1.prisma.project.findFirst({
            where: { id: projectId, orgId },
        });
        if (!project) {
            throw new Error(`Project ${projectId} not found in org ${orgId}`);
        }
        return client_1.prisma.deployment.create({
            data: {
                ...data,
                project: { connect: { id: projectId } },
            },
        });
    }
    /** Update deployment fields (status, buildLog, etc.). */
    async update(id, orgId, data) {
        const deployment = await client_1.prisma.deployment.findFirst({
            where: { id, project: { orgId } },
        });
        if (!deployment) {
            throw new Error(`Deployment ${id} not found in org ${orgId}`);
        }
        return client_1.prisma.deployment.update({ where: { id }, data });
    }
    /** Update deployment status specifically (convenience method). */
    async updateStatus(id, orgId, status, extra) {
        const deployment = await client_1.prisma.deployment.findFirst({
            where: { id, project: { orgId } },
        });
        if (!deployment) {
            throw new Error(`Deployment ${id} not found in org ${orgId}`);
        }
        return client_1.prisma.deployment.update({
            where: { id },
            data: { status, ...extra },
        });
    }
    /** Delete a deployment (verified via org scope). */
    async delete(id, orgId) {
        const deployment = await client_1.prisma.deployment.findFirst({
            where: { id, project: { orgId } },
        });
        if (!deployment) {
            throw new Error(`Deployment ${id} not found in org ${orgId}`);
        }
        return client_1.prisma.deployment.delete({ where: { id } });
    }
    /** Get the next version number for a project's deployments. */
    async getNextVersion(projectId, orgId) {
        const latest = await this.findLatest(projectId, orgId);
        return (latest?.version ?? 0) + 1;
    }
    // -------------------------------------------------------------------------
    // Telemetry
    // -------------------------------------------------------------------------
    /** Create or update telemetry for a deployment. */
    async upsertTelemetry(deploymentId, orgId, data) {
        // Verify deployment belongs to org
        const deployment = await client_1.prisma.deployment.findFirst({
            where: { id: deploymentId, project: { orgId } },
        });
        if (!deployment) {
            throw new Error(`Deployment ${deploymentId} not found in org ${orgId}`);
        }
        return client_1.prisma.deploymentTelemetry.upsert({
            where: { deploymentId },
            create: {
                ...data,
                deployment: { connect: { id: deploymentId } },
            },
            update: data,
        });
    }
    /** Find telemetry for a deployment. */
    async findTelemetry(deploymentId, orgId) {
        return client_1.prisma.deploymentTelemetry.findFirst({
            where: {
                deploymentId,
                deployment: { project: { orgId } },
            },
        });
    }
}
exports.DeploymentRepository = DeploymentRepository;
//# sourceMappingURL=deployment.repository.js.map