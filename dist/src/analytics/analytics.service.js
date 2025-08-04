"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnalyticsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../database/prisma.service");
let AnalyticsService = class AnalyticsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getPostAnalytics(postId) {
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
    async getUserAnalytics(userId, startDate, endDate) {
        const whereClause = {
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
        const totalLikes = posts.reduce((sum, post) => sum + (post.analytics?.likes || 0), 0);
        const totalShares = posts.reduce((sum, post) => sum + (post.analytics?.shares || 0), 0);
        const totalComments = posts.reduce((sum, post) => sum + (post.analytics?.comments || 0), 0);
        const totalClicks = posts.reduce((sum, post) => sum + (post.analytics?.clicks || 0), 0);
        const totalImpressions = posts.reduce((sum, post) => sum + (post.analytics?.impressions || 0), 0);
        const averageEngagementRate = publishedPosts > 0
            ? posts.reduce((sum, post) => sum + (post.analytics?.engagementRate || 0), 0) / publishedPosts
            : 0;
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
    async updatePostAnalytics(postId, analyticsData) {
        return this.prisma.postAnalytics.upsert({
            where: { postId },
            update: analyticsData,
            create: {
                postId,
                ...analyticsData,
            },
        });
    }
};
exports.AnalyticsService = AnalyticsService;
exports.AnalyticsService = AnalyticsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], AnalyticsService);
//# sourceMappingURL=analytics.service.js.map