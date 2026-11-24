"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authService = void 0;
const http_status_codes_1 = require("http-status-codes");
const auth_repository_1 = require("../repository/auth-repository");
const app_error_1 = require("../utils/app.error");
class AuthService {
    async registerUser(data) {
        try {
            const user = await auth_repository_1.authRepository.create(data);
            return user;
        }
        catch (error) {
            if (error.name === "SequelizeValidationError") {
                let explanation = [];
                error.errors.forEach((err) => {
                    explanation.push(err.message);
                });
                throw new app_error_1.AppError(explanation, http_status_codes_1.StatusCodes.BAD_REQUEST);
            }
            throw error;
        }
    }
    async loginUser(_data) { }
}
exports.authService = new AuthService();
//# sourceMappingURL=auth.service.js.map