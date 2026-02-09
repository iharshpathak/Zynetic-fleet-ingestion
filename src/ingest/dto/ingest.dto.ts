import { IsString, IsNumber, IsIn } from 'class-validator';

export class IngestDto {
  @IsIn(['METER', 'VEHICLE'])
  type: 'METER' | 'VEHICLE';

  @IsString()
  meterId?: string;

  @IsString()
  vehicleId?: string;

  @IsNumber()
  kwhConsumedAc?: number;

  @IsNumber()
  voltage?: number;

  @IsNumber()
  kwhDeliveredDc?: number;

  @IsNumber()
  soc?: number;

  @IsNumber()
  batteryTemp?: number;

  timestamp: Date;
}
