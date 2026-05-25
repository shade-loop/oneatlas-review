"use strict";
// =============================================================================
// packages/db/src/repositories/user.repository.ts
// Data-access layer for User and related auth models.
// All membership queries are scoped by orgId (multi-tenant).
// =============================================================================
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRepository = void 0;
const client_1 = require("../client");
// ---------------------------------------------------------------------------
// Repository
// ---------------------------------------------------------------------------
class UserRepository {
    // -------------------------------------------------------------------------
    // Core CRUD
    // -------------------------------------------------------------------------
    /** Find a user by their internal id. */
    async findById(id) {
        return client_1.prisma.user.findUnique({ where: { id } });
    }
    /** Find a user by Clerk external id. */
    async findByClerkId(clerkId) {
        return client_1.prisma.user.findUnique({ where: { clerkId } });
    }
    /** Find a user by email address. */
    async findByEmail(email) {
        return client_1.prisma.user.findUnique({ where: { email } });
    }
    /** Create a new user record. */
    async create(data) {
        return client_1.prisma.user.create({ data });
    }
    /** Update an existing user. */
    async update(id, data) {
        return client_1.prisma.user.update({ where: { id }, data });
    }
    /** Hard-delete a user by id. */
    async delete(id) {
        return client_1.prisma.user.delete({ where: { id } });
    }
    // -------------------------------------------------------------------------
    // Org-scoped queries (multi-tenant)
    // -------------------------------------------------------------------------
    /** List all users that belong to a given org. */
    async findByOrgId(orgId, params = {}) {
        const page = Math.max(1, params.page ?? 1);
        const limit = Math.min(100, Math.max(1, params.limit ?? 20));
        const skip = (page - 1) * limit;
        const [data, total] = await client_1.prisma.$transaction([
            client_1.prisma.user.findMany({
                where: { memberships: { some: { orgId } } },
                skip,
                take: limit,
                orderBy: { createdAt: "desc" },
            }),
            client_1.prisma.user.count({
                where: { memberships: { some: { orgId } } },
            }),
        ]);
        return { data, total };
    }
    /** Find a single user within an org (confirms membership). */
    async findByIdInOrg(id, orgId) {
        return client_1.prisma.user.findFirst({
            where: {
                id,
                memberships: { some: { orgId } },
            },
        });
    }
    // -------------------------------------------------------------------------
    // Sessions
    // -------------------------------------------------------------------------
    /** Create a user session record. */
    async createSession(data) {
        return client_1.prisma.userSession.create({ data });
    }
    /** Delete a session by Clerk session id. */
    async deleteSessionByClerkId(clerkSession) {
        return client_1.prisma.userSession.delete({ where: { clerkSession } });
    }
    /** Update user's lastActiveAt timestamp. */
    async touch(id) {
        return client_1.prisma.user.update({
            where: { id },
            data: { lastActiveAt: new Date() },
        });
    }
}
exports.UserRepository = UserRepository;
//# sourceMappingURL=user.repository.js.map