import { Injectable } from '@nestjs/common';
import { TelemetryCreateDTO } from './dto/telemetry.create.dto.js'
import { InjectRepository } from '@nestjs/typeorm'
import { TelemetryEntity } from './entities/telemetry.entity.js';
import { Repository } from 'typeorm';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';

@Injectable()
export class TelemetryService {

    constructor(
        @InjectQueue('telemetry')
        private readonly telemetryQueue: Queue,

        @InjectRepository(TelemetryEntity) private readonly telemetryRepository: Repository<TelemetryEntity>) {
        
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
        const result = await this.telemetryRepository.createQueryBuilder()
            .insert()
            .into(TelemetryEntity)
            .values({
                ...telemetry,
                timestamp: new Date(telemetry.timestamp)
            })
            .orIgnore()
            .returning(['id'])
            .execute();
        
            if (result.raw.length === 0) {
                return {
                status: 'duplicate',
                messageId: telemetry.messageId,
                };
            }

            return {
                status: 'saved',
                id: result.raw[0].id,
                messageId: telemetry.messageId,
            };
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



    async enqueueTelemetry(telemetry: TelemetryCreateDTO) {
       await this.telemetryQueue.add(
            'save-telemetry',
            telemetry,
        );

        return {
            status: 'queued',
            messageId: telemetry.messageId,
        };
     }

    
}
