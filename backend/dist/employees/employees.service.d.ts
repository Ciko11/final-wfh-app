import { Repository } from 'typeorm';
import { Employee } from './entities/employee.entity';
import { User } from '../auth/entities/user.entity';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';
export declare class EmployeesService {
    private employeeRepository;
    private userRepository;
    constructor(employeeRepository: Repository<Employee>, userRepository: Repository<User>);
    findAll(): Promise<Employee[]>;
    findOne(id: number): Promise<Employee>;
    create(dto: CreateEmployeeDto): Promise<Employee>;
    update(id: number, dto: UpdateEmployeeDto): Promise<Employee>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
