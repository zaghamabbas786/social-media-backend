import { SchedulingService } from './scheduling.service';
export declare class SchedulingController {
    private readonly schedulingService;
    constructor(schedulingService: SchedulingService);
    getScheduledPosts(req: any): Promise<({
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
    cancelScheduledPost(id: string, req: any): Promise<{
        message: string;
    }>;
}
