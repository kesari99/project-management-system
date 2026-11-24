import type { Optional } from 'sequelize';
/** Persisted columns for `users` (matches model + DB). */
export interface UserAttributes {
    id: number;
    email: string;
    passwordHash: string;
    createdAt: Date;
    updatedAt: Date;
}
/** Fields omitted or optional when creating a row. */
export type UserCreationAttributes = Optional<UserAttributes, 'id' | 'createdAt' | 'updatedAt'>;
//# sourceMappingURL=user.schema.d.ts.map