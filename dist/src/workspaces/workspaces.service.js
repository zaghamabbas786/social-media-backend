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
exports.WorkspacesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../database/prisma.service");
const client_1 = require("@prisma/client");
let WorkspacesService = class WorkspacesService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createWorkspaceDto, userId) {
        const workspace = await this.prisma.workspace.create({
            data: createWorkspaceDto,
        });
        await this.prisma.workspaceUser.create({
            data: {
                userId,
                workspaceId: workspace.id,
                role: client_1.WorkspaceRole.OWNER,
            },
        });
        return workspace;
    }
    async findAll(userId) {
        return this.prisma.workspace.findMany({
            where: {
                users: {
                    some: {
                        userId,
                    },
                },
            },
            include: {
                users: {
                    include: {
                        user: {
                            select: {
                                id: true,
                                name: true,
                                email: true,
                                avatar: true,
                            },
                        },
                    },
                },
            },
        });
    }
    async findOne(id, userId) {
        const workspace = await this.prisma.workspace.findFirst({
            where: {
                id,
                users: {
                    some: {
                        userId,
                    },
                },
            },
            include: {
                users: {
                    include: {
                        user: {
                            select: {
                                id: true,
                                name: true,
                                email: true,
                                avatar: true,
                            },
                        },
                    },
                },
            },
        });
        if (!workspace) {
            throw new common_1.NotFoundException('Workspace not found');
        }
        return workspace;
    }
    async update(id, updateWorkspaceDto, userId) {
        await this.findOne(id, userId);
        return this.prisma.workspace.update({
            where: { id },
            data: updateWorkspaceDto,
        });
    }
    async remove(id, userId) {
        await this.findOne(id, userId);
        return this.prisma.workspace.delete({
            where: { id },
        });
    }
    async addUser(workspaceId, userId, targetUserId, role = client_1.WorkspaceRole.MEMBER) {
        await this.findOne(workspaceId, userId);
        const existingUser = await this.prisma.workspaceUser.findUnique({
            where: {
                userId_workspaceId: {
                    userId: targetUserId,
                    workspaceId,
                },
            },
        });
        if (existingUser) {
            throw new common_1.BadRequestException('User is already a member of this workspace');
        }
        return this.prisma.workspaceUser.create({
            data: {
                userId: targetUserId,
                workspaceId,
                role,
            },
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        avatar: true,
                    },
                },
            },
        });
    }
    async removeUser(workspaceId, userId, targetUserId) {
        await this.findOne(workspaceId, userId);
        return this.prisma.workspaceUser.delete({
            where: {
                userId_workspaceId: {
                    userId: targetUserId,
                    workspaceId,
                },
            },
        });
    }
};
exports.WorkspacesService = WorkspacesService;
exports.WorkspacesService = WorkspacesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], WorkspacesService);
//# sourceMappingURL=workspaces.service.js.map