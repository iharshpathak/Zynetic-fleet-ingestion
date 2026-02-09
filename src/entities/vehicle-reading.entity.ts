import { Entity, PrimaryGeneratedColumn, Column, Index } from 'typeorm';

@Entity('vehicle_readings')
@Index(['vehicleId', 'timestamp'])
export class VehicleReading {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  vehicleId: string;

  @Column('float')
  kwhDeliveredDc: number;

  @Column('float')
  soc: number;

  @Column('float')
  batteryTemp: number;

  @Column()
  timestamp: Date;
}
