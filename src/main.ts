import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import { TransformInterceptor } from './interceptors/transformer.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  configureSwagger(app);

  app.useGlobalPipes(new ValidationPipe());
  app.useGlobalInterceptors(new TransformInterceptor());

  await app.listen(process.env.PORT ?? 3000);
}

const configureSwagger = (app: INestApplication<unknown>) => {
  const config = new DocumentBuilder()
    .addBearerAuth()
    .setTitle('Task Management')
    .setDescription('Simple Tasks Management API')
    .setVersion('1.0')
    .build();

  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, documentFactory);
};

bootstrap();
