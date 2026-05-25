"use strict";
// =============================================================================
// packages/db/src/repositories/entity.repository.ts
// Data-access layer for Entity definitions within a Project.
//
// NOTE: There is no dedicated `Entity` table in the current schema.
// Entity definitions are stored inside `Project.metadata` (JSON) or
// `Project.generatedCode` (JSON). This repository encapsulates access to
// that data so consumers don't depend on the storage format.
// When a dedicated Entity model is added to the schema, swap the
// implementation here — callers won't need to change.
//
// All queries are scoped by orgId via the parent Project.
// =============================================================================
Object.defineProperty(exports, "__esModule", { value: true });
exports.EntityRepository = void 0;
const client_1 = require("../client");
// ---------------------------------------------------------------------------
// Repository
// ---------------------------------------------------------------------------
class EntityRepository {
    // -------------------------------------------------------------------------
    // Read
    // -------------------------------------------------------------------------
    /** List all entity definitions for a project. */
    async findByProjectId(projectId, orgId) {
        const project = await client_1.prisma.project.findFirst({
            where: { id: projectId, orgId },
            select: { metadata: true },
        });
        if (!project) {
            throw new Error(`Project ${projectId} not found in org ${orgId}`);
        }
        const metadata = project.metadata;
        return metadata?.entities ?? [];
    }
    /** Find a single entity definition by name. */
    async findByName(projectId, orgId, entityName) {
        const entities = await this.findByProjectId(projectId, orgId);
        return entities.find((e) => e.name === entityName) ?? null;
    }
    // -------------------------------------------------------------------------
    // Write (JSON patch on Project.metadata)
    // -------------------------------------------------------------------------
    /** Add or replace an entity definition in the project metadata. */
    async upsert(projectId, orgId, entity) {
        const project = await client_1.prisma.project.findFirst({
            where: { id: projectId, orgId },
            select: { id: true, metadata: true },
        });
        if (!project) {
            throw new Error(`Project ${projectId} not found in org ${orgId}`);
        }
        const metadata = project.metadata ?? {};
        const entities = metadata.entities ?? [];
        const idx = entities.findIndex((e) => e.name === entity.name);
        if (idx >= 0) {
            entities[idx] = entity;
        }
        else {
            entities.push(entity);
        }
        await client_1.prisma.project.update({
            where: { id: projectId },
            data: {
                metadata: { ...metadata, entities },
            },
        });
        return entity;
    }
    /** Remove an entity definition by name. */
    async deleteByName(projectId, orgId, entityName) {
        const project = await client_1.prisma.project.findFirst({
            where: { id: projectId, orgId },
            select: { id: true, metadata: true },
        });
        if (!project) {
            throw new Error(`Project ${projectId} not found in org ${orgId}`);
        }
        const metadata = project.metadata ?? {};
        const entities = metadata.entities ?? [];
        const filtered = entities.filter((e) => e.name !== entityName);
        await client_1.prisma.project.update({
            where: { id: projectId },
            data: {
                metadata: {
                    ...metadata,
                    entities: filtered,
                },
            },
        });
    }
    /** Replace all entity definitions for a project at once. */
    async replaceAll(projectId, orgId, entities) {
        const project = await client_1.prisma.project.findFirst({
            where: { id: projectId, orgId },
            select: { id: true, metadata: true },
        });
        if (!project) {
            throw new Error(`Project ${projectId} not found in org ${orgId}`);
        }
        const metadata = project.metadata ?? {};
        await client_1.prisma.project.update({
            where: { id: projectId },
            data: {
                metadata: { ...metadata, entities },
            },
        });
        return entities;
    }
}
exports.EntityRepository = EntityRepository;
//# sourceMappingURL=entity.repository.js.map