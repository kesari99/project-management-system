"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HealthService = void 0;
class HealthService {
    getStatus() {
        return {
            ok: true,
            timestamp: new Date().toISOString(),
        };
    }
}
exports.HealthService = HealthService;
//# sourceMappingURL=health.service.js.map