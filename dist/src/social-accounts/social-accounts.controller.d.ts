import { SocialAccountsService } from './social-accounts.service';
import { CreateSocialAccountDto } from './dto/create-social-account.dto';
import { UpdateSocialAccountDto } from './dto/update-social-account.dto';
export declare class SocialAccountsController {
    private readonly socialAccountsService;
    constructor(socialAccountsService: SocialAccountsService);
    create(createSocialAccountDto: CreateSocialAccountDto, req: any): Promise<{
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
    findAll(req: any): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        platform: import(".prisma/client").$Enums.SocialPlatform;
        platformId: string;
        username: string;
        isActive: boolean;
    }[]>;
    getPlatforms(): Promise<("LINKEDIN" | "FACEBOOK" | "INSTAGRAM" | "REDDIT" | "TWITTER" | "THREADS")[]>;
    findOne(id: string, req: any): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        platform: import(".prisma/client").$Enums.SocialPlatform;
        platformId: string;
        username: string;
        isActive: boolean;
    }>;
    update(id: string, updateSocialAccountDto: UpdateSocialAccountDto, req: any): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        platform: import(".prisma/client").$Enums.SocialPlatform;
        platformId: string;
        username: string;
        isActive: boolean;
    }>;
    remove(id: string, req: any): Promise<{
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
    refreshToken(id: string, req: any): Promise<{
        message: string;
    }>;
}
