import type { Prisma, Workflow, WorkflowRun, WorkflowStatus, WorkflowRunStatus } from "@prisma/client";
export interface FindWorkflowsParams {
    orgId: string;
    projectId: string;
    status?: WorkflowStatus;
    page?: number;
    limit?: number;
}
export interface FindWorkflowRunsParams {
    orgId: string;
    workflowId: string;
    status?: WorkflowRunStatus;
    page?: number;
    limit?: number;
}
export interface WorkflowWithRuns extends Workflow {
    runs: WorkflowRun[];
}
export declare class WorkflowRepository {
    /** Find a workflow by id, scoped to org via project. */
    findById(id: string, orgId: string): Promise<Workflow | null>;
    /** List workflows for a project within an org. */
    findMany(params: FindWorkflowsParams): Promise<{
        data: Workflow[];
        total: number;
    }>;
    /** Create a workflow under a project (org-scoped). */
    create(projectId: string, orgId: string, data: Omit<Prisma.WorkflowCreateInput, "project">): Promise<Workflow>;
    /** Update a workflow (verified via org scope). */
    update(id: string, orgId: string, data: Prisma.WorkflowUpdateInput): Promise<Workflow>;
    /** Delete a workflow (verified via org scope). */
    delete(id: string, orgId: string): Promise<Workflow>;
    /** Find a workflow with its recent runs. */
    findByIdWithRuns(id: string, orgId: string, runLimit?: number): Promise<WorkflowWithRuns | null>;
    /** Find a workflow run by id, scoped by orgId. */
    findRunById(runId: string, orgId: string): Promise<WorkflowRun | null>;
    /** List runs for a workflow, scoped by orgId. */
    findRuns(params: FindWorkflowRunsParams): Promise<{
        data: WorkflowRun[];
        total: number;
    }>;
    /** Create a workflow run. */
    createRun(workflowId: string, orgId: string, data?: Omit<Prisma.WorkflowRunCreateInput, "workflow" | "orgId">): Promise<WorkflowRun>;
    /** Update a workflow run status and optional output data. */
    updateRun(runId: string, orgId: string, data: Prisma.WorkflowRunUpdateInput): Promise<WorkflowRun>;
    /**
     * Increment the totalRuns counter and the success/failed counter
     * on the parent workflow. Called after a run completes.
     */
    incrementRunStats(workflowId: string, orgId: string, outcome: "success" | "failed"): Promise<Workflow>;
}
//# sourceMappingURL=workflow.repository.d.ts.map