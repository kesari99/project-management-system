import { User } from "../models/user.model";
import { CurdRepository } from "./crud-repository";
declare class AuthRepository extends CurdRepository<User> {
    constructor();
}
export declare const authRepository: AuthRepository;
export {};
//# sourceMappingURL=auth-repository.d.ts.map