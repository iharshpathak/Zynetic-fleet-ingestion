import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AnalyticsController } from './analytics.controller';
import { AnalyticsService } from './analytics.service';
import { VehicleReading } from '../entities/vehicle-reading.entity';
import { MeterReading } from '../entities/meter-reading.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([VehicleReading, MeterReading]),
  ],
  controllers: [AnalyticsController],
  providers: [AnalyticsService],
})
export class AnalyticsModule {}
