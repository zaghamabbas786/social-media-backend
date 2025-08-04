import { MediaService } from './media.service';
export declare class MediaController {
    private readonly mediaService;
    constructor(mediaService: MediaService);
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
    getPostFiles(postId: string, req: any): Promise<{
        id: string;
        filename: string;
        originalName: string;
        mimeType: string;
        size: number;
        url: string;
        createdAt: Date;
        postId: string;
    }[]>;
    deleteFile(fileId: string, req: any): Promise<{
        message: string;
    }>;
}
