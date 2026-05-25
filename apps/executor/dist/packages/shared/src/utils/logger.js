"use strict";
/**
 * Structured logging system for the AI Understanding Layer pipeline.
 * Emits observable, parseable, structured JSON logs compatible with
 * log aggregators like Datadog, Grafana Loki, and AWS CloudWatch.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.logger = void 0;
class PipelineLogger {
    enabled;
    constructor() {
        this.enabled = process.env.NODE_ENV !== 'test';
    }
    emit(entry) {
        if (!this.enabled)
            return;
        const output = JSON.stringify(entry);
        if (entry.level === 'ERROR' || entry.level === 'WARN') {
            console.error(output);
        }
        else {
            console.log(output);
        }
    }
    info(module, event, message, meta) {
        this.emit({ level: 'INFO', module, event, message, meta, timestamp: new Date().toISOString() });
    }
    warn(module, event, message, meta) {
        this.emit({ level: 'WARN', module, event, message, meta, timestamp: new Date().toISOString() });
    }
    error(module, event, message, meta) {
        this.emit({ level: 'ERROR', module, event, message, meta, timestamp: new Date().toISOString() });
    }
    /**
     * Records the latency of any async operation and emits a structured trace.
     */
    async trace(module, event, fn) {
        const start = Date.now();
        try {
            const result = await fn();
            const durationMs = Date.now() - start;
            this.emit({ level: 'INFO', module, event, message: 'Trace complete.', durationMs, timestamp: new Date().toISOString() });
            return result;
        }
        catch (err) {
            const durationMs = Date.now() - start;
            this.emit({ level: 'ERROR', module, event, message: 'Trace failed.', durationMs, meta: { error: err instanceof Error ? err.message : String(err) }, timestamp: new Date().toISOString() });
            throw err;
        }
    }
}
exports.logger = new PipelineLogger();
//# sourceMappingURL=logger.js.map