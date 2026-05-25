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
exports.ProxyRouter = void 0;
const http = __importStar(require("http"));
const http_proxy_1 = __importDefault(require("http-proxy"));
const path = __importStar(require("path"));
class ProxyRouter {
    registry;
    workspaceManager;
    executor;
    port;
    proxy = http_proxy_1.default.createProxyServer({});
    server;
    wakingApps = new Set();
    constructor(registry, workspaceManager, executor, port = 3002) {
        this.registry = registry;
        this.workspaceManager = workspaceManager;
        this.executor = executor;
        this.port = port;
        this.server = http.createServer((req, res) => this.handleRequest(req, res));
        // Handle proxy errors gracefully
        this.proxy.on('error', (err, req, res) => {
            console.error('[ProxyRouter] Proxy error:', err);
            if (res instanceof http.ServerResponse) {
                res.writeHead(502, { 'Content-Type': 'text/html' });
                res.end(`
          <html>
            <body style="font-family: sans-serif; background: #0b0f19; color: #f3f4f6; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; margin: 0;">
              <h2 style="color: #ef4444;">502 Bad Gateway</h2>
              <p>The application container is running, but failed to respond to the proxy router.</p>
            </body>
          </html>
        `);
            }
        });
    }
    /**
     * Starts the proxy router listening on the port.
     */
    start() {
        this.server.listen(this.port, () => {
            console.log(`[ProxyRouter] Dynamic routing proxy listening on port ${this.port}`);
        });
    }
    /**
     * Stops the proxy server.
     */
    stop() {
        this.server.close();
    }
    /**
     * Request dispatcher.
     */
    async handleRequest(req, res) {
        const host = req.headers.host || '';
        // Parse appId from Host header (e.g. appId.preview.localhost:3002 or appId.preview.oneatlas.dev)
        const match = host.match(/^([a-zA-Z0-9\-_]+)\.preview/);
        if (!match) {
            this.sendErrorPage(res, 404, 'Not Found', 'Host header must match &lt;appId&gt;.preview.oneatlas.dev');
            return;
        }
        const appId = match[1];
        if (!appId) {
            this.sendErrorPage(res, 404, 'Not Found', 'Invalid Application Subdomain');
            return;
        }
        // 1. Check if the app is already running
        const active = this.registry.get(appId);
        if (active) {
            // Record activity to reset idle timeout
            this.registry.recordActivity(appId, async () => {
                console.log(`[ProxyRouter] App ${appId} idle timeout. Stopping runner...`);
                await this.executor.stop(appId);
            });
            // Forward request
            this.proxy.web(req, res, { target: `http://127.0.0.1:${active.port}` });
            return;
        }
        // 2. Check if the app is currently in the process of waking up
        if (this.wakingApps.has(appId)) {
            this.sendWakingUpPage(res, appId);
            return;
        }
        // 3. Handle cold-start: App exists but is not running
        const workspacesDir = path.join(__dirname, '..', '.workspaces');
        const appWorkspacePath = path.join(workspacesDir, appId);
        const meta = this.workspaceManager.readMetadata(appWorkspacePath);
        if (!meta || meta.buildStatus !== 'success') {
            this.sendErrorPage(res, 404, 'App Offline', `Application workspace is not deployed or build compile has failed. Deploy the app from the OneAtlas panel first.`);
            return;
        }
        // Trigger cold-start activation asynchronously
        this.wakingApps.add(appId);
        this.triggerColdStart(appId, appWorkspacePath, meta)
            .then(() => {
            this.wakingApps.delete(appId);
        })
            .catch((err) => {
            console.error(`[ProxyRouter] Failed to cold start app ${appId}:`, err);
            this.wakingApps.delete(appId);
        });
        // Send waking up page so client reloads
        this.sendWakingUpPage(res, appId);
    }
    /**
     * Spawns a sleeping app runner back to life.
     */
    async triggerColdStart(appId, workspacePath, meta) {
        console.log(`[ProxyRouter] Engaging cold start for app ${appId}...`);
        const allocatedPort = await this.registry.allocatePort();
        // Construct runner environment vars
        const env = {
            DATABASE_URL: process.env.DATABASE_URL
                ? new URL(process.env.DATABASE_URL).origin + `?schema=${meta.dbSchema}`
                : '',
            PORT: String(allocatedPort)
        };
        // Spawn the next start process
        await this.executor.start({
            appId,
            generationId: meta.generationId,
            port: allocatedPort,
            workspacePath,
            dbSchema: meta.dbSchema,
            env,
            onEvent: (event, details) => {
                console.log(`[ProxyRouter] Cold start event for ${appId}: ${event}`, details || '');
            },
            onLog: (src, logLine) => {
                // Forward logs to console for cold starts
                console.log(`[ColdStart][${appId}][${src}] ${logLine}`);
            }
        });
    }
    /**
     * Premium UI indicating the application container is warming up.
     */
    sendWakingUpPage(res, appId) {
        res.writeHead(200, {
            'Content-Type': 'text/html',
            'Refresh': '3' // Auto refresh page every 3 seconds
        });
        res.end(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Waking up App - OneAtlas</title>
          <style>
            body {
              font-family: 'Inter', -apple-system, sans-serif;
              background-color: #0b0f19;
              color: #f3f4f6;
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              height: 100vh;
              margin: 0;
              text-align: center;
            }
            .card {
              background: rgba(255, 255, 255, 0.03);
              backdrop-filter: blur(16px);
              border: 1px solid rgba(255, 255, 255, 0.08);
              padding: 2.5rem;
              border-radius: 16px;
              box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
              max-width: 400px;
            }
            .spinner {
              border: 4px solid rgba(255, 255, 255, 0.1);
              width: 48px;
              height: 48px;
              border-radius: 50%;
              border-left-color: #6366f1;
              animation: spin 1s linear infinite;
              margin: 0 auto 1.5rem;
            }
            h2 {
              margin: 0 0 0.5rem;
              font-weight: 600;
              color: #ffffff;
            }
            p {
              color: #9ca3af;
              font-size: 0.95rem;
              margin: 0;
            }
            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
          </style>
        </head>
        <body>
          <div class="card">
            <div class="spinner"></div>
            <h2>Waking up application</h2>
            <p>App <strong>${appId}</strong> has been sleeping. Provisioning resources and starting server...</p>
          </div>
        </body>
      </html>
    `);
    }
    /**
     * Dynamic error screen.
     */
    sendErrorPage(res, status, title, message) {
        res.writeHead(status, { 'Content-Type': 'text/html' });
        res.end(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>${title} - OneAtlas Preview</title>
          <style>
            body {
              font-family: 'Inter', -apple-system, sans-serif;
              background-color: #0b0f19;
              color: #f3f4f6;
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              height: 100vh;
              margin: 0;
              text-align: center;
            }
            .card {
              background: rgba(255, 255, 255, 0.02);
              border: 1px solid rgba(239, 68, 68, 0.2);
              padding: 2.5rem;
              border-radius: 16px;
              max-width: 450px;
            }
            h2 {
              margin: 0 0 1rem;
              font-weight: 600;
              color: #ef4444;
            }
            p {
              color: #9ca3af;
              font-size: 0.95rem;
              line-height: 1.5;
              margin: 0;
            }
          </style>
        </head>
        <body>
          <div class="card">
            <h2>${title}</h2>
            <p>${message}</p>
          </div>
        </body>
      </html>
    `);
    }
}
exports.ProxyRouter = ProxyRouter;
exports.default = ProxyRouter;
//# sourceMappingURL=proxy.router.js.map