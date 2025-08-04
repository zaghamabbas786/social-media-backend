import {
  Controller,
  Get,
  Param,
  Query,
  UseGuards,
  Request,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';

import { AnalyticsService } from './analytics.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Analytics')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get('overview')
  @ApiOperation({ summary: 'Get user analytics overview' })
  @ApiResponse({ status: 200, description: 'Analytics retrieved successfully' })
  getUserAnalytics(
    @Request() req,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    const start = startDate ? new Date(startDate) : undefined;
    const end = endDate ? new Date(endDate) : undefined;
    return this.analyticsService.getUserAnalytics(req.user.id, start, end);
  }

  @Get('posts/:id')
  @ApiOperation({ summary: 'Get analytics for a specific post' })
  @ApiResponse({
    status: 200,
    description: 'Post analytics retrieved successfully',
  })
  getPostAnalytics(@Param('id') id: string) {
    return this.analyticsService.getPostAnalytics(id);
  }
}
