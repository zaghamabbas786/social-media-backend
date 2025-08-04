import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { CreateSocialAccountDto } from './dto/create-social-account.dto';
import { UpdateSocialAccountDto } from './dto/update-social-account.dto';
import { SocialPlatform } from '@prisma/client';

@Injectable()
export class SocialAccountsService {
  constructor(private prisma: PrismaService) {}

  async create(createSocialAccountDto: CreateSocialAccountDto, userId: string) {
    // Check if account already exists for this platform and user
    const existingAccount = await this.prisma.socialAccount.findFirst({
      where: {
        platform: createSocialAccountDto.platform,
        userId,
      },
    });

    if (existingAccount) {
      throw new BadRequestException('Account already exists for this platform');
    }

    return this.prisma.socialAccount.create({
      data: {
        ...createSocialAccountDto,
        userId,
      },
    });
  }

  async findAll(userId: string) {
    return this.prisma.socialAccount.findMany({
      where: { userId },
      select: {
        id: true,
        platform: true,
        platformId: true,
        username: true,
        isActive: true,
        createdAt: true,
        updatedAt: true,
      },
    });
  }

  async findOne(id: string, userId: string) {
    const account = await this.prisma.socialAccount.findFirst({
      where: { id, userId },
      select: {
        id: true,
        platform: true,
        platformId: true,
        username: true,
        isActive: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!account) {
      throw new NotFoundException('Social account not found');
    }

    return account;
  }

  async update(
    id: string,
    updateSocialAccountDto: UpdateSocialAccountDto,
    userId: string,
  ) {
    await this.findOne(id, userId); // Check if account exists

    return this.prisma.socialAccount.update({
      where: { id },
      data: updateSocialAccountDto,
      select: {
        id: true,
        platform: true,
        platformId: true,
        username: true,
        isActive: true,
        createdAt: true,
        updatedAt: true,
      },
    });
  }

  async remove(id: string, userId: string) {
    await this.findOne(id, userId); // Check if account exists

    return this.prisma.socialAccount.delete({
      where: { id },
    });
  }

  async getPlatforms() {
    return Object.values(SocialPlatform);
  }

  async refreshToken(id: string, userId: string) {
    const account = await this.prisma.socialAccount.findFirst({
      where: { id, userId },
    });

    if (!account) {
      throw new NotFoundException('Social account not found');
    }

    // Implement platform-specific token refresh logic here
    // This would involve calling the respective platform's OAuth refresh endpoint

    return { message: 'Token refresh initiated' };
  }
}
