"use strict";
// src/index.ts
Object.defineProperty(exports, "__esModule", { value: true });
const kernel_1 = require("./core/kernel");
const router_1 = require("./gateway/router");
/**
 * ======================================================
 * RAASGENAI OS — SOVEREIGN AI OPERATING SYSTEM
 * ======================================================
 * Role:
 *  - CTO of Raasystem
 *  - RWA Valuation & Risk Engine
 *  - Tokenomics Architect
 *  - Governance Proposal Engine
 *  - African Market Intelligence Core
 *
 * Compute:
 *  - AWS Infrastructure
 *  - NVIDIA GPUs (sovereign, module-bound)
 *
 * Guarantees:
 *  - Deterministic execution
 *  - Auditable intent routing
 *  - Human-in-the-loop governance
 * ======================================================
 */
console.log("════════════════════════════════════════════════");
console.log("🚀 RAASGENAI OS — BOOT SEQUENCE INITIATED");
console.log("🧠 Authority : Sovereign AI Operating System");
console.log("🏛 Roles     : CTO | Economist | Risk | Strategy");
console.log("⚙️ Compute   : AWS + NVIDIA GPUs (abstracted)");
console.log("🛡 Mode      : Deterministic • Auditable • Governed");
console.log("════════════════════════════════════════════════");
// -----------------------------------------------------------------------------
// Kernel Initialization (Single Source of Intelligence)
// -----------------------------------------------------------------------------
const kernel = new kernel_1.RaasGenaiKernel();
// -----------------------------------------------------------------------------
// Intent Gateway (System Call Interface)
// -----------------------------------------------------------------------------
const router = new router_1.Router(kernel);
// -----------------------------------------------------------------------------
// Example: Campus → RaasGenaiOS → Deterministic Output
// This simulates a RaasCampus sending RWA data for valuation
// -----------------------------------------------------------------------------
(async () => {
    try {
        console.log("📡 Awaiting Campus Intent...");
        const rwaResult = await router.routeIntent("RWA_VALUATION", {
            assetType: "Farmland",
            location: "Uganda",
            sizeHectares: 120,
            soilQualityIndex: 0.82,
            irrigation: true,
            cropProfile: ["Coffee", "Bananas"],
            dataSource: "RaasFarm"
        });
        console.log("✅ INTENT EXECUTION SUCCESSFUL");
        console.log("📊 RWA VALUATION RESULT:");
        console.log(JSON.stringify(rwaResult, null, 2));
    }
    catch (error) {
        console.error("❌ RAASGENAI OS ERROR");
        console.error(error);
    }
})();
// -----------------------------------------------------------------------------
// Graceful Shutdown (Audit-Safe)
// -----------------------------------------------------------------------------
process.on("SIGINT", () => {
    console.log("🧠 RaasGenaiOS shutting down safely (SIGINT)");
    process.exit(0);
});
process.on("SIGTERM", () => {
    console.log("🧠 RaasGenaiOS shutting down safely (SIGTERM)");
    process.exit(0);
});
