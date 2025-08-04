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

import { SocialAccountsService } from './social-accounts.service';
import { CreateSocialAccountDto } from './dto/create-social-account.dto';
import { UpdateSocialAccountDto } from './dto/update-social-account.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Social Accounts')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('social-accounts')
export class SocialAccountsController {
  constructor(private readonly socialAccountsService: SocialAccountsService) {}

  @Post()
  @ApiOperation({ summary: 'Connect a social media account' })
  @ApiResponse({ status: 201, description: 'Account connected successfully' })
  @ApiResponse({
    status: 400,
    description: 'Account already exists for this platform',
  })
  create(
    @Body() createSocialAccountDto: CreateSocialAccountDto,
    @Request() req,
  ) {
    return this.socialAccountsService.create(
      createSocialAccountDto,
      req.user.id,
    );
  }

  @Get()
  @ApiOperation({ summary: 'Get all connected social accounts' })
  @ApiResponse({ status: 200, description: 'Accounts retrieved successfully' })
  findAll(@Request() req) {
    return this.socialAccountsService.findAll(req.user.id);
  }

  @Get('platforms')
  @ApiOperation({ summary: 'Get available social platforms' })
  @ApiResponse({ status: 200, description: 'Platforms retrieved successfully' })
  getPlatforms() {
    return this.socialAccountsService.getPlatforms();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get social account by ID' })
  @ApiResponse({ status: 200, description: 'Account retrieved successfully' })
  @ApiResponse({ status: 404, description: 'Account not found' })
  findOne(@Param('id') id: string, @Request() req) {
    return this.socialAccountsService.findOne(id, req.user.id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update social account' })
  @ApiResponse({ status: 200, description: 'Account updated successfully' })
  @ApiResponse({ status: 404, description: 'Account not found' })
  update(
    @Param('id') id: string,
    @Body() updateSocialAccountDto: UpdateSocialAccountDto,
    @Request() req,
  ) {
    return this.socialAccountsService.update(
      id,
      updateSocialAccountDto,
      req.user.id,
    );
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Disconnect social account' })
  @ApiResponse({
    status: 200,
    description: 'Account disconnected successfully',
  })
  @ApiResponse({ status: 404, description: 'Account not found' })
  remove(@Param('id') id: string, @Request() req) {
    return this.socialAccountsService.remove(id, req.user.id);
  }

  @Post(':id/refresh-token')
  @ApiOperation({ summary: 'Refresh social account token' })
  @ApiResponse({ status: 200, description: 'Token refresh initiated' })
  @ApiResponse({ status: 404, description: 'Account not found' })
  refreshToken(@Param('id') id: string, @Request() req) {
    return this.socialAccountsService.refreshToken(id, req.user.id);
  }
}
