import { Diagnostic } from './error.classifier';
export interface RepairHistoryItem {
    iteration: number;
    repairStep: string;
    diagnostics: Diagnostic[];
}
export declare class RepairEngine {
    private aiRouter;
    constructor();
    /**
     * Applies the repair pipeline for the given diagnostics.
     * Runs deterministic repairs first. If unresolved, routes to the cognitive LLM tier.
     * Returns a description of what was repaired, or null if no repairs were made.
     */
    repair(workspacePath: string, diagnostics: Diagnostic[], iteration: number): Promise<{
        step: string;
        filesChanged: string[];
    } | null>;
    /**
     * Safe case-insensitive path resolver for local relative components.
     */
    private fixRelativeImportCasing;
    /**
     * Safely dedupes model blocks in prisma/schema.prisma.
     */
    private removeDuplicatePrismaModels;
    /**
     * Queries the `@oneatlas/ai` gateway to fix TypeScript or syntax errors in code.
     */
    private queryLLMRepair;
    /**
     * Records a snapshot of the repair event inside the workspace.
     */
    private recordSnapshot;
}
export default RepairEngine;
//# sourceMappingURL=repair.engine.d.ts.map