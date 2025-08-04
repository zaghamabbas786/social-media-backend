import { PrismaService } from '../database/prisma.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
export declare class PostsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createPostDto: CreatePostDto, userId: string): Promise<{
        mediaFiles: {
            id: string;
            createdAt: Date;
            filename: string;
            originalName: string;
            mimeType: string;
            size: number;
            url: string;
            postId: string;
        }[];
        platforms: ({
            socialAccount: {
                platform: import(".prisma/client").$Enums.SocialPlatform;
                username: string;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            postId: string;
            publishedAt: Date | null;
            status: import(".prisma/client").$Enums.PostStatus;
            socialAccountId: string;
            platformPostId: string | null;
            errorMessage: string | null;
        })[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        content: string;
        scheduledAt: Date | null;
        publishedAt: Date | null;
        status: import(".prisma/client").$Enums.PostStatus;
    }>;
    findAll(userId: string): Promise<({
        mediaFiles: {
            id: string;
            createdAt: Date;
            filename: string;
            originalName: string;
            mimeType: string;
            size: number;
            url: string;
            postId: string;
        }[];
        platforms: ({
            socialAccount: {
                platform: import(".prisma/client").$Enums.SocialPlatform;
                username: string;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            postId: string;
            publishedAt: Date | null;
            status: import(".prisma/client").$Enums.PostStatus;
            socialAccountId: string;
            platformPostId: string | null;
            errorMessage: string | null;
        })[];
        analytics: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            postId: string;
            likes: number;
            shares: number;
            comments: number;
            clicks: number;
            impressions: number;
            engagementRate: number;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        content: string;
        scheduledAt: Date | null;
        publishedAt: Date | null;
        status: import(".prisma/client").$Enums.PostStatus;
    })[]>;
    findOne(id: string, userId: string): Promise<{
        mediaFiles: {
            id: string;
            createdAt: Date;
            filename: string;
            originalName: string;
            mimeType: string;
            size: number;
            url: string;
            postId: string;
        }[];
        platforms: ({
            socialAccount: {
                platform: import(".prisma/client").$Enums.SocialPlatform;
                username: string;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            postId: string;
            publishedAt: Date | null;
            status: import(".prisma/client").$Enums.PostStatus;
            socialAccountId: string;
            platformPostId: string | null;
            errorMessage: string | null;
        })[];
        analytics: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            postId: string;
            likes: number;
            shares: number;
            comments: number;
            clicks: number;
            impressions: number;
            engagementRate: number;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        content: string;
        scheduledAt: Date | null;
        publishedAt: Date | null;
        status: import(".prisma/client").$Enums.PostStatus;
    }>;
    update(id: string, updatePostDto: UpdatePostDto, userId: string): Promise<{
        mediaFiles: {
            id: string;
            createdAt: Date;
            filename: string;
            originalName: string;
            mimeType: string;
            size: number;
            url: string;
            postId: string;
        }[];
        platforms: ({
            socialAccount: {
                platform: import(".prisma/client").$Enums.SocialPlatform;
                username: string;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            postId: string;
            publishedAt: Date | null;
            status: import(".prisma/client").$Enums.PostStatus;
            socialAccountId: string;
            platformPostId: string | null;
            errorMessage: string | null;
        })[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        content: string;
        scheduledAt: Date | null;
        publishedAt: Date | null;
        status: import(".prisma/client").$Enums.PostStatus;
    }>;
    remove(id: string, userId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        content: string;
        scheduledAt: Date | null;
        publishedAt: Date | null;
        status: import(".prisma/client").$Enums.PostStatus;
    }>;
    schedule(id: string, scheduledAt: Date, userId: string): Promise<{
        mediaFiles: {
            id: string;
            createdAt: Date;
            filename: string;
            originalName: string;
            mimeType: string;
            size: number;
            url: string;
            postId: string;
        }[];
        platforms: ({
            socialAccount: {
                platform: import(".prisma/client").$Enums.SocialPlatform;
                username: string;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            postId: string;
            publishedAt: Date | null;
            status: import(".prisma/client").$Enums.PostStatus;
            socialAccountId: string;
            platformPostId: string | null;
            errorMessage: string | null;
        })[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        content: string;
        scheduledAt: Date | null;
        publishedAt: Date | null;
        status: import(".prisma/client").$Enums.PostStatus;
    }>;
    publish(id: string, userId: string): Promise<{
        mediaFiles: {
            id: string;
            createdAt: Date;
            filename: string;
            originalName: string;
            mimeType: string;
            size: number;
            url: string;
            postId: string;
        }[];
        platforms: ({
            socialAccount: {
                platform: import(".prisma/client").$Enums.SocialPlatform;
                username: string;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            postId: string;
            publishedAt: Date | null;
            status: import(".prisma/client").$Enums.PostStatus;
            socialAccountId: string;
            platformPostId: string | null;
            errorMessage: string | null;
        })[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        content: string;
        scheduledAt: Date | null;
        publishedAt: Date | null;
        status: import(".prisma/client").$Enums.PostStatus;
    }>;
}
