"use strict";
// =============================================================================
// packages/db/src/index.ts
// Single entry point for the @oneatlas/db package.
// =============================================================================
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = exports.prisma = void 0;
// Prisma client
var client_1 = require("./client");
Object.defineProperty(exports, "prisma", { enumerable: true, get: function () { return client_1.prisma; } });
var client_2 = require("./client");
Object.defineProperty(exports, "default", { enumerable: true, get: function () { return __importDefault(client_2).default; } });
// Helpers
__exportStar(require("./helpers/pagination"), exports);
__exportStar(require("./helpers/audit"), exports);
// Repositories
__exportStar(require("./repositories/user.repository"), exports);
__exportStar(require("./repositories/project.repository"), exports);
__exportStar(require("./repositories/entity.repository"), exports);
__exportStar(require("./repositories/workflow.repository"), exports);
__exportStar(require("./repositories/deployment.repository"), exports);
__exportStar(require("./repositories/billing.repository"), exports);
//# sourceMappingURL=index.js.map