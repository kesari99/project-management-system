"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authRouter = void 0;
const express_1 = require("express");
const auth_controller_js_1 = require("../controllers/auth.controller.js");
const router = (0, express_1.Router)();
exports.authRouter = router;
router.post("/register", auth_controller_js_1.registerUser);
router.post("/login", async (_req, res) => {
    return res.status(501).json({ message: "Not implemented" });
});
//# sourceMappingURL=auth.js.map