"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.setupAuth = void 0;
const express_session_1 = __importDefault(require("express-session"));
const passport_1 = __importDefault(require("passport"));
const models_1 = require("./models");
const pg_1 = __importDefault(require("pg"));
const connect_pg_simple_1 = __importDefault(require("connect-pg-simple"));
const setupAuth = (app) => {
    const { Pool } = pg_1.default;
    const pool = new Pool({
        user: "kesaridevaraya",
        host: "localhost",
        port: 5432,
        database: "postgres",
    });
    const pgStore = (0, connect_pg_simple_1.default)(express_session_1.default);
    app.use((0, express_session_1.default)({
        store: new pgStore({ pool, tableName: "user_sessions" }),
        secret: "supersecret",
        resave: false,
        saveUninitialized: false,
        cookie: {
            maxAge: 1000 * 60 * 60 * 24, // 1 day
        },
    }));
    app.use(passport_1.default.initialize());
    app.use(passport_1.default.session());
    passport_1.default.serializeUser((user, done) => {
        done(null, user.id);
    });
    passport_1.default.deserializeUser(async (id, done) => {
        try {
            const user = await models_1.User.findByPk(id);
            done(null, user);
        }
        catch (error) {
            done(console.error);
        }
    });
};
exports.setupAuth = setupAuth;
//# sourceMappingURL=auth.js.map