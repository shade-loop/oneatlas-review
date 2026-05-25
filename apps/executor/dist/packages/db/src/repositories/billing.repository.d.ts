import type { OrgPlan } from "@prisma/client";
/** Billing-specific slice of the Organization record. */
export interface BillingInfo {
    orgId: string;
    plan: OrgPlan;
    stripeCustomerId: string | null;
    stripeSubscriptionId: string | null;
    planExpiresAt: Date | null;
    maxApps: number;
    maxWorkflows: number;
    maxMembers: number;
    maxStorageMb: number;
    aiCallsPerMonth: number;
}
export interface UpdatePlanParams {
    plan: OrgPlan;
    stripeCustomerId?: string;
    stripeSubscriptionId?: string;
    planExpiresAt?: Date | null;
}
export interface UpdateQuotasParams {
    maxApps?: number;
    maxWorkflows?: number;
    maxMembers?: number;
    maxStorageMb?: number;
    aiCallsPerMonth?: number;
}
export declare class BillingRepository {
    /** Get billing info for an org. */
    findByOrgId(orgId: string): Promise<BillingInfo | null>;
    /** Get billing info by Stripe customer id. */
    findByStripeCustomerId(stripeCustomerId: string): Promise<BillingInfo | null>;
    /** Get billing info by Stripe subscription id. */
    findByStripeSubscriptionId(stripeSubscriptionId: string): Promise<BillingInfo | null>;
    /** Get the current plan for an org. */
    getPlan(orgId: string): Promise<OrgPlan | null>;
    /** Update the org's plan and Stripe identifiers. */
    updatePlan(orgId: string, params: UpdatePlanParams): Promise<BillingInfo>;
    /** Update quota limits for an org. */
    updateQuotas(orgId: string, params: UpdateQuotasParams): Promise<BillingInfo>;
    /** Link a Stripe customer id to an org. */
    setStripeCustomerId(orgId: string, stripeCustomerId: string): Promise<BillingInfo>;
    /** Link a Stripe subscription id to an org. */
    setStripeSubscriptionId(orgId: string, stripeSubscriptionId: string): Promise<BillingInfo>;
    /** Check whether the org has capacity for another project. */
    canCreateProject(orgId: string): Promise<boolean>;
    /** Check whether the org has capacity for another workflow. */
    canCreateWorkflow(orgId: string): Promise<boolean>;
    /** Check whether the org has capacity for another member. */
    canAddMember(orgId: string): Promise<boolean>;
}
//# sourceMappingURL=billing.repository.d.ts.map