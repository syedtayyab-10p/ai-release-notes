import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 👇 ENABLE CORS HERE (Before the app starts listening to traffic) 👇
  app.enableCors({
    // Allow your local Next.js frontend port (usually 3000 or 3001)
    origin: ['http://localhost:3000', 'http://localhost:3001'],
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true, // Allows cookies or authorization headers if added later
  });

  // Enable global data validation for all incoming requests
  app.useGlobalPipes(new ValidationPipe());

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
