import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ValidationPipe } from '@nestjs/common'

import {
  Transport,
  MicroserviceOptions,
} from '@nestjs/microservices';


async function bootstrap() {
  const app = await NestFactory.create(AppModule);


  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true
  }))


  app.connectMicroservice<MicroserviceOptions>({
  transport: Transport.MQTT,
  options: {
   url: process.env.MQTT_URL ?? 'mqtt://localhost:1883',
    },
  }, {
     inheritAppConfig: true,
  });

  await app.startAllMicroservices();
  

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
