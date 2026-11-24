import { DataTypes, Model, Sequelize, type CreationOptional } from "sequelize";
import type {
  UserSessionAttributes,
  UserSessionCreationAttributes,
} from "../schemas/model.schema.js";

export class UserSession extends Model<UserSessionAttributes, UserSessionCreationAttributes> {
  declare sid: string;
  declare sess: unknown;
  declare expire: Date;

  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
}

export function initUserSession(sequelize: Sequelize) {
  UserSession.init(
    {
      sid: {
        type: DataTypes.STRING,
        allowNull: false,
        primaryKey: true,
      },
      sess: {
        type: DataTypes.JSON,
        allowNull: false,
      },
      expire: {
        type: DataTypes.DATE(6),
        allowNull: false,
      },
    },
    {
      sequelize,
      tableName: "user_sessions",
      modelName: "UserSession",
      timestamps: false,
    },
  );

  return UserSession;
}

