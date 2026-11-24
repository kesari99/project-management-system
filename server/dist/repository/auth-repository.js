"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authRepository = void 0;
const user_model_1 = require("../models/user.model");
const crud_repository_1 = require("./crud-repository");
class AuthRepository extends crud_repository_1.CurdRepository {
    constructor() {
        super(user_model_1.User);
    }
}
exports.authRepository = new AuthRepository();
//# sourceMappingURL=auth-repository.js.map