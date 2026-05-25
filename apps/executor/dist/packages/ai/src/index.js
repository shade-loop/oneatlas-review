"use strict";
// =============================================================================
// packages/ai/src/index.ts
//
// The single canonical public entrypoint for OneAtlas AI packages.
// Callers must import from "@oneatlas/ai" directly.
// This is a compatibility shim forwarding to the new modular packages.
// =============================================================================
Object.defineProperty(exports, "__esModule", { value: true });
exports.safeComponentRegistry = exports.previewValidator = exports.sanitizeGeneratedFile = exports.safeFallbackForFile = exports.isLockedGeneratedPath = exports.hasReactHooks = exports.getGoldenTemplateFiles = exports.FORBIDDEN_CONTENT_PATTERNS = exports.GOLDEN_LOCKED_PATH_PREFIXES = exports.GOLDEN_LOCKED_PATH_EXACT = exports.GOLDEN_TEMPLATE_FILES = exports.generatedOutputValidator = exports.runGenerationPipeline = exports.retryService = exports.PIPELINE_STEPS = exports.UnderstandingOrchestrator = exports.ModelRouter = exports.MistralProvider = exports.OpenRouterProvider = exports.GroqProvider = exports.DeepSeekProvider = exports.GeminiProvider = exports.GoogleProvider = exports.OpenAIProvider = exports.ClaudeProvider = exports.AnthropicProvider = exports.invalidateCachedResponse = exports.setCachedResponse = exports.getCachedResponse = exports.getOrgUsageSummary = exports.getOrgUsage = exports.trackUsage = exports.estimateCostCents = exports.getModelCost = exports.getModelId = exports.diagnoseError = exports.AIGatewayError = exports.gateway = exports.AIGateway = void 0;
// Consolidated Gateway Orchestrators
var ai_engine_1 = require("@oneatlas/ai-engine");
Object.defineProperty(exports, "AIGateway", { enumerable: true, get: function () { return ai_engine_1.AIGateway; } });
Object.defineProperty(exports, "gateway", { enumerable: true, get: function () { return ai_engine_1.gateway; } });
var ai_engine_2 = require("@oneatlas/ai-engine");
Object.defineProperty(exports, "AIGatewayError", { enumerable: true, get: function () { return ai_engine_2.AIGatewayError; } });
Object.defineProperty(exports, "diagnoseError", { enumerable: true, get: function () { return ai_engine_2.diagnoseError; } });
// Model Registry Helpers
var ai_engine_3 = require("@oneatlas/ai-engine");
Object.defineProperty(exports, "getModelId", { enumerable: true, get: function () { return ai_engine_3.getModelId; } });
Object.defineProperty(exports, "getModelCost", { enumerable: true, get: function () { return ai_engine_3.getModelCost; } });
Object.defineProperty(exports, "estimateCostCents", { enumerable: true, get: function () { return ai_engine_3.estimateCostCents; } });
// Usage Tracking & Redis Analytics
var ai_engine_4 = require("@oneatlas/ai-engine");
Object.defineProperty(exports, "trackUsage", { enumerable: true, get: function () { return ai_engine_4.trackUsage; } });
Object.defineProperty(exports, "getOrgUsage", { enumerable: true, get: function () { return ai_engine_4.getOrgUsage; } });
Object.defineProperty(exports, "getOrgUsageSummary", { enumerable: true, get: function () { return ai_engine_4.getOrgUsageSummary; } });
// Cache Utilities
var cache_engine_1 = require("@oneatlas/cache-engine");
Object.defineProperty(exports, "getCachedResponse", { enumerable: true, get: function () { return cache_engine_1.getCachedResponse; } });
Object.defineProperty(exports, "setCachedResponse", { enumerable: true, get: function () { return cache_engine_1.setCachedResponse; } });
Object.defineProperty(exports, "invalidateCachedResponse", { enumerable: true, get: function () { return cache_engine_1.invalidateCachedResponse; } });
// Consolidated Providers (with Backwards Compatible Aliases)
var ai_engine_5 = require("@oneatlas/ai-engine");
Object.defineProperty(exports, "AnthropicProvider", { enumerable: true, get: function () { return ai_engine_5.ClaudeProvider; } });
Object.defineProperty(exports, "ClaudeProvider", { enumerable: true, get: function () { return ai_engine_5.ClaudeProvider; } });
var ai_engine_6 = require("@oneatlas/ai-engine");
Object.defineProperty(exports, "OpenAIProvider", { enumerable: true, get: function () { return ai_engine_6.OpenAIProvider; } });
var ai_engine_7 = require("@oneatlas/ai-engine");
Object.defineProperty(exports, "GoogleProvider", { enumerable: true, get: function () { return ai_engine_7.GeminiProvider; } });
Object.defineProperty(exports, "GeminiProvider", { enumerable: true, get: function () { return ai_engine_7.GeminiProvider; } });
var ai_engine_8 = require("@oneatlas/ai-engine");
Object.defineProperty(exports, "DeepSeekProvider", { enumerable: true, get: function () { return ai_engine_8.DeepSeekProvider; } });
var ai_engine_9 = require("@oneatlas/ai-engine");
Object.defineProperty(exports, "GroqProvider", { enumerable: true, get: function () { return ai_engine_9.GroqProvider; } });
var ai_engine_10 = require("@oneatlas/ai-engine");
Object.defineProperty(exports, "OpenRouterProvider", { enumerable: true, get: function () { return ai_engine_10.OpenRouterProvider; } });
var ai_engine_11 = require("@oneatlas/ai-engine");
Object.defineProperty(exports, "MistralProvider", { enumerable: true, get: function () { return ai_engine_11.MistralProvider; } });
// Team 3 Synthesis/Understanding Engine Exports
var ai_engine_12 = require("@oneatlas/ai-engine");
Object.defineProperty(exports, "ModelRouter", { enumerable: true, get: function () { return ai_engine_12.ModelRouter; } });
var ai_engine_13 = require("@oneatlas/ai-engine");
Object.defineProperty(exports, "UnderstandingOrchestrator", { enumerable: true, get: function () { return ai_engine_13.UnderstandingOrchestrator; } });
var workflow_engine_1 = require("@oneatlas/workflow-engine");
Object.defineProperty(exports, "PIPELINE_STEPS", { enumerable: true, get: function () { return workflow_engine_1.PIPELINE_STEPS; } });
var workflow_engine_2 = require("@oneatlas/workflow-engine");
Object.defineProperty(exports, "retryService", { enumerable: true, get: function () { return workflow_engine_2.retryService; } });
var workflow_engine_3 = require("@oneatlas/workflow-engine");
Object.defineProperty(exports, "runGenerationPipeline", { enumerable: true, get: function () { return workflow_engine_3.runGenerationPipeline; } });
// Validation
var validation_engine_1 = require("@oneatlas/validation-engine");
Object.defineProperty(exports, "generatedOutputValidator", { enumerable: true, get: function () { return validation_engine_1.generatedOutputValidator; } });
var ai_engine_14 = require("@oneatlas/ai-engine");
Object.defineProperty(exports, "GOLDEN_TEMPLATE_FILES", { enumerable: true, get: function () { return ai_engine_14.GOLDEN_TEMPLATE_FILES; } });
Object.defineProperty(exports, "GOLDEN_LOCKED_PATH_EXACT", { enumerable: true, get: function () { return ai_engine_14.GOLDEN_LOCKED_PATH_EXACT; } });
Object.defineProperty(exports, "GOLDEN_LOCKED_PATH_PREFIXES", { enumerable: true, get: function () { return ai_engine_14.GOLDEN_LOCKED_PATH_PREFIXES; } });
Object.defineProperty(exports, "FORBIDDEN_CONTENT_PATTERNS", { enumerable: true, get: function () { return ai_engine_14.FORBIDDEN_CONTENT_PATTERNS; } });
Object.defineProperty(exports, "getGoldenTemplateFiles", { enumerable: true, get: function () { return ai_engine_14.getGoldenTemplateFiles; } });
Object.defineProperty(exports, "hasReactHooks", { enumerable: true, get: function () { return ai_engine_14.hasReactHooks; } });
Object.defineProperty(exports, "isLockedGeneratedPath", { enumerable: true, get: function () { return ai_engine_14.isLockedGeneratedPath; } });
Object.defineProperty(exports, "safeFallbackForFile", { enumerable: true, get: function () { return ai_engine_14.safeFallbackForFile; } });
Object.defineProperty(exports, "sanitizeGeneratedFile", { enumerable: true, get: function () { return ai_engine_14.sanitizeGeneratedFile; } });
// Phase 2: Preview Validation & Safe Component Registry
var validation_engine_2 = require("@oneatlas/validation-engine");
Object.defineProperty(exports, "previewValidator", { enumerable: true, get: function () { return validation_engine_2.previewValidator; } });
var validation_engine_3 = require("@oneatlas/validation-engine");
Object.defineProperty(exports, "safeComponentRegistry", { enumerable: true, get: function () { return validation_engine_3.safeComponentRegistry; } });
//# sourceMappingURL=index.js.map