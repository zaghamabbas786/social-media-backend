import { IsString, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateWorkspaceDto {
  @ApiProperty({ example: 'My Team Workspace' })
  @IsString()
  name: string;

  @ApiProperty({
    example: 'A workspace for our team collaboration',
    required: false,
  })
  @IsOptional()
  @IsString()
  description?: string;
}
