"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sequelize = exports.appEnv = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const sequelize_1 = require("sequelize");
dotenv_1.default.config();
if (process.env.NODE_ENV) {
    dotenv_1.default.config({ path: `.env.${process.env.NODE_ENV}` });
}
function resolveAppEnv() {
    const raw = (process.env.APP_ENV ?? process.env.NODE_ENV ?? 'dev').toLowerCase();
    const map = {
        development: 'dev',
        dev: 'dev',
        test: 'dev',
        uat: 'uat',
        staging: 'uat',
        production: 'prod',
        prod: 'prod',
    };
    return map[raw] ?? 'dev';
}
exports.appEnv = resolveAppEnv();
function loadSslCa() {
    const caPath = process.env.RDS_CA_BUNDLE_PATH;
    if (!caPath)
        return undefined;
    try {
        const resolved = path_1.default.isAbsolute(caPath) ? caPath : path_1.default.resolve(process.cwd(), caPath);
        return fs_1.default.readFileSync(resolved);
    }
    catch {
        console.warn(`Could not read RDS CA bundle at ${caPath}`);
        return undefined;
    }
}
const config = {
    dev: {
        url: process.env.DATABASE_URL,
        timezone: '+05:30',
        dialect: 'postgres',
        logging: process.env.DB_LOGGING === '1',
        define: {
            timestamps: true,
            underscored: true,
        },
        pool: {
            max: 10,
            min: 0,
            acquire: 30000,
            idle: 10000,
        },
    },
    uat: {
        url: process.env.DATABASE_URL,
        timezone: '+05:30',
        dialect: 'postgres',
        logging: process.env.DB_LOGGING === '1',
        define: {
            timestamps: true,
            underscored: true,
        },
        pool: {
            max: 10,
            min: 0,
            acquire: 30000,
            idle: 10000,
        },
    },
    prod: {
        url: process.env.DATABASE_URL,
        dialect: 'postgres',
        timezone: '+05:30',
        logging: false,
        define: {
            timestamps: true,
            underscored: true,
        },
        dialectOptions: {
            ssl: {
                require: true,
                rejectUnauthorized: false,
                ca: loadSslCa(),
            },
        },
        pool: {
            max: 10,
            min: 0,
            acquire: 30000,
            idle: 10000,
        },
    },
};
const dbConfig = config[exports.appEnv];
if (!dbConfig.url?.trim()) {
    throw new Error('DATABASE_URL is not set. Use a Postgres URI (e.g. postgresql://user@host:5432/dbname).');
}
exports.sequelize = new sequelize_1.Sequelize(dbConfig.url, {
    dialect: dbConfig.dialect,
    timezone: dbConfig.timezone,
    logging: dbConfig.logging,
    define: dbConfig.define,
    dialectOptions: dbConfig.dialectOptions,
    pool: dbConfig.pool,
});
exports.default = dbConfig;
//# sourceMappingURL=dbConfig.js.map