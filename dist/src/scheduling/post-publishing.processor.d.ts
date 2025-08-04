import { Job } from 'bull';
import { PrismaService } from '../database/prisma.service';
export declare enum PostStatus {
    DRAFT = "DRAFT",
    SCHEDULED = "SCHEDULED",
    PUBLISHING = "PUBLISHING",
    PUBLISHED = "PUBLISHED",
    FAILED = "FAILED"
}
export declare class PostPublishingProcessor {
    private prisma;
    constructor(prisma: PrismaService);
    handleScheduledPost(job: Job<{
        postId: string;
    }>): Promise<void>;
    private publishToPlatform;
}
