import { Employee } from '../../employees/entities/employee.entity';
export declare class Attendance {
    id: number;
    employee: Employee;
    checkInTime: Date;
    checkOutTime: Date;
    photoPath: string;
    latitude: number;
    longitude: number;
    locationAddress: string;
    status: string;
    notes: string;
    createdAt: Date;
}
