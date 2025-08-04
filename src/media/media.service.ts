import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import * as AWS from 'aws-sdk';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class MediaService {
  private s3: AWS.S3;

  constructor(private prisma: PrismaService) {
    this.s3 = new AWS.S3({
      accessKeyId: process.env.AWS_ACCESS_KEY_ID || 'your-aws-access-key',
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || 'your-aws-secret-key',
      region: process.env.AWS_REGION || 'us-east-1',
    });
  }

  async uploadFile(file: Express.Multer.File, postId: string) {
    const fileExtension = file.originalname.split('.').pop();
    const fileName = `${uuidv4()}.${fileExtension}`;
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

      // Save file metadata to database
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
    } catch (error) {
      throw new Error(`Failed to upload file: ${error.message}`);
    }
  }

  async deleteFile(fileId: string, userId: string) {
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

    // Delete from S3
    const key = `posts/${file.postId}/${file.filename}`;
    const deleteParams = {
      Bucket: process.env.AWS_S3_BUCKET || 'your-s3-bucket-name',
      Key: key,
    };

    try {
      await this.s3.deleteObject(deleteParams).promise();
    } catch (error) {
      console.error('Failed to delete file from S3:', error);
    }

    // Delete from database
    await this.prisma.mediaFile.delete({
      where: { id: fileId },
    });

    return { message: 'File deleted successfully' };
  }

  async getPostFiles(postId: string, userId: string) {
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
}
