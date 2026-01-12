// src/gateway/router.ts

import { RaasGenaiKernel } from "../core/kernel";

export class Router {
    private kernel: RaasGenaiKernel;

    constructor(kernel: RaasGenaiKernel) {
        this.kernel = kernel;
        console.log("🌐 AI Gateway Router online");
    }

    async routeIntent(intent: string, payload: any) {
        console.log(`➡️ Routing intent: ${intent}`);
        return this.kernel.execute(intent, payload);
    }
}

