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
exports.PostsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../database/prisma.service");
const client_1 = require("@prisma/client");
let PostsService = class PostsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createPostDto, userId) {
        const { platformIds, ...postData } = createPostDto;
        const post = await this.prisma.post.create({
            data: {
                ...postData,
                userId,
            },
            include: {
                mediaFiles: true,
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
        });
        if (platformIds && platformIds.length > 0) {
            const platformConnections = platformIds.map((socialAccountId) => ({
                postId: post.id,
                socialAccountId,
                status: client_1.PostStatus.DRAFT,
            }));
            await this.prisma.postPlatform.createMany({
                data: platformConnections,
            });
            return this.prisma.post.findUnique({
                where: { id: post.id },
                include: {
                    mediaFiles: true,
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
            });
        }
        return post;
    }
    async findAll(userId) {
        return this.prisma.post.findMany({
            where: { userId },
            include: {
                mediaFiles: true,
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
                analytics: true,
            },
            orderBy: { createdAt: 'desc' },
        });
    }
    async findOne(id, userId) {
        const post = await this.prisma.post.findFirst({
            where: { id, userId },
            include: {
                mediaFiles: true,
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
                analytics: true,
            },
        });
        if (!post) {
            throw new common_1.NotFoundException('Post not found');
        }
        return post;
    }
    async update(id, updatePostDto, userId) {
        await this.findOne(id, userId);
        const { platformIds, ...postData } = updatePostDto;
        const updatedPost = await this.prisma.post.update({
            where: { id },
            data: postData,
            include: {
                mediaFiles: true,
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
        });
        if (platformIds !== undefined) {
            await this.prisma.postPlatform.deleteMany({
                where: { postId: id },
            });
            if (platformIds.length > 0) {
                const platformConnections = platformIds.map((socialAccountId) => ({
                    postId: id,
                    socialAccountId,
                    status: client_1.PostStatus.DRAFT,
                }));
                await this.prisma.postPlatform.createMany({
                    data: platformConnections,
                });
            }
            return this.prisma.post.findUnique({
                where: { id },
                include: {
                    mediaFiles: true,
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
            });
        }
        return updatedPost;
    }
    async remove(id, userId) {
        await this.findOne(id, userId);
        return this.prisma.post.delete({
            where: { id },
        });
    }
    async schedule(id, scheduledAt, userId) {
        const post = await this.findOne(id, userId);
        if (post.status !== client_1.PostStatus.DRAFT) {
            throw new common_1.BadRequestException('Only draft posts can be scheduled');
        }
        return this.prisma.post.update({
            where: { id },
            data: {
                scheduledAt,
                status: client_1.PostStatus.SCHEDULED,
            },
            include: {
                mediaFiles: true,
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
        });
    }
    async publish(id, userId) {
        const post = await this.findOne(id, userId);
        if (post.status !== client_1.PostStatus.DRAFT &&
            post.status !== client_1.PostStatus.SCHEDULED) {
            throw new common_1.BadRequestException('Post cannot be published');
        }
        return this.prisma.post.update({
            where: { id },
            data: {
                status: client_1.PostStatus.PUBLISHING,
                publishedAt: new Date(),
            },
            include: {
                mediaFiles: true,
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
        });
    }
};
exports.PostsService = PostsService;
exports.PostsService = PostsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PostsService);
//# sourceMappingURL=posts.service.js.map