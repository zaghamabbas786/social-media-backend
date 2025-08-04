import { PrismaService } from '../database/prisma.service';
import { CreateSocialAccountDto } from './dto/create-social-account.dto';
import { UpdateSocialAccountDto } from './dto/update-social-account.dto';
export declare class SocialAccountsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createSocialAccountDto: CreateSocialAccountDto, userId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        platform: import(".prisma/client").$Enums.SocialPlatform;
        platformId: string;
        username: string;
        accessToken: string;
        refreshToken: string | null;
        expiresAt: Date | null;
        isActive: boolean;
    }>;
    findAll(userId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        platform: import(".prisma/client").$Enums.SocialPlatform;
        platformId: string;
        username: string;
        isActive: boolean;
    }[]>;
    findOne(id: string, userId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        platform: import(".prisma/client").$Enums.SocialPlatform;
        platformId: string;
        username: string;
        isActive: boolean;
    }>;
    update(id: string, updateSocialAccountDto: UpdateSocialAccountDto, userId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        platform: import(".prisma/client").$Enums.SocialPlatform;
        platformId: string;
        username: string;
        isActive: boolean;
    }>;
    remove(id: string, userId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        platform: import(".prisma/client").$Enums.SocialPlatform;
        platformId: string;
        username: string;
        accessToken: string;
        refreshToken: string | null;
        expiresAt: Date | null;
        isActive: boolean;
    }>;
    getPlatforms(): Promise<("LINKEDIN" | "FACEBOOK" | "INSTAGRAM" | "REDDIT" | "TWITTER" | "THREADS")[]>;
    refreshToken(id: string, userId: string): Promise<{
        message: string;
    }>;
}
