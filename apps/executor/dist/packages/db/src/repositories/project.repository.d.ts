import type { Prisma, Project, ProjectEnvVar, ProjectStatus } from "@prisma/client";
export interface FindProjectsParams {
    orgId: string;
    status?: ProjectStatus;
    page?: number;
    limit?: number;
}
export interface ProjectWithRelations extends Project {
    deployments?: {
        id: string;
        status: string;
    }[];
    workflows?: {
        id: string;
        name: string;
    }[];
}
export declare class ProjectRepository {
    /** Find a project by id, scoped to org. */
    findById(id: string, orgId: string): Promise<Project | null>;
    /** Find a project by slug within an org. */
    findBySlug(slug: string, orgId: string): Promise<Project | null>;
    /** Find a project by its unique subdomain. */
    findBySubdomain(subdomain: string): Promise<Project | null>;
    /** List projects for an org with optional status filter. */
    findMany(params: FindProjectsParams): Promise<{
        data: Project[];
        total: number;
    }>;
    /** Create a new project within an org. */
    create(orgId: string, data: Omit<Prisma.ProjectCreateInput, "org">): Promise<Project>;
    /** Update a project (must belong to org). */
    update(id: string, orgId: string, data: Prisma.ProjectUpdateInput): Promise<Project>;
    /** Soft-delete by setting status to DELETED. */
    softDelete(id: string, orgId: string): Promise<Project>;
    /** Hard-delete a project (cascades dependents). */
    delete(id: string, orgId: string): Promise<Project>;
    /** Count projects in an org, optionally by status. */
    count(orgId: string, status?: ProjectStatus): Promise<number>;
    /** Fetch a project with its deployments and workflows. */
    findByIdWithRelations(id: string, orgId: string): Promise<ProjectWithRelations | null>;
    /** List env vars for a project (after verifying org ownership). */
    findEnvVars(projectId: string, orgId: string): Promise<ProjectEnvVar[]>;
    /** Upsert an env var on a project. */
    upsertEnvVar(projectId: string, orgId: string, key: string, value: string, isSecret?: boolean): Promise<ProjectEnvVar>;
    /** Delete an env var from a project. */
    deleteEnvVar(projectId: string, orgId: string, key: string): Promise<ProjectEnvVar>;
}
//# sourceMappingURL=project.repository.d.ts.map