import { User } from "../models/user.model";
import { CurdRepository } from "./crud-repository";

class AuthRepository extends CurdRepository<User> {
  constructor() {
    super(User);
  }
}

export const authRepository = new AuthRepository();
