import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { VehicleReading } from '../entities/vehicle-reading.entity';
import { MeterReading } from '../entities/meter-reading.entity';

@Injectable()
export class AnalyticsService {
  constructor(
    @InjectRepository(VehicleReading)
    private vehicleRepo: Repository<VehicleReading>,
    @InjectRepository(MeterReading)
    private meterRepo: Repository<MeterReading>,
  ) {}

  async performance(vehicleId: string) {
    const since = new Date(Date.now() - 24 * 60 * 60 * 1000);

    const vehicleStats = await this.vehicleRepo
      .createQueryBuilder('v')
      .select('SUM(v.kwhDeliveredDc)', 'dc')
      .addSelect('AVG(v.batteryTemp)', 'avgTemp')
      .where('v.vehicleId = :vehicleId', { vehicleId })
      .andWhere('v.timestamp >= :since', { since })
      .getRawOne();

    const meterStats = await this.meterRepo
      .createQueryBuilder('m')
      .select('SUM(m.kwhConsumedAc)', 'ac')
      .where('m.timestamp >= :since', { since })
      .getRawOne();

    const efficiency =
      vehicleStats.dc && meterStats.ac
        ? vehicleStats.dc / meterStats.ac
        : 0;

    return {
      totalAc: meterStats.ac || 0,
      totalDc: vehicleStats.dc || 0,
      efficiency,
      avgBatteryTemp: vehicleStats.avgTemp || 0,
    };
  }
}
