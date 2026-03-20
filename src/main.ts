import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import * as path from 'path';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.enableCors();
  app.useStaticAssets(path.resolve(__dirname, '..', 'boilerplate', 'public'), {
    prefix: '/',
  });
  await app.listen(process.env.PORT ?? 3001);
}
bootstrap();
