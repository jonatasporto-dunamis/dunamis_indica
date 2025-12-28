import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../common/prisma/prisma.service';
import {
  ParticipantType,
  Prisma,
  User,
  UserLevel,
  UserRole,
  UserStatus,
} from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { UpdateUserDto } from './dto/update-user.dto';
import { AuthUser } from '../auth/auth.types';
import { AdminUpdateUserDto } from './dto/admin-update-user.dto';
import { MailService } from '../common/mail/mail.service';

type CreateUserInput = {
  name: string;
  email: string;
  whatsapp: string;
  password: string;
  participantType: ParticipantType;
};

@Injectable()
export class UsersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly mailService: MailService,
  ) {}

  sanitize(user: User): AuthUser {
    const { password, ...rest } = user;
    return rest;
  }

  async create(data: CreateUserInput): Promise<AuthUser> {
    const hashedPassword = await bcrypt.hash(data.password, 10);
    const user = await this.prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        whatsapp: data.whatsapp,
        password: hashedPassword,
        participantType: data.participantType,
        level: UserLevel.bronze,
        status: UserStatus.active,
        role: UserRole.participant,
      },
    });

    return this.sanitize(user);
  }

  async findByEmail(email: string) {
    return this.prisma.user.findUnique({ where: { email } });
  }

  async findSafeById(id: string): Promise<AuthUser> {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) {
      throw new NotFoundException('Usuário não encontrado.');
    }
    return this.sanitize(user);
  }

  async updateProfile(userId: string, dto: UpdateUserDto): Promise<AuthUser> {
    const data: Prisma.UserUpdateInput = {};

    if (dto.name) data.name = dto.name;
    if (dto.whatsapp) data.whatsapp = dto.whatsapp;
    if (dto.participantType) data.participantType = dto.participantType;
    if (dto.password) {
      data.password = await bcrypt.hash(dto.password, 10);
    }

    if (Object.keys(data).length === 0) {
      return this.findSafeById(userId);
    }

    const updated = await this.prisma.user.update({
      where: { id: userId },
      data,
    });

    return this.sanitize(updated);
  }

  async findAll() {
    const users = await this.prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return users.map((u) => this.sanitize(u));
  }

  async getFinance(userId: string) {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new NotFoundException('Usuário não encontrado.');

    const referrals = await this.prisma.referral.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      include: { user: true },
    });

    const rate = user.level === UserLevel.ouro ? 0.2 : user.level === UserLevel.prata ? 0.15 : 0.1;
    const totals = referrals.reduce(
      (acc, r) => {
        const value = Number(r.contractValue ?? 0);
        const commission = value * rate;
        if (r.status === 'fechado') {
          acc.expected += commission;
          if (r.paymentStatus === 'pago') {
            acc.paid += commission;
          } else {
            acc.pending += commission;
          }
        }
        return acc;
      },
      { expected: 0, pending: 0, paid: 0 },
    );

    return {
      level: user.level,
      rate,
      totals,
      referrals: referrals.map((r) => ({
        ...r,
        commission: Number(r.contractValue ?? 0) * rate,
      })),
    };
  }

  async updateUserAdmin(userId: string, dto: AdminUpdateUserDto) {
    const previous = await this.prisma.user.findUnique({ where: { id: userId } });
    const data: Prisma.UserUpdateInput = {};
    if (dto.level) data.level = dto.level;
    if (dto.status) data.status = dto.status;
    if (dto.participantType) data.participantType = dto.participantType;
    if (dto.role) data.role = dto.role;

    const updated = await this.prisma.user.update({
      where: { id: userId },
      data,
    });

    if (previous && previous.level !== updated.level && updated.email) {
      const title = 'Atualização de nível no Dunamis Indica';
      const message = `Olá ${updated.name}, seu nível no programa foi atualizado para: ${updated.level}.`;
      const html = this.mailService.buildTemplate(
        title,
        message,
        'Fale com Jonatas da Dunamis Grow em caso de dúvidas.',
      );
      await this.mailService.sendMail(updated.email, title, message, html);
    }

    return this.sanitize(updated);
  }

  async getRanking() {
    const users = await this.prisma.user.findMany({
      include: {
        referrals: {
          where: { status: 'fechado' },
        },
      },
    });

    const ranking = users
      .map((u) => {
        const rate = u.level === UserLevel.ouro ? 0.2 : u.level === UserLevel.prata ? 0.15 : 0.1;
        const totalValue = u.referrals.reduce((sum, r) => sum + Number(r.contractValue ?? 0), 0);
        const totalCommission = totalValue * rate;
        return {
          id: u.id,
          name: u.name,
          email: u.email,
          level: u.level,
          totalValue,
          totalCommission,
          referrals: u.referrals.length,
        };
      })
      .sort((a, b) => b.totalValue - a.totalValue)
      .slice(0, 20);

    return ranking;
  }
}
