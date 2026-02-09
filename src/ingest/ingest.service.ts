import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MeterReading } from '../entities/meter-reading.entity';
import { VehicleReading } from '../entities/vehicle-reading.entity';
import { LiveMeter } from '../entities/live-meter.entity';
import { LiveVehicle } from '../entities/live-vehicle.entity';
import { IngestDto } from './dto/ingest.dto';

@Injectable()
export class IngestService {
  constructor(
    @InjectRepository(MeterReading)
    private meterRepo: Repository<MeterReading>,
    @InjectRepository(VehicleReading)
    private vehicleRepo: Repository<VehicleReading>,
    @InjectRepository(LiveMeter)
    private liveMeterRepo: Repository<LiveMeter>,
    @InjectRepository(LiveVehicle)
    private liveVehicleRepo: Repository<LiveVehicle>,
  ) {}

  async ingest(data: IngestDto) {
    const now = new Date(data.timestamp);

    if (data.type === 'METER') {
      await this.meterRepo.insert({
        meterId: data.meterId,
        kwhConsumedAc: data.kwhConsumedAc,
        voltage: data.voltage,
        timestamp: now,
      });

      await this.liveMeterRepo.save({
        meterId: data.meterId,
        lastKwhAc: data.kwhConsumedAc,
        voltage: data.voltage,
        updatedAt: now,
      });
    }

    if (data.type === 'VEHICLE') {
      await this.vehicleRepo.insert({
        vehicleId: data.vehicleId,
        kwhDeliveredDc: data.kwhDeliveredDc,
        soc: data.soc,
        batteryTemp: data.batteryTemp,
        timestamp: now,
      });

      await this.liveVehicleRepo.save({
        vehicleId: data.vehicleId,
        soc: data.soc,
        lastKwhDc: data.kwhDeliveredDc,
        batteryTemp: data.batteryTemp,
        updatedAt: now,
      });
    }

    return { status: 'ok' };
  }
}
