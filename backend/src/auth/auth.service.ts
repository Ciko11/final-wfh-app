import {
    Injectable,
    UnauthorizedException,
    ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { User } from './entities/user.entity';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
    constructor(
        @InjectRepository(User)
        private userRepository: Repository<User>,
        private jwtService: JwtService,
    ) { }

    async register(registerDto: RegisterDto) {
        const existing = await this.userRepository.findOne({
            where: { email: registerDto.email },
        });
        if (existing) {
            throw new ConflictException('Email sudah terdaftar');
        }

        const hashedPassword = await bcrypt.hash(registerDto.password, 10);
        const user = this.userRepository.create({
            email: registerDto.email,
            password: hashedPassword,
            role: registerDto.role || 'employee',
        });

        const saved = await this.userRepository.save(user);
        return {
            message: 'Registrasi berhasil',
            user: { id: saved.id, email: saved.email, role: saved.role },
        };
    }

    async login(loginDto: LoginDto) {
        const user = await this.userRepository.findOne({
            where: { email: loginDto.email },
            relations: ['employee'],
        });

        if (!user) {
            throw new UnauthorizedException('Email atau password salah');
        }

        const isPasswordValid = await bcrypt.compare(
            loginDto.password,
            user.password,
        );
        if (!isPasswordValid) {
            throw new UnauthorizedException('Email atau password salah');
        }

        const payload = {
            sub: user.id,
            email: user.email,
            role: user.role,
            employeeId: user.employee ? user.employee.id : null,
        };

        return {
            access_token: this.jwtService.sign(payload),
            user: {
                id: user.id,
                email: user.email,
                role: user.role,
                employee: user.employee || null,
            },
        };
    }

    async getProfile(userId: number) {
        return this.userRepository.findOne({
            where: { id: userId },
            relations: ['employee'],
        });
    }
}