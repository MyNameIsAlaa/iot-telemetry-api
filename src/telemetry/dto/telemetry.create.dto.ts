import {
    IsString,
    IsNumber,
    IsDateString,
    IsNotEmpty,
    Min,
    Max,
    MaxLength,
    IsUUID
} from 'class-validator'

export class TelemetryCreateDTO{

    @IsUUID()
    messageId: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    deviceId: string;

    @IsNumber()
    @Min(-50)
    @Max(150)
    temperature: number;

    @IsNumber()
    @Min(0)
    @Max(100)
    humidity: number;

    @IsDateString()
    timestamp: string;

}