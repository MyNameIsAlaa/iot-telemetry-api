import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { TelemetryService } from './telemetry.service.js';
import { TelemetryCreateDTO } from './dto/telemetry.create.dto.js';

@Processor('telemetry')
export class TelemetryProcessor extends WorkerHost {
  constructor(
    private readonly telemetryService: TelemetryService,
  ) {
    super();
  }

  async process(job: Job<TelemetryCreateDTO>) {
    switch (job.name) {
      case 'save-telemetry':
        return this.telemetryService.createTelemetry(job.data);

      default:
        throw new Error(`Unknown job: ${job.name}`);
    }
  }
}