import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { Attendance } from './entities/attendance.entity';

@Injectable()
export class AttendanceService {
    constructor(
        @InjectRepository(Attendance)
        private attendanceRepository: Repository<Attendance>,
    ) { }

    async checkIn(
        employeeId: number,
        photoPath: string,
        notes?: string,
        latitude?: number,
        longitude?: number,
        locationAddress?: string,
    ) {
        const today = new Date();
        const startOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 0, 0, 0);
        const endOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 23, 59, 59);

        const existing = await this.attendanceRepository.findOne({
            where: {
                employee: { id: employeeId },
                checkInTime: Between(startOfDay, endOfDay),
            },
        });

        if (existing) {
            throw new BadRequestException('Anda sudah melakukan absensi hari ini');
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

    async checkOut(employeeId: number) {
        const today = new Date();
        const startOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 0, 0, 0);
        const endOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 23, 59, 59);

        const attendance = await this.attendanceRepository.findOne({
            where: {
                employee: { id: employeeId },
                checkInTime: Between(startOfDay, endOfDay),
            },
        });

        if (!attendance) throw new BadRequestException('Belum melakukan check-in hari ini');
        if (attendance.checkOutTime) throw new BadRequestException('Sudah melakukan check-out hari ini');

        attendance.checkOutTime = new Date();
        return this.attendanceRepository.save(attendance);
    }

    async findAll(employeeId?: number, startDate?: string, endDate?: string) {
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

    async findByEmployee(employeeId: number) {
        return this.attendanceRepository.find({
            where: { employee: { id: employeeId } },
            order: { checkInTime: 'DESC' },
        });
    }
}