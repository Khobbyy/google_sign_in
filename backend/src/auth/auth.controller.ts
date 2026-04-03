import { Controller, Get, Req, Res, UseGuards } from '@nestjs/common';
import { GoogleOauthGuard } from './guards/google-oauth.guard';
import { AuthService, GoogleUser } from './auth.service';
import type { Request, Response } from 'express';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Get('google')
  @UseGuards(GoogleOauthGuard)
  async googleAuth(@Req() _req: Request) {
    // Guard redirects user to Google to select an account
  }

  @Get('google/callback')
  @UseGuards(GoogleOauthGuard)
  googleAuthRedirect(
    @Req() req: Request & { user?: GoogleUser },
    @Res() res: Response,
  ) {
    const { access_token, user } = this.authService.googleLogin(req);
    // Redirect to the frontend with the token in query params
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3001';
    res.redirect(
      `${frontendUrl}/auth/callback?token=${access_token}&name=${encodeURIComponent(user.firstName ?? '')}`,
    );
  }
}
