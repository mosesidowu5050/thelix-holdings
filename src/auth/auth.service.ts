import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../user/users.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const existing = await this.usersService.findByEmail(dto.email);
    if (existing) {
      throw new UnauthorizedException('Email already exists');
    }

    const user = await this.usersService.createUser(
        dto.email, dto.name,
        dto.password, dto.role,
    );

    const { password, ...safeUser } = user as any;

    return {
      message: 'Registration successful',
      user: safeUser,
    };
  }

  async login(loginDto: { email: string; password: string }) {
    const user = await this.usersService.findByEmail(loginDto.email);
    if (!user) throw new UnauthorizedException('Invalid credentials');

    const passwordValid = await bcrypt.compare(
        loginDto.password,
        user.password,
    );
    if (!passwordValid) throw new UnauthorizedException('Invalid credentials');

    const payload = { id: user.id, role: user.role };
    const token = this.jwtService.sign(payload);

    return { message: 'Login successful', token };
  }
}
