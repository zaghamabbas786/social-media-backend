import { PrismaService } from '../database/prisma.service';
import { CreateWorkspaceDto } from './dto/create-workspace.dto';
import { UpdateWorkspaceDto } from './dto/update-workspace.dto';
import { WorkspaceRole } from '@prisma/client';
export declare class WorkspacesService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createWorkspaceDto: CreateWorkspaceDto, userId: string): Promise<{
        id: string;
        name: string;
        description: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    findAll(userId: string): Promise<({
        users: ({
            user: {
                id: string;
                name: string;
                email: string;
                avatar: string;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            role: import(".prisma/client").$Enums.WorkspaceRole;
            userId: string;
            workspaceId: string;
        })[];
    } & {
        id: string;
        name: string;
        description: string | null;
        createdAt: Date;
        updatedAt: Date;
    })[]>;
    findOne(id: string, userId: string): Promise<{
        users: ({
            user: {
                id: string;
                name: string;
                email: string;
                avatar: string;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            role: import(".prisma/client").$Enums.WorkspaceRole;
            userId: string;
            workspaceId: string;
        })[];
    } & {
        id: string;
        name: string;
        description: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    update(id: string, updateWorkspaceDto: UpdateWorkspaceDto, userId: string): Promise<{
        id: string;
        name: string;
        description: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    remove(id: string, userId: string): Promise<{
        id: string;
        name: string;
        description: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    addUser(workspaceId: string, userId: string, targetUserId: string, role?: WorkspaceRole): Promise<{
        user: {
            id: string;
            name: string;
            email: string;
            avatar: string;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        role: import(".prisma/client").$Enums.WorkspaceRole;
        userId: string;
        workspaceId: string;
    }>;
    removeUser(workspaceId: string, userId: string, targetUserId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        role: import(".prisma/client").$Enums.WorkspaceRole;
        userId: string;
        workspaceId: string;
    }>;
}
