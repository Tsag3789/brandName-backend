import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';
import cookieParser from 'cookie-parser';

async function bootstrap() {
    const app = await NestFactory.create(AppModule, {
        instrument: ObserveInstrument,
    });

    app.useGlobalPipes(
        new ValidationPipe({
            whitelist: true,
            forbidNonWhitelisted: true,
            transform: true,
        }),
    );

    app.use(cookieParser());

    app.enableCors({
        origin: [
            'http://localhost:3000',
            process.env.FRONTEND_URL,
        ].filter(Boolean),
        credentials: true,
    });

    await app.listen(process.env.PORT ?? 4000);
}

await bootstrap();