import { Module } from '@nestjs/common';
import { TelemetryController } from './telemetry.controller.js';
import { TelemetryService } from './telemetry.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TelemetryEntity } from './entities/telemetry.entity.js';
import { TelemetryMQTTController } from './telemetry.mqtt.controller.js';

@Module({
  controllers: [TelemetryController, TelemetryMQTTController],
  providers: [TelemetryService],
  imports: [
    TypeOrmModule.forFeature([TelemetryEntity])
  ]
})
export class TelemetryModule {}
