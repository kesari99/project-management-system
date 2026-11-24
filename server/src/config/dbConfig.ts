import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { Sequelize } from 'sequelize';

dotenv.config();
if (process.env.NODE_ENV) {
  dotenv.config({ path: `.env.${process.env.NODE_ENV}` });
}

export type AppEnv = 'dev' | 'uat' | 'prod';

function resolveAppEnv(): AppEnv {
  const raw = (process.env.APP_ENV ?? process.env.NODE_ENV ?? 'dev').toLowerCase();
  const map: Record<string, AppEnv> = {
    development: 'dev',
    dev: 'dev',
    test: 'dev',
    uat: 'uat',
    staging: 'uat',
    production: 'prod',
    prod: 'prod',
  };
  return map[raw] ?? 'dev';
}

export const appEnv = resolveAppEnv();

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

interface Config {
  dev: DbConfig;
  uat: DbConfig;
  prod: DbConfig;
}

function loadSslCa(): Buffer | undefined {
  const caPath = process.env.RDS_CA_BUNDLE_PATH;
  if (!caPath) return undefined;
  try {
    const resolved = path.isAbsolute(caPath) ? caPath : path.resolve(process.cwd(), caPath);
    return fs.readFileSync(resolved);
  } catch {
    console.warn(`Could not read RDS CA bundle at ${caPath}`);
    return undefined;
  }
}

const config: Config = {
  dev: {
    url: process.env.DATABASE_URL,
    timezone: '+05:30',
    dialect: 'postgres',
    logging: process.env.DB_LOGGING === '1',
    define: {
      timestamps: true,
      underscored: true,
    },
    pool: {
      max: 10,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
  },
  uat: {
    url: process.env.DATABASE_URL,
    timezone: '+05:30',
    dialect: 'postgres',
    logging: process.env.DB_LOGGING === '1',
    define: {
      timestamps: true,
      underscored: true,
    },
    pool: {
      max: 10,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
  },
  prod: {
    url: process.env.DATABASE_URL,
    dialect: 'postgres',
    timezone: '+05:30',
    logging: false,
    define: {
      timestamps: true,
      underscored: true,
    },
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false,
        ca: loadSslCa(),
      },
    },
    pool: {
      max: 10,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
  },
};

const dbConfig = config[appEnv];

if (!dbConfig.url?.trim()) {
  throw new Error(
    'DATABASE_URL is not set. Use a Postgres URI (e.g. postgresql://user@host:5432/dbname).'
  );
}

export const sequelize = new Sequelize(dbConfig.url, {
  dialect: dbConfig.dialect,
  timezone: dbConfig.timezone,
  logging: dbConfig.logging,
  define: dbConfig.define,
  dialectOptions: dbConfig.dialectOptions,
  pool: dbConfig.pool,
});

export default dbConfig;
