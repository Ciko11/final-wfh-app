"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("../app.module");
const typeorm_1 = require("@nestjs/typeorm");
const user_entity_1 = require("../auth/entities/user.entity");
const employee_entity_1 = require("../employees/entities/employee.entity");
const bcrypt = __importStar(require("bcryptjs"));
async function seed() {
    const app = await core_1.NestFactory.createApplicationContext(app_module_1.AppModule);
    const userRepository = app.get((0, typeorm_1.getRepositoryToken)(user_entity_1.User));
    const employeeRepository = app.get((0, typeorm_1.getRepositoryToken)(employee_entity_1.Employee));
    const existingAdmin = await userRepository.findOne({
        where: { email: 'admin@wfh.com' },
    });
    if (!existingAdmin) {
        const hashedPassword = await bcrypt.hash('admin123', 10);
        const admin = userRepository.create({
            email: 'admin@wfh.com',
            password: hashedPassword,
            role: 'admin',
        });
        await userRepository.save(admin);
        console.log('✅ Admin user created: admin@wfh.com / admin123');
    }
    else {
        console.log('⚠️  Admin sudah ada, skip...');
    }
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
    }
    else {
        console.log('⚠️  Employee sudah ada, skip...');
    }
    console.log('🌱 Seeding selesai!');
    await app.close();
}
seed().catch(console.error);
//# sourceMappingURL=seed.js.map