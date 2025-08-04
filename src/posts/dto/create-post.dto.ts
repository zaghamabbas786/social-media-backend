import { IsString, IsOptional, IsArray, IsDateString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreatePostDto {
  @ApiProperty({ example: 'Check out our latest product launch!' })
  @IsString()
  content: string;

  @ApiProperty({ example: ['2024-01-01T10:00:00Z'], required: false })
  @IsOptional()
  @IsDateString()
  scheduledAt?: Date;

  @ApiProperty({
    example: ['social-account-id-1', 'social-account-id-2'],
    required: false,
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  platformIds?: string[];
}
