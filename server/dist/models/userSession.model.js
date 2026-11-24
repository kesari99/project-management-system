"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserSession = void 0;
exports.initUserSession = initUserSession;
const sequelize_1 = require("sequelize");
class UserSession extends sequelize_1.Model {
}
exports.UserSession = UserSession;
function initUserSession(sequelize) {
    UserSession.init({
        sid: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: false,
            primaryKey: true,
        },
        sess: {
            type: sequelize_1.DataTypes.JSON,
            allowNull: false,
        },
        expire: {
            type: sequelize_1.DataTypes.DATE(6),
            allowNull: false,
        },
    }, {
        sequelize,
        tableName: "user_sessions",
        modelName: "UserSession",
        timestamps: false,
    });
    return UserSession;
}
//# sourceMappingURL=userSession.model.js.map