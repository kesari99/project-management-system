"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const passport_1 = __importDefault(require("passport"));
const passport_local_1 = require("passport-local");
const user_repository_js_1 = require("../repositories/user.repository.js");
const users = new user_repository_js_1.UserRepository();
passport_1.default.serializeUser((user, done) => {
    done(null, user.id);
});
passport_1.default.deserializeUser(async (id, done) => {
    try {
        const user = await users.findById(id);
        done(null, user ?? undefined);
    }
    catch (err) {
        done(err);
    }
});
passport_1.default.use(new passport_local_1.Strategy({ usernameField: 'email', passwordField: 'password' }, async (email, password, done) => {
    try {
        const user = await users.findByEmail(email);
        if (!user) {
            return done(null, false, { message: 'Invalid credentials' });
        }
        const ok = await bcryptjs_1.default.compare(password, user.passwordHash);
        if (!ok) {
            return done(null, false, { message: 'Invalid credentials' });
        }
        return done(null, user);
    }
    catch (err) {
        return done(err);
    }
}));
//# sourceMappingURL=passport.js.map