import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, UserRole } from './user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private usersRepo: Repository<User>,
    ) {}

    async createUser(email: string, name: string, password: string, role: UserRole) {
        const hashedPassword = await bcrypt.hash(password, 10);
        // @ts-ignore
        const user = this.usersRepo.create({ email, name, password: hashedPassword, role });
        return this.usersRepo.save(user);
    }

    async findByEmail(email: string) {
        return this.usersRepo.findOne({ where: { email } });
    }

    async findById(id: number) {
        return this.usersRepo.findOne({ where: { id } });
    }
}
