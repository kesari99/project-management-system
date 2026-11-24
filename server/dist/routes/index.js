"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.apiRouter = void 0;
const express_1 = require("express");
const ping_controller_js_1 = require("../controllers/ping.controller.js");
const health_routes_js_1 = require("./health.routes.js");
exports.apiRouter = (0, express_1.Router)();
exports.apiRouter.get("/ping", ping_controller_js_1.getPing);
exports.apiRouter.get("/", (_req, res) => {
    res.json({
        name: "project-management-api",
        version: "1.0.0",
        message: "Server is running",
    });
});
exports.apiRouter.use("/health", health_routes_js_1.healthRouter);
//# sourceMappingURL=index.js.map