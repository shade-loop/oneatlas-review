export interface PaginationParams {
    page?: number;
    limit?: number;
    cursor?: string;
}
export interface PaginatedResult<T> {
    data: T[];
    pagination: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
        hasNext: boolean;
        hasPrev: boolean;
    };
}
/**
 * Build Prisma skip/take args from page/limit params.
 * Used for offset-based pagination (admin tables, lists).
 */
export declare function buildOffsetArgs(params: PaginationParams): {
    skip: number;
    take: number;
    page: number;
    limit: number;
};
/**
 * Wrap a query result with pagination metadata.
 */
export declare function paginateResult<T>(data: T[], total: number, page: number, limit: number): PaginatedResult<T>;
//# sourceMappingURL=pagination.d.ts.map