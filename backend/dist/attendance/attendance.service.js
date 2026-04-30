"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AttendanceService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const attendance_entity_1 = require("./entities/attendance.entity");
let AttendanceService = class AttendanceService {
    attendanceRepository;
    constructor(attendanceRepository) {
        this.attendanceRepository = attendanceRepository;
    }
    async checkIn(employeeId, photoPath, notes, latitude, longitude, locationAddress) {
        const today = new Date();
        const startOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 0, 0, 0);
        const endOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 23, 59, 59);
        const existing = await this.attendanceRepository.findOne({
            where: {
                employee: { id: employeeId },
                checkInTime: (0, typeorm_2.Between)(startOfDay, endOfDay),
            },
        });
        if (existing) {
            throw new common_1.BadRequestException('Anda sudah melakukan absensi hari ini');
        }
        const checkInTime = new Date();
        const lateThreshold = new Date();
        lateThreshold.setHours(9, 0, 0, 0);
        const status = checkInTime > lateThreshold ? 'late' : 'present';
        const attendance = this.attendanceRepository.create({
            employee: { id: employeeId },
            checkInTime,
            photoPath,
            status,
            notes,
            latitude,
            longitude,
            locationAddress,
        });
        return this.attendanceRepository.save(attendance);
    }
    async checkOut(employeeId) {
        const today = new Date();
        const startOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 0, 0, 0);
        const endOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 23, 59, 59);
        const attendance = await this.attendanceRepository.findOne({
            where: {
                employee: { id: employeeId },
                checkInTime: (0, typeorm_2.Between)(startOfDay, endOfDay),
            },
        });
        if (!attendance)
            throw new common_1.BadRequestException('Belum melakukan check-in hari ini');
        if (attendance.checkOutTime)
            throw new common_1.BadRequestException('Sudah melakukan check-out hari ini');
        attendance.checkOutTime = new Date();
        return this.attendanceRepository.save(attendance);
    }
    async findAll(employeeId, startDate, endDate) {
        const query = this.attendanceRepository.createQueryBuilder('attendance')
            .leftJoinAndSelect('attendance.employee', 'employee')
            .leftJoinAndSelect('employee.user', 'user')
            .orderBy('attendance.checkInTime', 'DESC');
        if (employeeId) {
            query.andWhere('employee.id = :employeeId', { employeeId });
        }
        if (startDate && endDate) {
            query.andWhere('attendance.checkInTime BETWEEN :start AND :end', {
                start: new Date(startDate),
                end: new Date(endDate + 'T23:59:59'),
            });
        }
        return query.getMany();
    }
    async findByEmployee(employeeId) {
        return this.attendanceRepository.find({
            where: { employee: { id: employeeId } },
            order: { checkInTime: 'DESC' },
        });
    }
};
exports.AttendanceService = AttendanceService;
exports.AttendanceService = AttendanceService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(attendance_entity_1.Attendance)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], AttendanceService);
//# sourceMappingURL=attendance.service.js.map