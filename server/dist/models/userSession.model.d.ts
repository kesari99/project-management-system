import { Model, Sequelize, type CreationOptional } from "sequelize";
import type { UserSessionAttributes, UserSessionCreationAttributes } from "../schemas/model.schema.js";
export declare class UserSession extends Model<UserSessionAttributes, UserSessionCreationAttributes> {
    sid: string;
    sess: unknown;
    expire: Date;
    createdAt: CreationOptional<Date>;
    updatedAt: CreationOptional<Date>;
}
export declare function initUserSession(sequelize: Sequelize): typeof UserSession;
//# sourceMappingURL=userSession.model.d.ts.map