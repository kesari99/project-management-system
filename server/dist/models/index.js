"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.models = exports.sequelize = exports.UserSession = exports.User = exports.db = void 0;
exports.initModels = initModels;
const sequelize_1 = require("sequelize");
const dbConfig_js_1 = require("../config/dbConfig.js");
Object.defineProperty(exports, "sequelize", { enumerable: true, get: function () { return dbConfig_js_1.sequelize; } });
const user_model_js_1 = require("./user.model.js");
const userSession_model_js_1 = require("./userSession.model.js");
const User = (0, user_model_js_1.initUser)(dbConfig_js_1.sequelize);
exports.User = User;
const UserSession = (0, userSession_model_js_1.initUserSession)(dbConfig_js_1.sequelize);
exports.UserSession = UserSession;
const models = {
    User,
    UserSession,
};
exports.models = models;
Object.values(models)
    .filter((model) => typeof model.associate === 'function')
    .forEach((model) => model.associate(models));
exports.db = {
    sequelize: dbConfig_js_1.sequelize,
    Sequelize: sequelize_1.Sequelize,
    ...models,
};
exports.default = exports.db;
function initModels() {
    // Reserved for future async model setup
}
//# sourceMappingURL=index.js.map