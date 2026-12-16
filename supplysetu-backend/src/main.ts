import 'reflect-metadata';
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import helmet from 'helmet';
import { AppModule } from './app.module';
async function bootstrap() {
 const app = await NestFactory.create(AppModule);
 app.use(helmet());
 const origins=(process.env.FRONTEND_URL ?? process.env.FRONTEND_ORIGIN ?? 'http://localhost:3000').split(',').map((s)=>s.trim()).filter(Boolean);
 app.enableCors({ origin: origins, credentials: true });
 app.setGlobalPrefix('api');
 app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }));
 const port = Number(process.env.PORT ?? 4000);
 await app.listen(port, '0.0.0.0');
 console.log(`SupplySetu API listening on http://localhost:${port}/api`);
}
bootstrap();
