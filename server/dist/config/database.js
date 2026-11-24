"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sequelize = void 0;
const sequelize_1 = require("sequelize");
const dbConfig_js_1 = __importDefault(require("./dbConfig.js"));
if (!dbConfig_js_1.default.url?.trim()) {
    throw new Error('DATABASE_URL is not set. Use a Postgres URI (e.g. postgresql://user:pass@host:5432/dbname). DBeaver JDBC URLs must be converted to this format.');
}
exports.sequelize = new sequelize_1.Sequelize(dbConfig_js_1.default.url, {
    dialect: dbConfig_js_1.default.dialect,
    timezone: dbConfig_js_1.default.timezone,
    logging: dbConfig_js_1.default.logging,
    define: dbConfig_js_1.default.define,
    dialectOptions: dbConfig_js_1.default.dialectOptions,
    pool: dbConfig_js_1.default.pool,
});
//# sourceMappingURL=database.js.map