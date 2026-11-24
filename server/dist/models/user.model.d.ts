import { Model, Sequelize, type CreationOptional } from "sequelize";
import type { UserAttributes, UserCreationAttributes } from "../schemas/model.schema.js";
export declare class User extends Model<UserAttributes, UserCreationAttributes> {
    id: CreationOptional<number>;
    email: string;
    password: string;
    organizationId: string;
    createdAt: CreationOptional<Date>;
    updatedAt: CreationOptional<Date>;
}
export declare function initUser(sequelize: Sequelize): typeof User;
//# sourceMappingURL=user.model.d.ts.map