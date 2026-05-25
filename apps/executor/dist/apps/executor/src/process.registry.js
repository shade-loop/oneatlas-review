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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProcessRegistry = void 0;
const net = __importStar(require("node:net"));
class ProcessRegistry {
    registry = new Map();
    startPort = 4000;
    endPort = 5000;
    constructor() { }
    /**
     * Checks if a local port is free.
     */
    isPortFree(port) {
        return new Promise((resolve) => {
            const server = net.createServer();
            server.once('error', () => {
                resolve(false);
            });
            server.once('listening', () => {
                server.close();
                resolve(true);
            });
            server.listen(port);
        });
    }
    /**
     * Finds a free port in the registry port range.
     */
    async allocatePort() {
        // Check ports in the registry map first to avoid race conditions
        const activePorts = new Set(Array.from(this.registry.values()).map(p => p.port));
        for (let port = this.startPort; port <= this.endPort; port++) {
            if (activePorts.has(port)) {
                continue;
            }
            if (await this.isPortFree(port)) {
                return port;
            }
        }
        throw new Error('No free ports available in the dynamic runtime range (4000-5000).');
    }
    /**
     * Registers a spawned Next.js process.
     */
    register(appId, generationId, proc, port, dbSchema, onIdleTimeout, onHardLimit) {
        this.kill(appId); // Ensure previous instance is cleaned up
        const idleMs = 15 * 60 * 1000; // 15 mins
        const hardMs = 60 * 60 * 1000; // 60 mins
        const idleTimeoutTimer = setTimeout(onIdleTimeout, idleMs);
        const hardLimitTimer = setTimeout(onHardLimit, hardMs);
        const active = {
            appId,
            generationId,
            process: proc,
            port,
            dbSchema,
            createdAt: new Date(),
            lastActiveAt: new Date(),
            idleTimeoutTimer,
            hardLimitTimer,
        };
        this.registry.set(appId, active);
        return active;
    }
    /**
     * Records HTTP request activity to reset the idle timeout.
     */
    recordActivity(appId, onIdleTimeout) {
        const active = this.registry.get(appId);
        if (!active)
            return;
        active.lastActiveAt = new Date();
        clearTimeout(active.idleTimeoutTimer);
        const idleMs = 15 * 60 * 1000;
        active.idleTimeoutTimer = setTimeout(onIdleTimeout, idleMs);
    }
    /**
     * Terminates an active process.
     */
    kill(appId) {
        const active = this.registry.get(appId);
        if (!active)
            return false;
        // Clear timers
        clearTimeout(active.idleTimeoutTimer);
        clearTimeout(active.hardLimitTimer);
        // Terminate process
        try {
            if (process.platform === 'win32') {
                // Windows taskkill to ensure sub-processes spawned by cmd/sh are killed too
                const { execSync } = require('node:child_process');
                execSync(`taskkill /pid ${active.process.pid} /T /F`, { stdio: 'ignore' });
            }
            else {
                active.process.kill('SIGKILL');
            }
        }
        catch {
            // Process might already be dead
        }
        this.registry.delete(appId);
        return true;
    }
    /**
     * Retreives registry entry.
     */
    get(appId) {
        return this.registry.get(appId);
    }
    /**
     * Retrieves all running apps in the registry.
     */
    getAll() {
        return Array.from(this.registry.values());
    }
    /**
     * Checks if an appId is active in the registry.
     */
    has(appId) {
        return this.registry.has(appId);
    }
}
exports.ProcessRegistry = ProcessRegistry;
exports.default = ProcessRegistry;
//# sourceMappingURL=process.registry.js.map