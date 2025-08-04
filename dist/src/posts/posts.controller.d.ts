import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
export declare class PostsController {
    private readonly postsService;
    constructor(postsService: PostsService);
    create(createPostDto: CreatePostDto, req: any): Promise<{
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
    findAll(req: any): Promise<({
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
    findOne(id: string, req: any): Promise<{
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
    update(id: string, updatePostDto: UpdatePostDto, req: any): Promise<{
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
    remove(id: string, req: any): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        content: string;
        scheduledAt: Date | null;
        publishedAt: Date | null;
        status: import(".prisma/client").$Enums.PostStatus;
    }>;
    schedule(id: string, body: {
        scheduledAt: Date;
    }, req: any): Promise<{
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
    publish(id: string, req: any): Promise<{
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
