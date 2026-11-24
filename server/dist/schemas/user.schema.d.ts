import type { Optional } from "sequelize";
export interface UserAttributes {
    id: number;
    email: string;
    password: string;
    organizationId: string;
    createdAt?: Date;
    updatedAt?: Date;
}
export type UserCreationAttributes = Optional<UserAttributes, "id" | "createdAt" | "updatedAt">;
//# sourceMappingURL=user.schema.d.ts.map