import { Sequelize } from 'sequelize';
import { sequelize } from '../config/dbConfig.js';
import { initUser } from './user.model.js';
import { initUserSession } from "./userSession.model.js";

const User = initUser(sequelize);
const UserSession = initUserSession(sequelize);

const models = {
  User,
  UserSession,
};

Object.values(models)
  .filter((model: unknown) => typeof (model as { associate?: unknown }).associate === 'function')
  .forEach((model: unknown) =>
    (model as { associate: (m: typeof models) => void }).associate(models)
  );

export const db = {
  sequelize,
  Sequelize,
  ...models,
};

export { User, UserSession, sequelize, models };
export default db;

export function initModels(): void {
  // Reserved for future async model setup
}
