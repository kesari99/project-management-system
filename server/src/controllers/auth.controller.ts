import type { Request, Response } from "express";
import bcrypt from "bcrypt";
import { authService } from "../services/auth.service";
import { successResponse } from "../utils/common";

export const registerUser = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 12);
    const user = await authService.registerUser({
      email,
      password: hashedPassword,
    });

    return res.status(201).json({ ...successResponse, data: user });
  } catch {
    return res.status(500).json({ message: "Internal server error" });
  }
};
