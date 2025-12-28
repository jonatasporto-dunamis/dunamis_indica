import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { Response } from 'express';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { AuthUser, JwtPayload } from './auth.types';
import { UserStatus } from '@prisma/client';

@Injectable()
export class AuthService {
  private readonly jwtCookieName = 'access_token';

  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async register(dto: RegisterDto): Promise<{ accessToken: string; user: AuthUser }> {
    if (!dto.acceptRules) {
      throw new BadRequestException('É necessário aceitar o regulamento.');
    }

    if (dto.password !== dto.confirmPassword) {
      throw new BadRequestException('As senhas não conferem.');
    }

    const existingUser = await this.usersService.findByEmail(dto.email);
    if (existingUser) {
      throw new BadRequestException('E-mail já cadastrado.');
    }

    const user = await this.usersService.create({
      name: dto.name,
      email: dto.email,
      whatsapp: dto.whatsapp,
      password: dto.password,
      participantType: dto.participantType,
    });

    const accessToken = await this.signToken(user);
    return { accessToken, user };
  }

  async login(dto: LoginDto): Promise<{ accessToken: string; user: AuthUser }> {
    const user = await this.usersService.findByEmail(dto.email);
    if (!user) {
      throw new UnauthorizedException('Credenciais inválidas.');
    }

    if (user.status === UserStatus.blocked) {
      throw new UnauthorizedException('Usuário bloqueado.');
    }

    const isValid = await bcrypt.compare(dto.password, user.password);
    if (!isValid) {
      throw new UnauthorizedException('Credenciais inválidas.');
    }

    const safeUser = this.usersService.sanitize(user);
    const accessToken = await this.signToken(safeUser);
    return { accessToken, user: safeUser };
  }

  setAuthCookie(res: Response, token: string) {
    const isProd = this.configService.get<string>('NODE_ENV') === 'production';
    const maxAgeEnv = this.configService.get<string>('JWT_MAX_AGE_MS');
    const maxAge = maxAgeEnv ? Number(maxAgeEnv) : 1000 * 60 * 60 * 24; // 1 day fallback

    res.cookie(this.jwtCookieName, token, {
      httpOnly: true,
      sameSite: isProd ? 'lax' : 'lax',
      secure: isProd,
      maxAge,
      path: '/',
    });
  }

  clearAuthCookie(res: Response) {
    res.cookie(this.jwtCookieName, '', {
      httpOnly: true,
      sameSite: 'lax',
      secure: this.configService.get<string>('NODE_ENV') === 'production',
      expires: new Date(0),
      path: '/',
    });
  }

  private async signToken(user: AuthUser): Promise<string> {
    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };
    return this.jwtService.signAsync(payload);
  }
}
