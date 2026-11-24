declare class AuthService {
    registerUser(data: any): Promise<import("../models/user.model").User>;
    loginUser(_data: any): Promise<void>;
}
export declare const authService: AuthService;
export {};
//# sourceMappingURL=auth.service.d.ts.map