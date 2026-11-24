"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRepository = void 0;
const index_js_1 = require("../models/index.js");
class UserRepository {
    async findByEmail(email, options) {
        return index_js_1.User.findOne({
            where: { email },
            transaction: options?.transaction,
        });
    }
    async findById(id, options) {
        return index_js_1.User.findByPk(id, { transaction: options?.transaction });
    }
}
exports.UserRepository = UserRepository;
//# sourceMappingURL=user.repository.js.map