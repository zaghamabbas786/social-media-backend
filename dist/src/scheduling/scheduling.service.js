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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SchedulingService = void 0;
const common_1 = require("@nestjs/common");
const bull_1 = require("@nestjs/bull");
const prisma_service_1 = require("../database/prisma.service");
let SchedulingService = class SchedulingService {
    constructor(postPublishingQueue, prisma) {
        this.postPublishingQueue = postPublishingQueue;
        this.prisma = prisma;
    }
    async schedulePost(postId, scheduledAt) {
        const delay = scheduledAt.getTime() - Date.now();
        if (delay <= 0) {
            throw new Error('Scheduled time must be in the future');
        }
        await this.postPublishingQueue.add('publish-scheduled-post', { postId }, { delay });
        return { message: 'Post scheduled successfully' };
    }
    async getScheduledPosts(userId) {
        return this.prisma.post.findMany({
            where: {
                userId,
                status: 'SCHEDULED',
                scheduledAt: {
                    gte: new Date(),
                },
            },
            include: {
                platforms: {
                    include: {
                        socialAccount: {
                            select: {
                                platform: true,
                                username: true,
                            },
                        },
                    },
                },
            },
            orderBy: { scheduledAt: 'asc' },
        });
    }
    async cancelScheduledPost(postId, userId) {
        const jobs = await this.postPublishingQueue.getJobs(['delayed']);
        const job = jobs.find((job) => job.data.postId === postId);
        if (job) {
            await job.remove();
        }
        await this.prisma.post.update({
            where: { id: postId, userId },
            data: { status: 'DRAFT', scheduledAt: null },
        });
        return { message: 'Scheduled post cancelled successfully' };
    }
};
exports.SchedulingService = SchedulingService;
exports.SchedulingService = SchedulingService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, bull_1.InjectQueue)('post-publishing')),
    __metadata("design:paramtypes", [Object, prisma_service_1.PrismaService])
], SchedulingService);
//# sourceMappingURL=scheduling.service.js.map