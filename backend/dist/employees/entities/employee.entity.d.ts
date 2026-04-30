import { User } from '../../auth/entities/user.entity';
export declare class Employee {
    id: number;
    user: User;
    nik: string;
    fullName: string;
    department: string;
    position: string;
    phone: string;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
