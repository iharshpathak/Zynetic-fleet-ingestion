import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { IngestController } from './ingest.controller';
import { IngestService } from './ingest.service';
import { MeterReading } from '../entities/meter-reading.entity';
import { VehicleReading } from '../entities/vehicle-reading.entity';
import { LiveMeter } from '../entities/live-meter.entity';
import { LiveVehicle } from '../entities/live-vehicle.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      MeterReading,
      VehicleReading,
      LiveMeter,
      LiveVehicle,
    ]),
  ],
  controllers: [IngestController],
  providers: [IngestService],
})
export class IngestModule {}
