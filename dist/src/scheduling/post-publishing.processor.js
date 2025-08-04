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
exports.PostPublishingProcessor = exports.PostStatus = void 0;
const bull_1 = require("@nestjs/bull");
const prisma_service_1 = require("../database/prisma.service");
var PostStatus;
(function (PostStatus) {
    PostStatus["DRAFT"] = "DRAFT";
    PostStatus["SCHEDULED"] = "SCHEDULED";
    PostStatus["PUBLISHING"] = "PUBLISHING";
    PostStatus["PUBLISHED"] = "PUBLISHED";
    PostStatus["FAILED"] = "FAILED";
})(PostStatus || (exports.PostStatus = PostStatus = {}));
let PostPublishingProcessor = class PostPublishingProcessor {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async handleScheduledPost(job) {
        const { postId } = job.data;
        try {
            const post = await this.prisma.post.findUnique({
                where: { id: postId },
                include: {
                    platforms: {
                        include: {
                            socialAccount: true,
                        },
                    },
                },
            });
            if (!post) {
                throw new Error('Post not found');
            }
            await this.prisma.post.update({
                where: { id: postId },
                data: { status: PostStatus.PUBLISHING },
            });
            for (const platform of post.platforms) {
                try {
                    await this.publishToPlatform(post, platform);
                    await this.prisma.postPlatform.update({
                        where: { id: platform.id },
                        data: {
                            status: PostStatus.PUBLISHED,
                            publishedAt: new Date(),
                        },
                    });
                }
                catch (error) {
                    await this.prisma.postPlatform.update({
                        where: { id: platform.id },
                        data: {
                            status: PostStatus.FAILED,
                            errorMessage: error.message,
                        },
                    });
                }
            }
            const platformStatuses = await this.prisma.postPlatform.findMany({
                where: { postId },
                select: { status: true },
            });
            const hasFailures = platformStatuses.some((p) => p.status === PostStatus.FAILED);
            const hasSuccesses = platformStatuses.some((p) => p.status === PostStatus.PUBLISHED);
            let finalStatus = PostStatus.PUBLISHED;
            if (hasFailures && !hasSuccesses) {
                finalStatus = PostStatus.FAILED;
            }
            else if (hasFailures && hasSuccesses) {
                finalStatus = PostStatus.PUBLISHED;
            }
            await this.prisma.post.update({
                where: { id: postId },
                data: {
                    status: finalStatus,
                    publishedAt: new Date(),
                },
            });
        }
        catch (error) {
            await this.prisma.post.update({
                where: { id: postId },
                data: {
                    status: PostStatus.FAILED,
                },
            });
            throw error;
        }
    }
    async publishToPlatform(post, platform) {
        const platformName = platform.socialAccount.platform.toLowerCase();
        await new Promise((resolve) => setTimeout(resolve, 1000));
        if (Math.random() < 0.9) {
            console.log(`Successfully published to ${platformName}`);
        }
        else {
            throw new Error(`Failed to publish to ${platformName}`);
        }
    }
};
exports.PostPublishingProcessor = PostPublishingProcessor;
__decorate([
    (0, bull_1.Process)('publish-scheduled-post'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PostPublishingProcessor.prototype, "handleScheduledPost", null);
exports.PostPublishingProcessor = PostPublishingProcessor = __decorate([
    (0, bull_1.Processor)('post-publishing'),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PostPublishingProcessor);
//# sourceMappingURL=post-publishing.processor.js.map