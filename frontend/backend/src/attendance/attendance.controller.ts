import {
    Controller, Post, Get, Body, UseGuards,
    UseInterceptors, UploadedFile, Request, Query,
    BadRequestException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { AttendanceService } from './attendance.service';
import { CreateAttendanceDto } from './dto/create-attendance.dto';

@Controller('attendance')
@UseGuards(JwtAuthGuard)
export class AttendanceController {
    constructor(private attendanceService: AttendanceService) { }

    @Post('check-in')
    @UseInterceptors(FileInterceptor('photo', {
        storage: diskStorage({
            destination: './uploads/attendance',
            filename: (req, file, cb) => {
                const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
                cb(null, `checkin-${uniqueSuffix}${extname(file.originalname)}`);
            },
        }),
        fileFilter: (req, file, cb) => {
            if (!file.mimetype.match(/\/(jpg|jpeg|png)$/)) {
                return cb(new BadRequestException('Hanya file JPG/PNG'), false);
            }
            cb(null, true);
        },
        limits: { fileSize: 5 * 1024 * 1024 },
    }))
    async checkIn(
        @Request() req,
        @UploadedFile() photo: Express.Multer.File,
        @Body() dto: CreateAttendanceDto,
    ) {
        if (!photo) throw new BadRequestException('Foto wajib diupload');
        if (!req.user.employeeId) throw new BadRequestException('User tidak terhubung ke data karyawan');

        return this.attendanceService.checkIn(
            req.user.employeeId,
            `uploads/attendance/${photo.filename}`,
            dto.notes,
            dto.latitude ? +dto.latitude : undefined,
            dto.longitude ? +dto.longitude : undefined,
            dto.locationAddress,
        );
    }

    @Post('check-out')
    checkOut(@Request() req) {
        if (!req.user.employeeId) throw new BadRequestException('User tidak terhubung ke data karyawan');
        return this.attendanceService.checkOut(req.user.employeeId);
    }

    @Get()
    findAll(
        @Request() req,
        @Query('employeeId') employeeId: string,
        @Query('startDate') startDate: string,
        @Query('endDate') endDate: string,
    ) {
        if (req.user.role === 'employee') {
            return this.attendanceService.findByEmployee(req.user.employeeId);
        }
        return this.attendanceService.findAll(
            employeeId ? +employeeId : undefined,
            startDate,
            endDate,
        );
    }
}