"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerUser = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const auth_service_1 = require("../services/auth.service");
const common_1 = require("../utils/common");
const registerUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const hashedPassword = await bcrypt_1.default.hash(password, 12);
        const user = await auth_service_1.authService.registerUser({
            email,
            password: hashedPassword,
        });
        return res.status(201).json({ ...common_1.successResponse, data: user });
    }
    catch {
        return res.status(500).json({ message: "Internal server error" });
    }
};
exports.registerUser = registerUser;
//# sourceMappingURL=auth.controller.js.map