import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';

@Injectable()
export class AnalyticsService {
  constructor(private prisma: PrismaService) {}

  async getPostAnalytics(postId: string) {
    const analytics = await this.prisma.postAnalytics.findFirst({
      where: { postId },
    });

    if (!analytics) {
      return {
        likes: 0,
        shares: 0,
        comments: 0,
        clicks: 0,
        impressions: 0,
        engagementRate: 0,
      };
    }

    return analytics;
  }

  async getUserAnalytics(userId: string, startDate?: Date, endDate?: Date) {
    const whereClause: any = {
      userId,
    };

    if (startDate && endDate) {
      whereClause.publishedAt = {
        gte: startDate,
        lte: endDate,
      };
    }

    const posts = await this.prisma.post.findMany({
      where: whereClause,
      include: {
        analytics: true,
        platforms: {
          include: {
            socialAccount: {
              select: {
                platform: true,
              },
            },
          },
        },
      },
    });

    const totalPosts = posts.length;
    const publishedPosts = posts.filter((p) => p.status === 'PUBLISHED').length;
    const totalLikes = posts.reduce(
      (sum, post) => sum + (post.analytics?.likes || 0),
      0,
    );
    const totalShares = posts.reduce(
      (sum, post) => sum + (post.analytics?.shares || 0),
      0,
    );
    const totalComments = posts.reduce(
      (sum, post) => sum + (post.analytics?.comments || 0),
      0,
    );
    const totalClicks = posts.reduce(
      (sum, post) => sum + (post.analytics?.clicks || 0),
      0,
    );
    const totalImpressions = posts.reduce(
      (sum, post) => sum + (post.analytics?.impressions || 0),
      0,
    );

    const averageEngagementRate =
      publishedPosts > 0
        ? posts.reduce(
            (sum, post) => sum + (post.analytics?.engagementRate || 0),
            0,
          ) / publishedPosts
        : 0;

    // Platform breakdown
    const platformStats = {};
    posts.forEach((post) => {
      post.platforms.forEach((platform) => {
        const platformName = platform.socialAccount.platform;
        if (!platformStats[platformName]) {
          platformStats[platformName] = {
            posts: 0,
            likes: 0,
            shares: 0,
            comments: 0,
          };
        }
        platformStats[platformName].posts++;
        if (post.analytics) {
          platformStats[platformName].likes += post.analytics.likes;
          platformStats[platformName].shares += post.analytics.shares;
          platformStats[platformName].comments += post.analytics.comments;
        }
      });
    });

    return {
      overview: {
        totalPosts,
        publishedPosts,
        totalLikes,
        totalShares,
        totalComments,
        totalClicks,
        totalImpressions,
        averageEngagementRate,
      },
      platformStats,
      posts: posts.map((post) => ({
        id: post.id,
        content: post.content.substring(0, 100) + '...',
        status: post.status,
        publishedAt: post.publishedAt,
        analytics: post.analytics,
        platforms: post.platforms.map((p) => p.socialAccount.platform),
      })),
    };
  }

  async updatePostAnalytics(postId: string, analyticsData: any) {
    return this.prisma.postAnalytics.upsert({
      where: { postId },
      update: analyticsData,
      create: {
        postId,
        ...analyticsData,
      },
    });
  }
}
