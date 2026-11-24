import type { Transaction } from 'sequelize';
export declare class UserRepository {
    findByEmail(email: string, options?: {
        transaction?: Transaction;
    }): Promise<import("../models/user.model.js").User | null>;
    findById(id: number, options?: {
        transaction?: Transaction;
    }): Promise<import("../models/user.model.js").User | null>;
}
//# sourceMappingURL=user.repository.d.ts.map