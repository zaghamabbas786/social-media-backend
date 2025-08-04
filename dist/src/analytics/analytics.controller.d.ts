import { AnalyticsService } from './analytics.service';
export declare class AnalyticsController {
    private readonly analyticsService;
    constructor(analyticsService: AnalyticsService);
    getUserAnalytics(req: any, startDate?: string, endDate?: string): Promise<{
        overview: {
            totalPosts: number;
            publishedPosts: number;
            totalLikes: number;
            totalShares: number;
            totalComments: number;
            totalClicks: number;
            totalImpressions: number;
            averageEngagementRate: number;
        };
        platformStats: {};
        posts: {
            id: string;
            content: string;
            status: import(".prisma/client").$Enums.PostStatus;
            publishedAt: Date;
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
            platforms: import(".prisma/client").$Enums.SocialPlatform[];
        }[];
    }>;
    getPostAnalytics(id: string): Promise<{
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
    } | {
        likes: number;
        shares: number;
        comments: number;
        clicks: number;
        impressions: number;
        engagementRate: number;
    }>;
}
