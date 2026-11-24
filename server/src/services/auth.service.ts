import { StatusCodes } from "http-status-codes";
import { authRepository } from "../repository/auth-repository";
import { AppError } from "../utils/app.error";

class AuthService {
  async registerUser(data: any) {
    try {
      const user = await authRepository.create(data);
      return user;
    } catch (error: any) {
      if (error.name === "SequelizeValidationError") {
        let explanation: any = [];
        error.errors.forEach((err: any) => {
          explanation.push(err.message);
        });
        throw new AppError(explanation, StatusCodes.BAD_REQUEST);
      }

      throw error;
    }
  }

  async loginUser(_data: any) {}
}

export const authService = new AuthService();
