import { AuthService, GoogleUser } from './auth.service';
import type { Request, Response } from 'express';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    googleAuth(_req: Request): Promise<void>;
    googleAuthRedirect(req: Request & {
        user?: GoogleUser;
    }, res: Response): void;
}
