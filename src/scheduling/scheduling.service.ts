import { Injectable } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bull';
import { Queue } from 'bull';
import { PrismaService } from '../database/prisma.service';

@Injectable()
export class SchedulingService {
  constructor(
    @InjectQueue('post-publishing') private postPublishingQueue: Queue,
    private prisma: PrismaService,
  ) {}

  async schedulePost(postId: string, scheduledAt: Date) {
    // Add job to queue with delay
    const delay = scheduledAt.getTime() - Date.now();

    if (delay <= 0) {
      throw new Error('Scheduled time must be in the future');
    }

    await this.postPublishingQueue.add(
      'publish-scheduled-post',
      { postId },
      { delay },
    );

    return { message: 'Post scheduled successfully' };
  }

  async getScheduledPosts(userId: string) {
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

  async cancelScheduledPost(postId: string, userId: string) {
    // Remove job from queue
    const jobs = await this.postPublishingQueue.getJobs(['delayed']);
    const job = jobs.find((job) => job.data.postId === postId);

    if (job) {
      await job.remove();
    }

    // Update post status
    await this.prisma.post.update({
      where: { id: postId, userId },
      data: { status: 'DRAFT', scheduledAt: null },
    });

    return { message: 'Scheduled post cancelled successfully' };
  }
}
