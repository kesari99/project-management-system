import { Router, type Request, type Response } from "express";
import { registerUser } from "../controllers/auth.controller.js";

const router = Router();

router.post("/register", registerUser);

router.post("/login", async (_req: Request, res: Response) => {
  return res.status(501).json({ message: "Not implemented" });
});

export { router as authRouter };
