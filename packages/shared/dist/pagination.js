// =============================================================================
// packages/shared/src/pagination.ts
// Generic pagination helpers — shared across all packages.
// =============================================================================
/**
 * Build Prisma skip/take args from page/limit params.
 * Used for offset-based pagination (admin tables, lists).
 */
export function buildOffsetArgs(params) {
    const page = Math.max(1, params.page ?? 1);
    const limit = Math.min(100, Math.max(1, params.limit ?? 20));
    const skip = (page - 1) * limit;
    return { skip, take: limit, page, limit };
}
/**
 * Wrap a query result with pagination metadata.
 */
export function paginateResult(data, total, page, limit) {
    const totalPages = Math.ceil(total / limit);
    return {
        data,
        pagination: {
            total,
            page,
            limit,
            totalPages,
            hasNext: page < totalPages,
            hasPrev: page > 1,
        },
    };
}
//# sourceMappingURL=pagination.js.map