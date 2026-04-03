import { PassportStrategy } from '@nestjs/passport';
import { Strategy, VerifyCallback, Profile } from 'passport-google-oauth20';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../prisma/prisma.service';
import { GoogleUser } from '../auth.service';

@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy, 'google') {
  constructor(
    private configService: ConfigService,
    private prismaService: PrismaService,
  ) {
    super({
      clientID: configService.get<string>('GOOGLE_CLIENT_ID') || 'client_id',
      clientSecret: configService.get<string>('GOOGLE_CLIENT_SECRET') || 'client_secret',
      callbackURL: configService.get<string>('GOOGLE_CALLBACK_URL') || 'http://localhost:3000/auth/google/callback',
      scope: ['email', 'profile'],
    });
  }

  async validate(
    _accessToken: string,
    _refreshToken: string,
    profile: Profile,
    done: VerifyCallback,
  ): Promise<void> {
    const { id: googleId, name, emails, photos } = profile;
    const email = emails?.[0]?.value;

    if (!email) {
      return done(new Error('No email found in Google profile'), undefined);
    }

    // Find or create the user in the database
    let user: GoogleUser | null = await this.prismaService.user.findUnique({
      where: { googleId },
    });

    if (!user) {
      user = await this.prismaService.user.upsert({
        where: { email },
        update: { googleId, picture: photos?.[0]?.value },
        create: {
          email,
          googleId,
          firstName: name?.givenName,
          lastName: name?.familyName,
          picture: photos?.[0]?.value,
        },
      });
    }

    done(null, user);
  }
}
