import { Entity, PrimaryColumn, Column } from 'typeorm';

@Entity('live_vehicles')
export class LiveVehicle {
  @PrimaryColumn()
  vehicleId: string;

  @Column('float')
  soc: number;

  @Column('float')
  lastKwhDc: number;

  @Column('float')
  batteryTemp: number;

  @Column()
  updatedAt: Date;
}
