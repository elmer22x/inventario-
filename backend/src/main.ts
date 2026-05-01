import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Habilitar CORS (ya viene incluido en NestJS)
  app.enableCors({
    origin: 'http://localhost:4200',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
  });
  
  app.setGlobalPrefix('api/v1');
  
  await app.listen(3000);
  console.log('Backend corriendo en http://localhost:3000');
  console.log('CORS habilitado para http://localhost:4200');
}
bootstrap();