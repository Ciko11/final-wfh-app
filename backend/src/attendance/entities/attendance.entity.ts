import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Employee } from '../../employees/entities/employee.entity';

@Entity('attendances')
export class Attendance {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => Employee)
    @JoinColumn()
    employee: Employee;

    @Column({ type: 'datetime' })
    checkInTime: Date;

    @Column({ type: 'datetime', nullable: true })
    checkOutTime: Date;

    @Column()
    photoPath: string;

    @Column({ type: 'decimal', precision: 10, scale: 8, nullable: true })
    latitude: number;

    @Column({ type: 'decimal', precision: 11, scale: 8, nullable: true })
    longitude: number;

    @Column({ nullable: true })
    locationAddress: string;

    @Column({ type: 'enum', enum: ['present', 'late', 'absent'], default: 'present' })
    status: string;

    @Column({ nullable: true, type: 'text' })
    notes: string;

    @CreateDateColumn()
    createdAt: Date;
}