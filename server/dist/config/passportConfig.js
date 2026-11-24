"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const passport_1 = __importDefault(require("passport"));
const passport_local_1 = require("passport-local");
const bcrypt_1 = __importDefault(require("bcrypt"));
const models_1 = require("../models");
passport_1.default.use(new passport_local_1.Strategy({
    usernameField: "email",
    passwordField: "password",
}, async (email, password, done) => {
    try {
        const user = await models_1.User.findOne({
            where: { email },
        });
        if (!user) {
            return done(null, false, {
                message: "user not found",
            });
        }
        const match = await bcrypt_1.default.compare(password, user.password);
        if (!match) {
            return done(null, false, { message: "invalid credentials" });
        }
        return done(null, user);
    }
    catch (error) {
        return done(error);
    }
}));
//# sourceMappingURL=passportConfig.js.map