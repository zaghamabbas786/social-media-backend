import {
  Controller,
  Post,
  Get,
  Delete,
  Param,
  UseGuards,
  Request,
  UseInterceptors,
  UploadedFile,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiConsumes,
} from '@nestjs/swagger';

import { MediaService } from './media.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Media')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('media')
export class MediaController {
  constructor(private readonly mediaService: MediaService) {}

  @Post('upload/:postId')
  @ApiOperation({ summary: 'Upload a file for a post' })
  @ApiConsumes('multipart/form-data')
  @ApiResponse({ status: 201, description: 'File uploaded successfully' })
  @UseInterceptors(FileInterceptor('file'))
  uploadFile(
    @UploadedFile() file: Express.Multer.File,
    @Param('postId') postId: string,
  ) {
    return this.mediaService.uploadFile(file, postId);
  }

  @Get('posts/:postId')
  @ApiOperation({ summary: 'Get all files for a post' })
  @ApiResponse({ status: 200, description: 'Files retrieved successfully' })
  getPostFiles(@Param('postId') postId: string, @Request() req) {
    return this.mediaService.getPostFiles(postId, req.user.id);
  }

  @Delete(':fileId')
  @ApiOperation({ summary: 'Delete a file' })
  @ApiResponse({ status: 200, description: 'File deleted successfully' })
  deleteFile(@Param('fileId') fileId: string, @Request() req) {
    return this.mediaService.deleteFile(fileId, req.user.id);
  }
}
