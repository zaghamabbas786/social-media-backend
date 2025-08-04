import { Queue } from 'bull';
import { PrismaService } from '../database/prisma.service';
export declare class SchedulingService {
    private postPublishingQueue;
    private prisma;
    constructor(postPublishingQueue: Queue, prisma: PrismaService);
    schedulePost(postId: string, scheduledAt: Date): Promise<{
        message: string;
    }>;
    getScheduledPosts(userId: string): Promise<({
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
    })[]>;
    cancelScheduledPost(postId: string, userId: string): Promise<{
        message: string;
    }>;
}
