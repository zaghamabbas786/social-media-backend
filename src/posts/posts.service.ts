import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { PostStatus } from '@prisma/client';

@Injectable()
export class PostsService {
  constructor(private prisma: PrismaService) {}

  async create(createPostDto: CreatePostDto, userId: string) {
    const { platformIds, ...postData } = createPostDto;

    // Create the post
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

    // If platform IDs are provided, create platform connections
    if (platformIds && platformIds.length > 0) {
      const platformConnections = platformIds.map((socialAccountId) => ({
        postId: post.id,
        socialAccountId,
        status: PostStatus.DRAFT,
      }));

      await this.prisma.postPlatform.createMany({
        data: platformConnections,
      });

      // Reload the post with platform connections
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

  async findAll(userId: string) {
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

  async findOne(id: string, userId: string) {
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
      throw new NotFoundException('Post not found');
    }

    return post;
  }

  async update(id: string, updatePostDto: UpdatePostDto, userId: string) {
    await this.findOne(id, userId); // Check if post exists

    const { platformIds, ...postData } = updatePostDto;

    // Update the post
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

    // If platform IDs are provided, update platform connections
    if (platformIds !== undefined) {
      // Delete existing platform connections
      await this.prisma.postPlatform.deleteMany({
        where: { postId: id },
      });

      // Create new platform connections
      if (platformIds.length > 0) {
        const platformConnections = platformIds.map((socialAccountId) => ({
          postId: id,
          socialAccountId,
          status: PostStatus.DRAFT,
        }));

        await this.prisma.postPlatform.createMany({
          data: platformConnections,
        });
      }

      // Reload the post with updated platform connections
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

  async remove(id: string, userId: string) {
    await this.findOne(id, userId); // Check if post exists

    return this.prisma.post.delete({
      where: { id },
    });
  }

  async schedule(id: string, scheduledAt: Date, userId: string) {
    const post = await this.findOne(id, userId);

    if (post.status !== PostStatus.DRAFT) {
      throw new BadRequestException('Only draft posts can be scheduled');
    }

    return this.prisma.post.update({
      where: { id },
      data: {
        scheduledAt,
        status: PostStatus.SCHEDULED,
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

  async publish(id: string, userId: string) {
    const post = await this.findOne(id, userId);

    if (
      post.status !== PostStatus.DRAFT &&
      post.status !== PostStatus.SCHEDULED
    ) {
      throw new BadRequestException('Post cannot be published');
    }

    return this.prisma.post.update({
      where: { id },
      data: {
        status: PostStatus.PUBLISHING,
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
}
