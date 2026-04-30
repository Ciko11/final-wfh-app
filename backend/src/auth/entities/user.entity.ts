import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    OneToOne,
} from 'typeorm';
import { Employee } from '../../employees/entities/employee.entity';

@Entity('users')
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ unique: true })
    email: string;

    @Column()
    password: string;

    @Column({ type: 'enum', enum: ['employee', 'admin'], default: 'employee' })
    role: string;

    @OneToOne(() => Employee, (employee) => employee.user)
    employee: Employee;

    @CreateDateColumn()
    createdAt: Date;
}