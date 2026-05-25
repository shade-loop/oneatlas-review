"use strict";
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
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv = __importStar(require("dotenv"));
const path = __importStar(require("path"));
// Load environment variables FIRST before any other imports that may read env
dotenv.config({ path: path.resolve(__dirname, '../../../.env') });
const redis_1 = require("@upstash/redis");
const db_1 = require("@oneatlas/db");
const process_registry_1 = require("./process.registry");
const workspace_manager_1 = require("./workspace.manager");
const process_executor_1 = require("./process.executor");
const db_provisioner_1 = require("./db.provisioner");
const proxy_router_1 = require("./proxy.router");
const cleanup_sweeper_1 = require("./cleanup.sweeper");
const error_classifier_1 = require("./error.classifier");
const repair_engine_1 = __importDefault(require("./repair.engine"));
const runtime_monitor_1 = __importDefault(require("./runtime.monitor"));
const telemetry_manager_1 = __importDefault(require("./telemetry/telemetry.manager"));
const redis = new redis_1.Redis({
    url: process.env.UPSTASH_REDIS_REST_URL || '',
    token: process.env.UPSTASH_REDIS_REST_TOKEN || ''
});
// Module-scoped component instances (assigned in main before use)
let errorClassifier;
let repairEngine;
let telemetry;
let runtimeMonitor;
// ─────────────────────────────────────────────────────────────────────────────
// MAIN ENTRY POINT
// ─────────────────────────────────────────────────────────────────────────────
async function main() {
    console.log('================================================================');
    console.log('                OneAtlas Execution Engine                       ');
    console.log('================================================================');
    // Initialize core services
    const registry = new process_registry_1.ProcessRegistry();
    const workspaceManager = new workspace_manager_1.WorkspaceManager();
    const executor = new process_executor_1.ProcessExecutor(registry, workspaceManager);
    const dbProvisioner = new db_provisioner_1.DbProvisioner();
    // Initialize Stage 2 self-healing components
    errorClassifier = new error_classifier_1.ErrorClassifier();
    repairEngine = new repair_engine_1.default();
    telemetry = new telemetry_manager_1.default(db_1.prisma);
    runtimeMonitor = new runtime_monitor_1.default(registry, executor);
    runtimeMonitor.start();
    // Warm node_modules base template (runs pnpm install if needed)
    workspaceManager.ensureBaseTemplateWarmed();
    // Start HTTP reverse proxy on port 3002
    const proxyRouter = new proxy_router_1.ProxyRouter(registry, workspaceManager, executor, 3002);
    proxyRouter.start();
    // Start cleanup sweeper for idle / zombie processes
    const sweeper = new cleanup_sweeper_1.CleanupSweeper(registry, workspaceManager);
    sweeper.start();
    console.log('[Executor] Polling Redis queue:deploy for tasks...');
    // ── WORKER LOOP ─────────────────────────────────────────────────────────────
    while (true) {
        try {
            const rawJob = await redis.lmove('queue:deploy', 'queue:deploy:processing', 'right', 'left');
            if (!rawJob) {
                await new Promise((resolve) => setTimeout(resolve, 2000));
                continue;
            }
            console.log('[Executor] Dequeued task:', JSON.stringify(rawJob));
            const job = (typeof rawJob === 'string' ? JSON.parse(rawJob) : rawJob);
            const { deploymentId } = job.payload;
            await processDeployment(deploymentId, executor, dbProvisioner, workspaceManager, registry, rawJob);
        }
        catch (loopError) {
            console.error('[Executor] Worker loop error:', loopError);
            await new Promise((resolve) => setTimeout(resolve, 5000));
        }
    }
}
// ─────────────────────────────────────────────────────────────────────────────
// DEPLOYMENT HANDLER
// ─────────────────────────────────────────────────────────────────────────────
async function processDeployment(deploymentId, executor, dbProvisioner, workspaceManager, registry, rawJob) {
    const startTime = Date.now();
    let logBuffer = '';
    const appendLog = (source, line) => {
        const formatted = `[${new Date().toISOString()}] [${source.toUpperCase()}] ${line}\n`;
        logBuffer += formatted;
        console.log(`[${deploymentId}] ${formatted.trim()}`);
    };
    const publishEvent = async (event, details) => {
        const payload = JSON.stringify({ event, details, timestamp: new Date().toISOString() });
        await redis.publish(`events:deployment:${deploymentId}`, payload);
        await db_1.prisma.deployment.update({
            where: { id: deploymentId },
            data: { buildLog: logBuffer }
        });
    };
    try {
        // 1. Fetch deployment record
        const deployment = await db_1.prisma.deployment.findUnique({
            where: { id: deploymentId },
            include: { project: true }
        });
        if (!deployment) {
            appendLog('stderr', `Deployment ${deploymentId} not found.`);
            await redis.lrem('queue:deploy:processing', 1, rawJob);
            return;
        }
        appendLog('system', `Starting build for project: ${deployment.project.name}`);
        await db_1.prisma.deployment.update({
            where: { id: deploymentId },
            data: { status: 'BUILDING', buildLog: logBuffer }
        });
        // 2. Resolve generated code
        const code = (deployment.codeSnapshot || deployment.project.generatedCode);
        if (!code?.files) {
            throw new Error('No generated code found on project or deployment snapshot.');
        }
        const appId = deployment.projectId;
        const dbSchema = `tenant_${appId.toLowerCase()}`;
        // 3. Provision workspace
        appendLog('system', 'Provisioning sandbox workspace...');
        const { workspacePath } = workspaceManager.provisionWorkspace(appId, deployment.id, code.files, dbSchema);
        // 4. Provision isolated DB schema
        await publishEvent('PRISMA_GENERATE_STARTED');
        const tenantDbUrl = await dbProvisioner.provision(appId, workspacePath, dbSchema, appendLog);
        // 5. Build the app
        const executorOptions = {
            appId,
            generationId: deployment.id,
            port: 0,
            workspacePath,
            dbSchema,
            env: {
                DATABASE_URL: tenantDbUrl,
                NEXT_PUBLIC_APP_ID: appId
            },
            onEvent: (event, details) => publishEvent(event, details),
            onLog: appendLog
        };
        let buildSuccess = await executor.build(executorOptions);
        // ── SELF-HEALING REPAIR LOOP ───────────────────────────────────────────────
        if (!buildSuccess) {
            appendLog('system', 'Build failed. Starting self-healing repair pipeline...');
            await db_1.prisma.deployment.update({
                where: { id: deploymentId },
                data: { status: 'REPAIRING' }
            });
            let diagnostics = errorClassifier.classify(logBuffer);
            let repaired = false;
            let repairCount = 0;
            for (let iteration = 1; iteration <= 3; iteration++) {
                appendLog('system', `[Repair] Iteration ${iteration}/3 — ${diagnostics.length} diagnostic(s) found.`);
                const repairResult = await repairEngine.repair(workspacePath, diagnostics, iteration);
                if (repairResult) {
                    appendLog('system', `[Repair] Applied: ${repairResult.step} (files: ${repairResult.filesChanged.join(', ')})`);
                    repairCount++;
                }
                else {
                    appendLog('system', `[Repair] No repair strategy matched for current diagnostics.`);
                }
                // Update status to show retry in progress
                await db_1.prisma.deployment.update({
                    where: { id: deploymentId },
                    data: { status: 'BUILD_RETRY' }
                });
                buildSuccess = await executor.build(executorOptions);
                if (buildSuccess) {
                    appendLog('system', `[Repair] Build succeeded after ${iteration} repair iteration(s).`);
                    repaired = true;
                    break;
                }
                // Re-classify with fresh log output for next iteration
                diagnostics = errorClassifier.classify(logBuffer);
            }
            if (!repaired) {
                appendLog('system', '[SafeMode] Repair loop exhausted. Falling back to golden template preview.');
                workspaceManager.resetToGoldenTemplate(workspacePath);
                await db_1.prisma.deployment.update({
                    where: { id: deploymentId },
                    data: { status: 'BUILD_RETRY', errorMessage: 'Fallback preview mode' }
                });
                buildSuccess = await executor.build(executorOptions);
                if (!buildSuccess) {
                    appendLog('stderr', '[SafeMode] Golden template build failed. Deployment failed.');
                    await db_1.prisma.deployment.update({
                        where: { id: deploymentId },
                        data: { status: 'FAILED', errorMessage: 'Fallback preview build failed.' }
                    });
                    await publishEvent('BUILD_FAILED', { error: 'Fallback preview build failed' });
                    await telemetry.recordFailure(deploymentId, 'BUILD', logBuffer);
                    return;
                }
            }
        }
        // 6. Deploy — allocate port and start process
        await db_1.prisma.deployment.update({
            where: { id: deploymentId },
            data: { status: 'DEPLOYING', buildLog: logBuffer }
        });
        const port = await registry.allocatePort();
        executorOptions.port = port;
        appendLog('system', `Spawning Next.js runtime on port ${port}...`);
        await executor.start(executorOptions);
        // Register with runtime health monitor
        runtimeMonitor.register(appId, executorOptions);
        // 7. Mark LIVE
        const previewUrl = `http://${appId}.preview.localhost:3002`;
        await db_1.prisma.deployment.update({
            where: { id: deploymentId },
            data: {
                status: 'LIVE',
                deployedUrl: previewUrl,
                buildLog: logBuffer,
                deployedAt: new Date()
            }
        });
        appendLog('system', `Deployment LIVE: ${previewUrl}`);
        await publishEvent('PREVIEW_READY', { url: previewUrl });
        // Write aggregated success telemetry (single write at completion)
        await telemetry.recordSuccess(deploymentId, {
            buildDurationMs: Date.now() - startTime,
            previewUptimeSec: 0
        });
    }
    catch (error) {
        const errorMsg = error instanceof Error ? error.message : String(error);
        appendLog('stderr', `Fatal deployment error: ${errorMsg}`);
        await db_1.prisma.deployment.update({
            where: { id: deploymentId },
            data: {
                status: 'FAILED',
                errorMessage: errorMsg,
                buildLog: logBuffer
            }
        });
        await publishEvent('BUILD_FAILED', { error: errorMsg });
        await telemetry.recordFailure(deploymentId, 'RUNTIME', logBuffer);
    }
    finally {
        await redis.lrem('queue:deploy:processing', 1, rawJob);
    }
}
// ─────────────────────────────────────────────────────────────────────────────
main().catch((err) => {
    console.error('Fatal startup error:', err);
    process.exit(1);
});
//# sourceMappingURL=index.js.map