import { AttendanceService } from './attendance.service';
import { CreateAttendanceDto } from './dto/create-attendance.dto';
export declare class AttendanceController {
    private attendanceService;
    constructor(attendanceService: AttendanceService);
    checkIn(req: any, photo: Express.Multer.File, dto: CreateAttendanceDto): Promise<import("./entities/attendance.entity").Attendance>;
    checkOut(req: any): Promise<import("./entities/attendance.entity").Attendance>;
    findAll(req: any, employeeId: string, startDate: string, endDate: string): Promise<import("./entities/attendance.entity").Attendance[]>;
}
