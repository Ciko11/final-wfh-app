import { Repository } from 'typeorm';
import { Attendance } from './entities/attendance.entity';
export declare class AttendanceService {
    private attendanceRepository;
    constructor(attendanceRepository: Repository<Attendance>);
    checkIn(employeeId: number, photoPath: string, notes?: string, latitude?: number, longitude?: number, locationAddress?: string): Promise<Attendance>;
    checkOut(employeeId: number): Promise<Attendance>;
    findAll(employeeId?: number, startDate?: string, endDate?: string): Promise<Attendance[]>;
    findByEmployee(employeeId: number): Promise<Attendance[]>;
}
