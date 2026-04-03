import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';
export interface GoogleUser {
    id: string;
    email: string;
    firstName: string | null;
    lastName: string | null;
    picture: string | null;
    googleId: string | null;
    createdAt: Date;
    updatedAt: Date;
}
export interface JwtPayload {
    sub: string;
    email: string;
}
export interface AuthResponse {
    access_token: string;
    user: GoogleUser;
}
export declare class AuthService {
    private jwtService;
    constructor(jwtService: JwtService);
    googleLogin(req: Request & {
        user?: GoogleUser;
    }): AuthResponse;
}
