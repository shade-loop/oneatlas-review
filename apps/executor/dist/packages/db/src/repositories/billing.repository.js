"use strict";
// =============================================================================
// packages/db/src/repositories/billing.repository.ts
// Data-access layer for billing-related data on Organization.
//
// NOTE: There is no dedicated Billing table in the current schema.
// Billing state (plan, Stripe IDs, quotas, expiry) lives directly on the
// Organization model. This repository encapsulates those fields so
// consumers don't need to know the storage layout. When a dedicated
// Billing/Subscription model is added, swap the implementation here.
//
// All queries are scoped by orgId.
// =============================================================================
Object.defineProperty(exports, "__esModule", { value: true });
exports.BillingRepository = void 0;
const client_1 = require("../client");
// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
const BILLING_SELECT = {
    id: true,
    plan: true,
    stripeCustomerId: true,
    stripeSubscriptionId: true,
    planExpiresAt: true,
    maxApps: true,
    maxWorkflows: true,
    maxMembers: true,
    maxStorageMb: true,
    aiCallsPerMonth: true,
};
function toBillingInfo(org) {
    return {
        orgId: org.id,
        plan: org.plan,
        stripeCustomerId: org.stripeCustomerId,
        stripeSubscriptionId: org.stripeSubscriptionId,
        planExpiresAt: org.planExpiresAt,
        maxApps: org.maxApps,
        maxWorkflows: org.maxWorkflows,
        maxMembers: org.maxMembers,
        maxStorageMb: org.maxStorageMb,
        aiCallsPerMonth: org.aiCallsPerMonth,
    };
}
// ---------------------------------------------------------------------------
// Repository
// ---------------------------------------------------------------------------
class BillingRepository {
    // -------------------------------------------------------------------------
    // Read
    // -------------------------------------------------------------------------
    /** Get billing info for an org. */
    async findByOrgId(orgId) {
        const org = await client_1.prisma.organization.findUnique({
            where: { id: orgId },
            select: BILLING_SELECT,
        });
        return org ? toBillingInfo(org) : null;
    }
    /** Get billing info by Stripe customer id. */
    async findByStripeCustomerId(stripeCustomerId) {
        const org = await client_1.prisma.organization.findUnique({
            where: { stripeCustomerId },
            select: BILLING_SELECT,
        });
        return org ? toBillingInfo(org) : null;
    }
    /** Get billing info by Stripe subscription id. */
    async findByStripeSubscriptionId(stripeSubscriptionId) {
        const org = await client_1.prisma.organization.findUnique({
            where: { stripeSubscriptionId },
            select: BILLING_SELECT,
        });
        return org ? toBillingInfo(org) : null;
    }
    /** Get the current plan for an org. */
    async getPlan(orgId) {
        const org = await client_1.prisma.organization.findUnique({
            where: { id: orgId },
            select: { plan: true },
        });
        return org?.plan ?? null;
    }
    // -------------------------------------------------------------------------
    // Write
    // -------------------------------------------------------------------------
    /** Update the org's plan and Stripe identifiers. */
    async updatePlan(orgId, params) {
        const org = await client_1.prisma.organization.update({
            where: { id: orgId },
            data: {
                plan: params.plan,
                ...(params.stripeCustomerId !== undefined
                    ? { stripeCustomerId: params.stripeCustomerId }
                    : {}),
                ...(params.stripeSubscriptionId !== undefined
                    ? { stripeSubscriptionId: params.stripeSubscriptionId }
                    : {}),
                ...(params.planExpiresAt !== undefined
                    ? { planExpiresAt: params.planExpiresAt }
                    : {}),
            },
            select: BILLING_SELECT,
        });
        return toBillingInfo(org);
    }
    /** Update quota limits for an org. */
    async updateQuotas(orgId, params) {
        const org = await client_1.prisma.organization.update({
            where: { id: orgId },
            data: {
                ...(params.maxApps !== undefined ? { maxApps: params.maxApps } : {}),
                ...(params.maxWorkflows !== undefined
                    ? { maxWorkflows: params.maxWorkflows }
                    : {}),
                ...(params.maxMembers !== undefined
                    ? { maxMembers: params.maxMembers }
                    : {}),
                ...(params.maxStorageMb !== undefined
                    ? { maxStorageMb: params.maxStorageMb }
                    : {}),
                ...(params.aiCallsPerMonth !== undefined
                    ? { aiCallsPerMonth: params.aiCallsPerMonth }
                    : {}),
            },
            select: BILLING_SELECT,
        });
        return toBillingInfo(org);
    }
    /** Link a Stripe customer id to an org. */
    async setStripeCustomerId(orgId, stripeCustomerId) {
        const org = await client_1.prisma.organization.update({
            where: { id: orgId },
            data: { stripeCustomerId },
            select: BILLING_SELECT,
        });
        return toBillingInfo(org);
    }
    /** Link a Stripe subscription id to an org. */
    async setStripeSubscriptionId(orgId, stripeSubscriptionId) {
        const org = await client_1.prisma.organization.update({
            where: { id: orgId },
            data: { stripeSubscriptionId },
            select: BILLING_SELECT,
        });
        return toBillingInfo(org);
    }
    // -------------------------------------------------------------------------
    // Quota checks
    // -------------------------------------------------------------------------
    /** Check whether the org has capacity for another project. */
    async canCreateProject(orgId) {
        const [org, count] = await client_1.prisma.$transaction([
            client_1.prisma.organization.findUnique({
                where: { id: orgId },
                select: { maxApps: true },
            }),
            client_1.prisma.project.count({
                where: { orgId, status: { not: "DELETED" } },
            }),
        ]);
        if (!org)
            return false;
        return count < org.maxApps;
    }
    /** Check whether the org has capacity for another workflow. */
    async canCreateWorkflow(orgId) {
        const [org, count] = await client_1.prisma.$transaction([
            client_1.prisma.organization.findUnique({
                where: { id: orgId },
                select: { maxWorkflows: true },
            }),
            client_1.prisma.workflow.count({
                where: { project: { orgId }, status: { not: "ARCHIVED" } },
            }),
        ]);
        if (!org)
            return false;
        return count < org.maxWorkflows;
    }
    /** Check whether the org has capacity for another member. */
    async canAddMember(orgId) {
        const [org, count] = await client_1.prisma.$transaction([
            client_1.prisma.organization.findUnique({
                where: { id: orgId },
                select: { maxMembers: true },
            }),
            client_1.prisma.orgMember.count({ where: { orgId } }),
        ]);
        if (!org)
            return false;
        return count < org.maxMembers;
    }
}
exports.BillingRepository = BillingRepository;
//# sourceMappingURL=billing.repository.js.map