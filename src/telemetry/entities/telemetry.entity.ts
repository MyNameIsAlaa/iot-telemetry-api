import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn
}
    from 'typeorm'


@Entity('telemetry')
export class TelemetryEntity{

    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: 'uuid', unique: true})
    messageId: string;

    @Column({ type: 'varchar', length: 100 })
    deviceId: string;

    @Column({ type: 'double precision' })
    temperature: number;

    @Column({ type: 'double precision' })
    humidity: number;

    @Column({ type: 'timestamptz' })
    timestamp: Date;

    @CreateDateColumn({ type: 'timestamptz' })
    createdAt: Date;

}