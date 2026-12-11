import { Controller, Post, Body,Get,Param, Query } from '@nestjs/common';
import { TelemetryCreateDTO } from './dto/telemetry.create.dto.js';
import { TelemetryService } from './telemetry.service.js';
import { ParseIntPipe,DefaultValuePipe } from '@nestjs/common';
import { PaginationPipe} from '../pagination/pagination.pipe.js'
@Controller('telemetry')
export class TelemetryController {

    constructor(private readonly telemetryService: TelemetryService) {
        
    }

    @Get()
    async getAll(@Query('page',new DefaultValuePipe(1), new PaginationPipe()) page:number = 1, @Query('limit',new DefaultValuePipe(20), new PaginationPipe(100)) limit: number = 20) {
        return this.telemetryService.getAll(page, limit);
    }

    @Get(':device_id')
    async getDevice(@Param('device_id') device_id:string) {
        return this.telemetryService.getDevice(device_id)
    }

    @Get(':device_id/latest')
    async getLatestReading(@Param('device_id') device_id:string) {
        return this.telemetryService.getLatestDeviceReading(device_id)
    }


    @Post()
    create(@Body() telemetry: TelemetryCreateDTO) {
       return this.telemetryService.createTelemetry(telemetry);
    }


}
