import { Entity, PrimaryGeneratedColumn, Column, Index } from 'typeorm';

@Entity('meter_readings')
@Index(['meterId', 'timestamp'])
export class MeterReading {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  meterId: string;

  @Column('float')
  kwhConsumedAc: number;

  @Column('float')
  voltage: number;

  @Column()
  timestamp: Date;
}
