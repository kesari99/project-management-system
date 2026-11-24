import type { Express } from "express";
import session from "express-session";
import passport from "passport";
import { User } from "./models";
import pg from "pg";
import connectPgSimple from "connect-pg-simple";

export const setupAuth = (app: Express): void => {
  const { Pool } = pg;

  const pool = new Pool({
    user: "kesaridevaraya",
    host: "localhost",
    port: 5432,
    database: "postgres",
  });

  const pgStore = connectPgSimple(session);
  app.use(
    session({
      store: new pgStore({ pool, tableName: "user_sessions" }),
      secret: "supersecret",
      resave: false,
      saveUninitialized: false,
      cookie: {
        maxAge: 1000 * 60 * 60 * 24, // 1 day
      },
    }),
  );

  app.use(passport.initialize());
  app.use(passport.session());

  passport.serializeUser((user, done) => {
    done(null, user.id);
  });

  passport.deserializeUser(async (id: number, done) => {
    try {
      const user = await User.findByPk(id);
      done(null, user);
    } catch (error) {
      done(console.error);
    }
  });
};
