"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userStorage = exports.UserStorage = void 0;
const index_js_1 = require("../models/index.js");
/** DB access for auth and user flows — Passport and routes use this, not models directly. */
class UserStorage {
    async getUserByEmail(email, options) {
        return index_js_1.User.findOne({
            where: { email },
            transaction: options?.transaction,
        });
    }
    async getUser(id, options) {
        return index_js_1.User.findByPk(id, { transaction: options?.transaction });
    }
}
exports.UserStorage = UserStorage;
exports.userStorage = new UserStorage();
//# sourceMappingURL=user.storage.js.map