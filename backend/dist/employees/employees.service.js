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
exports.EmployeesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const employee_entity_1 = require("./entities/employee.entity");
const user_entity_1 = require("../auth/entities/user.entity");
let EmployeesService = class EmployeesService {
    employeeRepository;
    userRepository;
    constructor(employeeRepository, userRepository) {
        this.employeeRepository = employeeRepository;
        this.userRepository = userRepository;
    }
    async findAll() {
        return this.employeeRepository.find({
            relations: ['user'],
            where: { isActive: true },
            order: { createdAt: 'DESC' },
        });
    }
    async findOne(id) {
        const employee = await this.employeeRepository.findOne({
            where: { id },
            relations: ['user'],
        });
        if (!employee)
            throw new common_1.NotFoundException('Karyawan tidak ditemukan');
        return employee;
    }
    async create(dto) {
        const user = await this.userRepository.findOne({ where: { id: dto.userId } });
        if (!user)
            throw new common_1.NotFoundException('User tidak ditemukan');
        const existing = await this.employeeRepository.findOne({
            where: { nik: dto.nik },
        });
        if (existing)
            throw new common_1.ConflictException('NIK sudah terdaftar');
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
    async update(id, dto) {
        await this.findOne(id);
        await this.employeeRepository.update(id, dto);
        return this.findOne(id);
    }
    async remove(id) {
        await this.findOne(id);
        await this.employeeRepository.update(id, { isActive: false });
        return { message: 'Karyawan berhasil dihapus' };
    }
};
exports.EmployeesService = EmployeesService;
exports.EmployeesService = EmployeesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(employee_entity_1.Employee)),
    __param(1, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], EmployeesService);
//# sourceMappingURL=employees.service.js.map