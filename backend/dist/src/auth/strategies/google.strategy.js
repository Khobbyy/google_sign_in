"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GoogleStrategy = void 0;
const passport_1 = require("@nestjs/passport");
const passport_google_oauth20_1 = require("passport-google-oauth20");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const prisma_service_1 = require("../../prisma/prisma.service");
let GoogleStrategy = class GoogleStrategy extends (0, passport_1.PassportStrategy)(passport_google_oauth20_1.Strategy, 'google') {
    configService;
    prismaService;
    constructor(configService, prismaService) {
        super({
            clientID: configService.get('GOOGLE_CLIENT_ID') || 'client_id',
            clientSecret: configService.get('GOOGLE_CLIENT_SECRET') || 'client_secret',
            callbackURL: configService.get('GOOGLE_CALLBACK_URL') || 'http://localhost:3000/auth/google/callback',
            scope: ['email', 'profile'],
        });
        this.configService = configService;
        this.prismaService = prismaService;
    }
    async validate(_accessToken, _refreshToken, profile, done) {
        const { id: googleId, name, emails, photos } = profile;
        const email = emails?.[0]?.value;
        if (!email) {
            return done(new Error('No email found in Google profile'), undefined);
        }
        let user = await this.prismaService.user.findUnique({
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
};
exports.GoogleStrategy = GoogleStrategy;
exports.GoogleStrategy = GoogleStrategy = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService,
        prisma_service_1.PrismaService])
], GoogleStrategy);
//# sourceMappingURL=google.strategy.js.map