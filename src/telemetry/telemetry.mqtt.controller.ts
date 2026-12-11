import { Controller } from '@nestjs/common';
import {
  EventPattern,
  Payload,
} from '@nestjs/microservices';

import {TelemetryService} from './telemetry.service.js'
import { TelemetryCreateDTO } from './dto/telemetry.create.dto.js';


@Controller()
export class TelemetryMQTTController{

    constructor(private readonly telemetryService: TelemetryService) {
        
    }



    @EventPattern(['devices/+/telemetry'])
    async listen(@Payload() payload:TelemetryCreateDTO) {
        console.log('MQTT RECEIVED:', payload);
        const saved = await this.telemetryService.createTelemetry(payload);
        console.log('MQTT SAVED:', saved);
        return saved;
    }
}