import type { Prisma, User, UserSession, OrgMember } from "@prisma/client";
export interface FindUsersInOrgParams {
    orgId: string;
    page?: number;
    limit?: number;
}
export interface UserWithMembership extends User {
    memberships: OrgMember[];
}
export declare class UserRepository {
    /** Find a user by their internal id. */
    findById(id: string): Promise<User | null>;
    /** Find a user by Clerk external id. */
    findByClerkId(clerkId: string): Promise<User | null>;
    /** Find a user by email address. */
    findByEmail(email: string): Promise<User | null>;
    /** Create a new user record. */
    create(data: Prisma.UserCreateInput): Promise<User>;
    /** Update an existing user. */
    update(id: string, data: Prisma.UserUpdateInput): Promise<User>;
    /** Hard-delete a user by id. */
    delete(id: string): Promise<User>;
    /** List all users that belong to a given org. */
    findByOrgId(orgId: string, params?: {
        page?: number;
        limit?: number;
    }): Promise<{
        data: User[];
        total: number;
    }>;
    /** Find a single user within an org (confirms membership). */
    findByIdInOrg(id: string, orgId: string): Promise<User | null>;
    /** Create a user session record. */
    createSession(data: Prisma.UserSessionCreateInput): Promise<UserSession>;
    /** Delete a session by Clerk session id. */
    deleteSessionByClerkId(clerkSession: string): Promise<UserSession>;
    /** Update user's lastActiveAt timestamp. */
    touch(id: string): Promise<User>;
}
//# sourceMappingURL=user.repository.d.ts.map