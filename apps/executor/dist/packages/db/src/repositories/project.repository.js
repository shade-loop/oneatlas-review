"use strict";
// =============================================================================
// packages/db/src/repositories/project.repository.ts
// Data-access layer for Project and ProjectEnvVar models.
// Every query is scoped by orgId — multi-tenant, no exceptions.
// =============================================================================
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProjectRepository = void 0;
const client_1 = require("../client");
// ---------------------------------------------------------------------------
// Repository
// ---------------------------------------------------------------------------
class ProjectRepository {
    // -------------------------------------------------------------------------
    // Core CRUD
    // -------------------------------------------------------------------------
    /** Find a project by id, scoped to org. */
    async findById(id, orgId) {
        return client_1.prisma.project.findFirst({
            where: { id, orgId },
        });
    }
    /** Find a project by slug within an org. */
    async findBySlug(slug, orgId) {
        return client_1.prisma.project.findUnique({
            where: { orgId_slug: { orgId, slug } },
        });
    }
    /** Find a project by its unique subdomain. */
    async findBySubdomain(subdomain) {
        return client_1.prisma.project.findUnique({
            where: { subdomain },
        });
    }
    /** List projects for an org with optional status filter. */
    async findMany(params) {
        const page = Math.max(1, params.page ?? 1);
        const limit = Math.min(100, Math.max(1, params.limit ?? 20));
        const skip = (page - 1) * limit;
        const where = {
            orgId: params.orgId,
            ...(params.status ? { status: params.status } : {}),
        };
        const [data, total] = await client_1.prisma.$transaction([
            client_1.prisma.project.findMany({
                where,
                skip,
                take: limit,
                orderBy: { createdAt: "desc" },
            }),
            client_1.prisma.project.count({ where }),
        ]);
        return { data, total };
    }
    /** Create a new project within an org. */
    async create(orgId, data) {
        return client_1.prisma.project.create({
            data: {
                ...data,
                org: { connect: { id: orgId } },
            },
        });
    }
    /** Update a project (must belong to org). */
    async update(id, orgId, data) {
        // Verify ownership first, then update
        const project = await client_1.prisma.project.findFirst({
            where: { id, orgId },
        });
        if (!project) {
            throw new Error(`Project ${id} not found in org ${orgId}`);
        }
        return client_1.prisma.project.update({ where: { id }, data });
    }
    /** Soft-delete by setting status to DELETED. */
    async softDelete(id, orgId) {
        const project = await client_1.prisma.project.findFirst({
            where: { id, orgId },
        });
        if (!project) {
            throw new Error(`Project ${id} not found in org ${orgId}`);
        }
        return client_1.prisma.project.update({
            where: { id },
            data: { status: "DELETED" },
        });
    }
    /** Hard-delete a project (cascades dependents). */
    async delete(id, orgId) {
        const project = await client_1.prisma.project.findFirst({
            where: { id, orgId },
        });
        if (!project) {
            throw new Error(`Project ${id} not found in org ${orgId}`);
        }
        return client_1.prisma.project.delete({ where: { id } });
    }
    /** Count projects in an org, optionally by status. */
    async count(orgId, status) {
        return client_1.prisma.project.count({
            where: { orgId, ...(status ? { status } : {}) },
        });
    }
    // -------------------------------------------------------------------------
    // Project with relations
    // -------------------------------------------------------------------------
    /** Fetch a project with its deployments and workflows. */
    async findByIdWithRelations(id, orgId) {
        return client_1.prisma.project.findFirst({
            where: { id, orgId },
            include: {
                deployments: {
                    select: { id: true, status: true },
                    orderBy: { createdAt: "desc" },
                    take: 10,
                },
                workflows: {
                    select: { id: true, name: true },
                    orderBy: { createdAt: "desc" },
                },
            },
        });
    }
    // -------------------------------------------------------------------------
    // Environment variables (scoped via project → orgId)
    // -------------------------------------------------------------------------
    /** List env vars for a project (after verifying org ownership). */
    async findEnvVars(projectId, orgId) {
        return client_1.prisma.projectEnvVar.findMany({
            where: { project: { id: projectId, orgId } },
            orderBy: { key: "asc" },
        });
    }
    /** Upsert an env var on a project. */
    async upsertEnvVar(projectId, orgId, key, value, isSecret = true) {
        // Verify org ownership
        const project = await client_1.prisma.project.findFirst({
            where: { id: projectId, orgId },
        });
        if (!project) {
            throw new Error(`Project ${projectId} not found in org ${orgId}`);
        }
        return client_1.prisma.projectEnvVar.upsert({
            where: { projectId_key: { projectId, key } },
            create: { projectId, key, value, isSecret },
            update: { value, isSecret },
        });
    }
    /** Delete an env var from a project. */
    async deleteEnvVar(projectId, orgId, key) {
        const project = await client_1.prisma.project.findFirst({
            where: { id: projectId, orgId },
        });
        if (!project) {
            throw new Error(`Project ${projectId} not found in org ${orgId}`);
        }
        return client_1.prisma.projectEnvVar.delete({
            where: { projectId_key: { projectId, key } },
        });
    }
}
exports.ProjectRepository = ProjectRepository;
//# sourceMappingURL=project.repository.js.map