import type { Prisma, Deployment, DeploymentTelemetry, DeploymentStatus, DeploymentEnv } from "@prisma/client";
export interface FindDeploymentsParams {
    orgId: string;
    projectId: string;
    status?: DeploymentStatus;
    env?: DeploymentEnv;
    page?: number;
    limit?: number;
}
export interface DeploymentWithTelemetry extends Deployment {
    telemetry: DeploymentTelemetry | null;
}
export declare class DeploymentRepository {
    /** Find a deployment by id, scoped to org via project. */
    findById(id: string, orgId: string): Promise<Deployment | null>;
    /** Find a deployment with its telemetry record. */
    findByIdWithTelemetry(id: string, orgId: string): Promise<DeploymentWithTelemetry | null>;
    /** List deployments for a project within an org. */
    findMany(params: FindDeploymentsParams): Promise<{
        data: Deployment[];
        total: number;
    }>;
    /** Get the latest deployment for a project (any status). */
    findLatest(projectId: string, orgId: string): Promise<Deployment | null>;
    /** Get the current live deployment for a project. */
    findLive(projectId: string, orgId: string): Promise<Deployment | null>;
    /** Create a new deployment for a project. */
    create(projectId: string, orgId: string, data: Omit<Prisma.DeploymentCreateInput, "project">): Promise<Deployment>;
    /** Update deployment fields (status, buildLog, etc.). */
    update(id: string, orgId: string, data: Prisma.DeploymentUpdateInput): Promise<Deployment>;
    /** Update deployment status specifically (convenience method). */
    updateStatus(id: string, orgId: string, status: DeploymentStatus, extra?: {
        errorMessage?: string;
        deployedUrl?: string;
        deployedAt?: Date;
    }): Promise<Deployment>;
    /** Delete a deployment (verified via org scope). */
    delete(id: string, orgId: string): Promise<Deployment>;
    /** Get the next version number for a project's deployments. */
    getNextVersion(projectId: string, orgId: string): Promise<number>;
    /** Create or update telemetry for a deployment. */
    upsertTelemetry(deploymentId: string, orgId: string, data: Omit<Prisma.DeploymentTelemetryCreateInput, "deployment">): Promise<DeploymentTelemetry>;
    /** Find telemetry for a deployment. */
    findTelemetry(deploymentId: string, orgId: string): Promise<DeploymentTelemetry | null>;
}
//# sourceMappingURL=deployment.repository.d.ts.map