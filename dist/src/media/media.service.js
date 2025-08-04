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
exports.MediaService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../database/prisma.service");
const AWS = require("aws-sdk");
const uuid_1 = require("uuid");
let MediaService = class MediaService {
    constructor(prisma) {
        this.prisma = prisma;
        this.s3 = new AWS.S3({
            accessKeyId: process.env.AWS_ACCESS_KEY_ID || 'your-aws-access-key',
            secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || 'your-aws-secret-key',
            region: process.env.AWS_REGION || 'us-east-1',
        });
    }
    async uploadFile(file, postId) {
        const fileExtension = file.originalname.split('.').pop();
        const fileName = `${(0, uuid_1.v4)()}.${fileExtension}`;
        const key = `posts/${postId}/${fileName}`;
        const uploadParams = {
            Bucket: process.env.AWS_S3_BUCKET || 'your-s3-bucket-name',
            Key: key,
            Body: file.buffer,
            ContentType: file.mimetype,
            ACL: 'public-read',
        };
        try {
            const result = await this.s3.upload(uploadParams).promise();
            const mediaFile = await this.prisma.mediaFile.create({
                data: {
                    filename: fileName,
                    originalName: file.originalname,
                    mimeType: file.mimetype,
                    size: file.size,
                    url: result.Location,
                    postId,
                },
            });
            return mediaFile;
        }
        catch (error) {
            throw new Error(`Failed to upload file: ${error.message}`);
        }
    }
    async deleteFile(fileId, userId) {
        const file = await this.prisma.mediaFile.findFirst({
            where: {
                id: fileId,
                post: {
                    userId,
                },
            },
            include: {
                post: true,
            },
        });
        if (!file) {
            throw new Error('File not found');
        }
        const key = `posts/${file.postId}/${file.filename}`;
        const deleteParams = {
            Bucket: process.env.AWS_S3_BUCKET || 'your-s3-bucket-name',
            Key: key,
        };
        try {
            await this.s3.deleteObject(deleteParams).promise();
        }
        catch (error) {
            console.error('Failed to delete file from S3:', error);
        }
        await this.prisma.mediaFile.delete({
            where: { id: fileId },
        });
        return { message: 'File deleted successfully' };
    }
    async getPostFiles(postId, userId) {
        const post = await this.prisma.post.findFirst({
            where: { id: postId, userId },
            include: {
                mediaFiles: true,
            },
        });
        if (!post) {
            throw new Error('Post not found');
        }
        return post.mediaFiles;
    }
};
exports.MediaService = MediaService;
exports.MediaService = MediaService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], MediaService);
//# sourceMappingURL=media.service.js.map