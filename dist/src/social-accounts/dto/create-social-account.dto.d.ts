import { SocialPlatform } from '@prisma/client';
export declare class CreateSocialAccountDto {
    platform: SocialPlatform;
    platformId: string;
    username: string;
    accessToken: string;
    refreshToken?: string;
    expiresAt?: Date;
}
