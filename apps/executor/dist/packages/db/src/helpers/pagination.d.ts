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
export interface CursorResult<T> {
    data: T[];
    nextCursor: string | null;
    hasMore: boolean;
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
 * Wrap a Prisma query result with pagination metadata.
 */
export declare function paginateResult<T>(data: T[], total: number, page: number, limit: number): PaginatedResult<T>;
/**
 * Build cursor-based pagination args for Prisma.
 * More efficient for large datasets / infinite scroll.
 */
export declare function buildCursorArgs(cursor?: string, limit?: number): {
    cursor?: {
        id: string;
    } | undefined;
    skip?: number | undefined;
    take: number;
};
/**
 * Build a cursor-based result from a raw Prisma array.
 * Pass take+1 items; this slices and computes hasMore.
 */
export declare function cursorResult<T extends {
    id: string;
}>(items: T[], limit: number): CursorResult<T>;
//# sourceMappingURL=pagination.d.ts.map