import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { getRepositoryToken } from '@nestjs/typeorm';
import { User } from '../auth/entities/user.entity';
import { Employee } from '../employees/entities/employee.entity';
import * as bcrypt from 'bcryptjs';

async function seed() {
    const app = await NestFactory.createApplicationContext(AppModule);

    const userRepository = app.get(getRepositoryToken(User));
    const employeeRepository = app.get(getRepositoryToken(Employee));

    // Cek apakah admin sudah ada
    const existingAdmin = await userRepository.findOne({
        where: { email: 'admin@wfh.com' },
    });

    if (!existingAdmin) {
        // Buat user admin
        const hashedPassword = await bcrypt.hash('admin123', 10);
        const admin = userRepository.create({
            email: 'admin@wfh.com',
            password: hashedPassword,
            role: 'admin',
        });
        await userRepository.save(admin);
        console.log('✅ Admin user created: admin@wfh.com / admin123');
    } else {
        console.log('⚠️  Admin sudah ada, skip...');
    }

    // Buat sample employee
    const existingEmployee = await userRepository.findOne({
        where: { email: 'karyawan@wfh.com' },
    });

    if (!existingEmployee) {
        const hashedPassword = await bcrypt.hash('karyawan123', 10);
        const employeeUser = userRepository.create({
            email: 'karyawan@wfh.com',
            password: hashedPassword,
            role: 'employee',
        });
        const savedUser = await userRepository.save(employeeUser);

        const employee = employeeRepository.create({
            user: savedUser,
            nik: 'EMP001',
            fullName: 'Karyawan Demo',
            department: 'Engineering',
            position: 'Developer',
            phone: '08123456789',
        });
        await employeeRepository.save(employee);
        console.log('✅ Employee created: karyawan@wfh.com / karyawan123');
    } else {
        console.log('⚠️  Employee sudah ada, skip...');
    }

    console.log('🌱 Seeding selesai!');
    await app.close();
}

seed().catch(console.error);