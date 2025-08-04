import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Request,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';

import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Posts')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new post' })
  @ApiResponse({ status: 201, description: 'Post created successfully' })
  create(@Body() createPostDto: CreatePostDto, @Request() req) {
    return this.postsService.create(createPostDto, req.user.id);
  }

  @Get()
  @ApiOperation({ summary: 'Get all posts for the current user' })
  @ApiResponse({ status: 200, description: 'Posts retrieved successfully' })
  findAll(@Request() req) {
    return this.postsService.findAll(req.user.id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get post by ID' })
  @ApiResponse({ status: 200, description: 'Post retrieved successfully' })
  @ApiResponse({ status: 404, description: 'Post not found' })
  findOne(@Param('id') id: string, @Request() req) {
    return this.postsService.findOne(id, req.user.id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update post' })
  @ApiResponse({ status: 200, description: 'Post updated successfully' })
  @ApiResponse({ status: 404, description: 'Post not found' })
  update(
    @Param('id') id: string,
    @Body() updatePostDto: UpdatePostDto,
    @Request() req,
  ) {
    return this.postsService.update(id, updatePostDto, req.user.id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete post' })
  @ApiResponse({ status: 200, description: 'Post deleted successfully' })
  @ApiResponse({ status: 404, description: 'Post not found' })
  remove(@Param('id') id: string, @Request() req) {
    return this.postsService.remove(id, req.user.id);
  }

  @Post(':id/schedule')
  @ApiOperation({ summary: 'Schedule a post' })
  @ApiResponse({ status: 200, description: 'Post scheduled successfully' })
  @ApiResponse({ status: 400, description: 'Post cannot be scheduled' })
  schedule(
    @Param('id') id: string,
    @Body() body: { scheduledAt: Date },
    @Request() req,
  ) {
    return this.postsService.schedule(id, body.scheduledAt, req.user.id);
  }

  @Post(':id/publish')
  @ApiOperation({ summary: 'Publish a post immediately' })
  @ApiResponse({ status: 200, description: 'Post published successfully' })
  @ApiResponse({ status: 400, description: 'Post cannot be published' })
  publish(@Param('id') id: string, @Request() req) {
    return this.postsService.publish(id, req.user.id);
  }
}
