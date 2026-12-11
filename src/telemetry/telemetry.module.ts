import { Module } from '@nestjs/common';
import { TelemetryController } from './telemetry.controller.js';
import { TelemetryService } from './telemetry.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TelemetryEntity } from './entities/telemetry.entity.js';
import { TelemetryMQTTController } from './telemetry.mqtt.controller.js';
import { BullModule } from '@nestjs/bullmq';
import {TelemetryProcessor } from './telemetry.processor.js'
@Module({
  controllers: [TelemetryController, TelemetryMQTTController],
  providers: [TelemetryService, TelemetryProcessor],
  imports: [ 
    TypeOrmModule.forFeature([TelemetryEntity]),
    BullModule.registerQueue({
      name: 'telemetry'
    })
  ]
})
export class TelemetryModule {}
