/**
 * GPU Execution Contracts
 * Deterministic by design
 */

export type SimulationType =
    | "RWA_VALUATION"
    | "RISK_STRESS_TEST"
    | "YIELD_PROJECTION"
    | "TOKENOMICS_SIMULATION";

export interface GpuSimulationRequest {
    simulationType: SimulationType;
    payload: Record<string, any>;
    seed: number; // REQUIRED for deterministic replay
}

export interface GpuSimulationResult {
    simulationType: SimulationType;
    output: Record<string, any>;
    executionTimeMs: number;
    modelVersion: string;
    gpuBackend: "NVIDIA";
}
