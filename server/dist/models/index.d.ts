import { Sequelize } from 'sequelize';
import { sequelize } from '../config/dbConfig.js';
declare const User: typeof import("./user.model.js").User;
declare const UserSession: typeof import("./userSession.model.js").UserSession;
declare const models: {
    User: typeof import("./user.model.js").User;
    UserSession: typeof import("./userSession.model.js").UserSession;
};
export declare const db: {
    User: typeof import("./user.model.js").User;
    UserSession: typeof import("./userSession.model.js").UserSession;
    sequelize: Sequelize;
    Sequelize: typeof Sequelize;
};
export { User, UserSession, sequelize, models };
export default db;
export declare function initModels(): void;
//# sourceMappingURL=index.d.ts.map