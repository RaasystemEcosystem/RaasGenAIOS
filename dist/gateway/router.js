"use strict";
// src/gateway/router.ts
Object.defineProperty(exports, "__esModule", { value: true });
exports.Router = void 0;
class Router {
    kernel;
    constructor(kernel) {
        this.kernel = kernel;
        console.log("🌐 AI Gateway Router online");
    }
    async routeIntent(intent, payload) {
        console.log(`➡️ Routing intent: ${intent}`);
        return this.kernel.execute(intent, payload);
    }
}
exports.Router = Router;
