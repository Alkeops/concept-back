import { Module } from '@nestjs/common';
import { PrototypesModule } from './prototypes/prototypes.module.js';

@Module({
  imports: [PrototypesModule],
})
export class AppModule {}
