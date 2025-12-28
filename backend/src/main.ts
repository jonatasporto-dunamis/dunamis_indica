import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import cookieParser from 'cookie-parser';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );

  app.use(cookieParser());

  const rawOrigins =
    configService.get<string>('FRONTEND_URL') ?? 'http://localhost:3000';
  const origins = rawOrigins.split(',').map((o) => o.trim());

  app.enableCors({
    origin: origins,
    credentials: true,
  });

  const port = Number(configService.get<string>('PORT') ?? 3001);
  app.setGlobalPrefix('api');
  await app.listen(port);
}
bootstrap();
