import { Process, Processor } from '@nestjs/bull';
import { Job } from 'bull';
import { PrismaService } from '../database/prisma.service';

// Define PostStatus enum here to fix import error
export enum PostStatus {
  DRAFT = 'DRAFT',
  SCHEDULED = 'SCHEDULED',
  PUBLISHING = 'PUBLISHING',
  PUBLISHED = 'PUBLISHED',
  FAILED = 'FAILED',
}

@Processor('post-publishing')
export class PostPublishingProcessor {
  constructor(private prisma: PrismaService) {}

  @Process('publish-scheduled-post')
  async handleScheduledPost(job: Job<{ postId: string }>) {
    const { postId } = job.data;

    try {
      // Get the post with platform connections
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

      // Update post status to publishing
      await this.prisma.post.update({
        where: { id: postId },
        data: { status: PostStatus.PUBLISHING },
      });

      // Publish to each platform
      for (const platform of post.platforms) {
        try {
          await this.publishToPlatform(post, platform);

          // Update platform status to published
          await this.prisma.postPlatform.update({
            where: { id: platform.id },
            data: {
              status: PostStatus.PUBLISHED,
              publishedAt: new Date(),
            },
          });
        } catch (error) {
          // Update platform status to failed
          await this.prisma.postPlatform.update({
            where: { id: platform.id },
            data: {
              status: PostStatus.FAILED,
              errorMessage: error.message,
            },
          });
        }
      }

      // Update overall post status
      const platformStatuses = await this.prisma.postPlatform.findMany({
        where: { postId },
        select: { status: true },
      });

      const hasFailures = platformStatuses.some(
        (p) => p.status === PostStatus.FAILED,
      );
      const hasSuccesses = platformStatuses.some(
        (p) => p.status === PostStatus.PUBLISHED,
      );

      let finalStatus: PostStatus = PostStatus.PUBLISHED;
      if (hasFailures && !hasSuccesses) {
        finalStatus = PostStatus.FAILED;
      } else if (hasFailures && hasSuccesses) {
        finalStatus = PostStatus.PUBLISHED; // Partial success
      }

      await this.prisma.post.update({
        where: { id: postId },
        data: {
          status: finalStatus,
          publishedAt: new Date(),
        },
      });
    } catch (error) {
      // Update post status to failed
      await this.prisma.post.update({
        where: { id: postId },
        data: {
          status: PostStatus.FAILED,
        },
      });

      throw error;
    }
  }

  private async publishToPlatform(post: any, platform: any) {
    // This is where you would implement platform-specific publishing logic
    // For now, we'll simulate the publishing process

    const platformName = platform.socialAccount.platform.toLowerCase();

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Simulate random success/failure for demo purposes
    if (Math.random() < 0.9) {
      // 90% success rate
      console.log(`Successfully published to ${platformName}`);
    } else {
      throw new Error(`Failed to publish to ${platformName}`);
    }
  }
}
