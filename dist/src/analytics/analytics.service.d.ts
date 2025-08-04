import { PrismaService } from '../database/prisma.service';
export declare class AnalyticsService {
    private prisma;
    constructor(prisma: PrismaService);
    getPostAnalytics(postId: string): Promise<{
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
    getUserAnalytics(userId: string, startDate?: Date, endDate?: Date): Promise<{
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
    updatePostAnalytics(postId: string, analyticsData: any): Promise<{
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
    }>;
}
