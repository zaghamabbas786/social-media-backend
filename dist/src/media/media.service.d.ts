import { PrismaService } from '../database/prisma.service';
export declare class MediaService {
    private prisma;
    private s3;
    constructor(prisma: PrismaService);
    uploadFile(file: Express.Multer.File, postId: string): Promise<{
        id: string;
        filename: string;
        originalName: string;
        mimeType: string;
        size: number;
        url: string;
        createdAt: Date;
        postId: string;
    }>;
    deleteFile(fileId: string, userId: string): Promise<{
        message: string;
    }>;
    getPostFiles(postId: string, userId: string): Promise<{
        id: string;
        filename: string;
        originalName: string;
        mimeType: string;
        size: number;
        url: string;
        createdAt: Date;
        postId: string;
    }[]>;
}
