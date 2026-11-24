import type { Transaction } from 'sequelize';
/** DB access for auth and user flows — Passport and routes use this, not models directly. */
export declare class UserStorage {
    getUserByEmail(email: string, options?: {
        transaction?: Transaction;
    }): Promise<import("../models/user.model.js").User | null>;
    getUser(id: number, options?: {
        transaction?: Transaction;
    }): Promise<import("../models/user.model.js").User | null>;
}
export declare const userStorage: UserStorage;
//# sourceMappingURL=user.storage.d.ts.map