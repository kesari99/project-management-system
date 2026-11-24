import { Router } from "express";
import { getPing } from "../controllers/ping.controller.js";
import { healthRouter } from "./health.routes.js";

export const apiRouter = Router();

apiRouter.get("/ping", getPing);

apiRouter.get("/", (_req, res) => {
  res.json({
    name: "project-management-api",
    version: "1.0.0",
    message: "Server is running",
  });
});

apiRouter.use("/health", healthRouter);
