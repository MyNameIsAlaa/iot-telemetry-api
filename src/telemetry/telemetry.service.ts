import { Injectable } from '@nestjs/common';
import { TelemetryCreateDTO } from './dto/telemetry.create.dto.js'
import { InjectRepository } from '@nestjs/typeorm'
import { TelemetryEntity } from './entities/telemetry.entity.js';
import { Repository } from 'typeorm';


@Injectable()
export class TelemetryService {

    constructor(@InjectRepository(TelemetryEntity) private readonly telemetryRepository: Repository<TelemetryEntity> ) {
        
    }

    async getAll(page: number, limit: number) {
        const skip = (page - 1) * limit;
        return await this.telemetryRepository.find({
            order: { timestamp: 'DESC' },
            take: limit,
            skip
       })
    }

    async createTelemetry(telemetry: TelemetryCreateDTO) {
        const telemetryObj = this.telemetryRepository.create({
            ...telemetry,
            timestamp:  new Date(telemetry.timestamp)
        });
        return await this.telemetryRepository.save(telemetryObj)
    }

    async getDevice(device_id: string) {
       return await this.telemetryRepository.find({
             where: { deviceId: device_id },
             order: { timestamp: 'DESC' }
        })
    }

    async getLatestDeviceReading(device_id: string) {
       return await this.telemetryRepository.findOne({
           where: { deviceId: device_id },
           order: { timestamp: 'DESC'}
        })
    }

}
