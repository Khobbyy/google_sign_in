import { Injectable, UnauthorizedException } from '@nestjs/common';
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

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  googleLogin(req: Request & { user?: GoogleUser }): AuthResponse {
    const user = req.user;

    if (!user) {
      throw new UnauthorizedException('No user returned from Google');
    }

    const payload: JwtPayload = { sub: user.id, email: user.email };

    return {
      access_token: this.jwtService.sign(payload),
      user,
    };
  }
}
