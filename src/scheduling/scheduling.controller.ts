import {
  Controller,
  Get,
  Delete,
  Param,
  UseGuards,
  Request,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';

import { SchedulingService } from './scheduling.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Scheduling')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('scheduling')
export class SchedulingController {
  constructor(private readonly schedulingService: SchedulingService) {}

  @Get('scheduled')
  @ApiOperation({ summary: 'Get all scheduled posts' })
  @ApiResponse({
    status: 200,
    description: 'Scheduled posts retrieved successfully',
  })
  getScheduledPosts(@Request() req) {
    return this.schedulingService.getScheduledPosts(req.user.id);
  }

  @Delete('scheduled/:id')
  @ApiOperation({ summary: 'Cancel a scheduled post' })
  @ApiResponse({
    status: 200,
    description: 'Scheduled post cancelled successfully',
  })
  cancelScheduledPost(@Param('id') id: string, @Request() req) {
    return this.schedulingService.cancelScheduledPost(id, req.user.id);
  }
}
