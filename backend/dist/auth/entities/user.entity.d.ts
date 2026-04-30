import { Employee } from '../../employees/entities/employee.entity';
export declare class User {
    id: number;
    email: string;
    password: string;
    role: string;
    employee: Employee;
    createdAt: Date;
}
