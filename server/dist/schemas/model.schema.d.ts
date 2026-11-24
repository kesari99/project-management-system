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
export interface UserSessionAttributes {
    sid: string;
    sess: unknown;
    expire: Date;
}
export type UserSessionCreationAttributes = UserSessionAttributes;
//# sourceMappingURL=model.schema.d.ts.map