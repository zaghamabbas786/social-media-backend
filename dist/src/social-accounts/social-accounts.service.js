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
exports.SocialAccountsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../database/prisma.service");
const client_1 = require("@prisma/client");
let SocialAccountsService = class SocialAccountsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createSocialAccountDto, userId) {
        const existingAccount = await this.prisma.socialAccount.findFirst({
            where: {
                platform: createSocialAccountDto.platform,
                userId,
            },
        });
        if (existingAccount) {
            throw new common_1.BadRequestException('Account already exists for this platform');
        }
        return this.prisma.socialAccount.create({
            data: {
                ...createSocialAccountDto,
                userId,
            },
        });
    }
    async findAll(userId) {
        return this.prisma.socialAccount.findMany({
            where: { userId },
            select: {
                id: true,
                platform: true,
                platformId: true,
                username: true,
                isActive: true,
                createdAt: true,
                updatedAt: true,
            },
        });
    }
    async findOne(id, userId) {
        const account = await this.prisma.socialAccount.findFirst({
            where: { id, userId },
            select: {
                id: true,
                platform: true,
                platformId: true,
                username: true,
                isActive: true,
                createdAt: true,
                updatedAt: true,
            },
        });
        if (!account) {
            throw new common_1.NotFoundException('Social account not found');
        }
        return account;
    }
    async update(id, updateSocialAccountDto, userId) {
        await this.findOne(id, userId);
        return this.prisma.socialAccount.update({
            where: { id },
            data: updateSocialAccountDto,
            select: {
                id: true,
                platform: true,
                platformId: true,
                username: true,
                isActive: true,
                createdAt: true,
                updatedAt: true,
            },
        });
    }
    async remove(id, userId) {
        await this.findOne(id, userId);
        return this.prisma.socialAccount.delete({
            where: { id },
        });
    }
    async getPlatforms() {
        return Object.values(client_1.SocialPlatform);
    }
    async refreshToken(id, userId) {
        const account = await this.prisma.socialAccount.findFirst({
            where: { id, userId },
        });
        if (!account) {
            throw new common_1.NotFoundException('Social account not found');
        }
        return { message: 'Token refresh initiated' };
    }
};
exports.SocialAccountsService = SocialAccountsService;
exports.SocialAccountsService = SocialAccountsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], SocialAccountsService);
//# sourceMappingURL=social-accounts.service.js.map