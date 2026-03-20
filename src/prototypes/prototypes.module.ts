import { Module } from '@nestjs/common';
import { MulterModule } from '@nestjs/platform-express';
import { PrototypesController } from './prototypes.controller.js';
import { PrototypesService } from './prototypes.service.js';

@Module({
  imports: [
    MulterModule.register({
      limits: { fileSize: 50 * 1024 * 1024 },
    }),
  ],
  controllers: [PrototypesController],
  providers: [PrototypesService],
})
export class PrototypesModule {}
