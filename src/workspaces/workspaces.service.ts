import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { CreateWorkspaceDto } from './dto/create-workspace.dto';
import { UpdateWorkspaceDto } from './dto/update-workspace.dto';
import { WorkspaceRole } from '@prisma/client';

@Injectable()
export class WorkspacesService {
  constructor(private prisma: PrismaService) {}

  async create(createWorkspaceDto: CreateWorkspaceDto, userId: string) {
    const workspace = await this.prisma.workspace.create({
      data: createWorkspaceDto,
    });

    // Add creator as owner
    await this.prisma.workspaceUser.create({
      data: {
        userId,
        workspaceId: workspace.id,
        role: WorkspaceRole.OWNER,
      },
    });

    return workspace;
  }

  async findAll(userId: string) {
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

  async findOne(id: string, userId: string) {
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
      throw new NotFoundException('Workspace not found');
    }

    return workspace;
  }

  async update(
    id: string,
    updateWorkspaceDto: UpdateWorkspaceDto,
    userId: string,
  ) {
    await this.findOne(id, userId); // Check if workspace exists and user has access

    return this.prisma.workspace.update({
      where: { id },
      data: updateWorkspaceDto,
    });
  }

  async remove(id: string, userId: string) {
    await this.findOne(id, userId); // Check if workspace exists and user has access

    return this.prisma.workspace.delete({
      where: { id },
    });
  }

  async addUser(
    workspaceId: string,
    userId: string,
    targetUserId: string,
    role: WorkspaceRole = WorkspaceRole.MEMBER,
  ) {
    await this.findOne(workspaceId, userId); // Check if user has access to workspace

    const existingUser = await this.prisma.workspaceUser.findUnique({
      where: {
        userId_workspaceId: {
          userId: targetUserId,
          workspaceId,
        },
      },
    });

    if (existingUser) {
      throw new BadRequestException(
        'User is already a member of this workspace',
      );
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

  async removeUser(workspaceId: string, userId: string, targetUserId: string) {
    await this.findOne(workspaceId, userId); // Check if user has access to workspace

    return this.prisma.workspaceUser.delete({
      where: {
        userId_workspaceId: {
          userId: targetUserId,
          workspaceId,
        },
      },
    });
  }
}
