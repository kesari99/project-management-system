import { Sequelize } from 'sequelize';
export type AppEnv = 'dev' | 'uat' | 'prod';
export declare const appEnv: AppEnv;
interface DbConfig {
    url?: string;
    dialect: 'postgres';
    timezone: string;
    logging: boolean | ((sql: string, timing?: number) => void);
    define: {
        timestamps: boolean;
        underscored: boolean;
    };
    dialectOptions?: {
        ssl: {
            require: boolean;
            rejectUnauthorized: boolean;
            ca?: string | Buffer;
        };
    };
    pool: {
        max?: number;
        min?: number;
        acquire?: number;
        idle?: number;
    };
}
declare const dbConfig: DbConfig;
export declare const sequelize: Sequelize;
export default dbConfig;
//# sourceMappingURL=dbConfig.d.ts.map