"use strict";
// =============================================================================
// packages/db/src/client.ts
// Prisma client singleton — prevents too many connections in serverless/dev.
// Uses a global cache so Next.js HMR doesn't create a new client each reload.
// =============================================================================
Object.defineProperty(exports, "__esModule", { value: true });
exports.prisma = void 0;
const client_1 = require("@prisma/client");
const globalForPrisma = globalThis;
function createPrismaClient() {
    return new client_1.PrismaClient({
        log: process.env.NODE_ENV === "development"
            ? ["query", "error", "warn"]
            : ["error"],
        errorFormat: "pretty",
    });
}
exports.prisma = globalForPrisma.prisma ?? createPrismaClient();
if (process.env.NODE_ENV !== "production") {
    globalForPrisma.prisma = exports.prisma;
}
exports.default = exports.prisma;
//# sourceMappingURL=client.js.map