import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bull';

import { SchedulingController } from './scheduling.controller';
import { SchedulingService } from './scheduling.service';
import { PostPublishingProcessor } from './post-publishing.processor';

@Module({
  imports: [
    BullModule.registerQueue({
      name: 'post-publishing',
    }),
  ],
  controllers: [SchedulingController],
  providers: [SchedulingService, PostPublishingProcessor],
  exports: [SchedulingService],
})
export class SchedulingModule {}
