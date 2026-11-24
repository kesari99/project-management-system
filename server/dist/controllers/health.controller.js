"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getHealth = getHealth;
const health_service_js_1 = require("../services/health.service.js");
const healthService = new health_service_js_1.HealthService();
function getHealth(_req, res) {
    res.json(healthService.getStatus());
}
//# sourceMappingURL=health.controller.js.map