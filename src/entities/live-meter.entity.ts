import { Entity, PrimaryColumn, Column } from 'typeorm';

@Entity('live_meters')
export class LiveMeter {
  @PrimaryColumn()
  meterId: string;

  @Column('float')
  lastKwhAc: number;

  @Column('float')
  voltage: number;

  @Column()
  updatedAt: Date;
}
