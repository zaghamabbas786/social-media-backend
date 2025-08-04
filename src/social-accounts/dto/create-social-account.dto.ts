import { IsEnum, IsString, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { SocialPlatform } from '@prisma/client';

export class CreateSocialAccountDto {
  @ApiProperty({ enum: SocialPlatform, example: SocialPlatform.LINKEDIN })
  @IsEnum(SocialPlatform)
  platform: SocialPlatform;

  @ApiProperty({ example: '123456789' })
  @IsString()
  platformId: string;

  @ApiProperty({ example: 'johndoe' })
  @IsString()
  username: string;

  @ApiProperty({ example: 'access_token_here' })
  @IsString()
  accessToken: string;

  @ApiProperty({ example: 'refresh_token_here', required: false })
  @IsOptional()
  @IsString()
  refreshToken?: string;

  @ApiProperty({ example: '2024-01-01T00:00:00Z', required: false })
  @IsOptional()
  expiresAt?: Date;
}
