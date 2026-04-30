import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Employee } from './entities/employee.entity';
import { User } from '../auth/entities/user.entity';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';

@Injectable()
export class EmployeesService {
    constructor(
        @InjectRepository(Employee)
        private employeeRepository: Repository<Employee>,
        @InjectRepository(User)
        private userRepository: Repository<User>,
    ) { }

    async findAll() {
        return this.employeeRepository.find({
            relations: ['user'],
            where: { isActive: true },
            order: { createdAt: 'DESC' },
        });
    }

    async findOne(id: number) {
        const employee = await this.employeeRepository.findOne({
            where: { id },
            relations: ['user'],
        });
        if (!employee) throw new NotFoundException('Karyawan tidak ditemukan');
        return employee;
    }

    async create(dto: CreateEmployeeDto) {
        const user = await this.userRepository.findOne({ where: { id: dto.userId } });
        if (!user) throw new NotFoundException('User tidak ditemukan');

        const existing = await this.employeeRepository.findOne({
            where: { nik: dto.nik },
        });
        if (existing) throw new ConflictException('NIK sudah terdaftar');

        const employee = this.employeeRepository.create({
            user,
            nik: dto.nik,
            fullName: dto.fullName,
            department: dto.department,
            position: dto.position,
            phone: dto.phone,
        });

        return this.employeeRepository.save(employee);
    }

    async update(id: number, dto: UpdateEmployeeDto) {
        await this.findOne(id);
        await this.employeeRepository.update(id, dto);
        return this.findOne(id);
    }

    async remove(id: number) {
        await this.findOne(id);
        await this.employeeRepository.update(id, { isActive: false });
        return { message: 'Karyawan berhasil dihapus' };
    }
}