import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma/prisma.service';
import { CreateReferralDto } from './dto/create-referral.dto';
import { PaymentStatus, ReferralStatus, UserLevel } from '@prisma/client';
import { MailService } from '../common/mail/mail.service';

@Injectable()
export class ReferralsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly mailService: MailService,
  ) {}

  async create(userId: string, dto: CreateReferralDto) {
    return this.prisma.referral.create({
      data: {
        userId,
        companyName: dto.companyName,
        contactName: dto.contactName,
        contactWhatsapp: dto.contactWhatsapp,
        contactEmail: dto.contactEmail,
        segment: dto.segment,
        notes: dto.notes,
        status: ReferralStatus.recebido,
      },
    });
  }

  async findAll(userId: string) {
    return this.prisma.referral.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      include: { user: true },
    }).then((refs) => refs.map((r) => this.withCommission(r)));
  }

  async findAllAdmin() {
    const refs = await this.prisma.referral.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            level: true,
            status: true,
          },
        },
      },
    });
    return refs.map((r) => this.withCommission(r));
  }

  async updateStatus(
    referralId: string,
    status: ReferralStatus,
    contractValue?: number,
    paymentStatus?: PaymentStatus,
  ) {
    const referral = await this.prisma.referral.update({
      where: { id: referralId },
      data: {
        status,
        ...(contractValue !== undefined ? { contractValue } : {}),
        ...(paymentStatus ? { paymentStatus } : {}),
      },
      include: {
        user: true,
      },
    });

    if (referral.user?.email) {
      const title = 'Atualização de indicação';
      const message = `Olá ${referral.user.name}, o status da indicação para ${referral.companyName} foi atualizado para: ${status}.`;
      const html = this.mailService.buildTemplate(
        title,
        message,
        'Qualquer dúvida, conte com o Jonatas da Dunamis Grow.',
      );
      await this.mailService.sendMail(referral.user.email, title, message, html);
    }

    return referral;
  }

  async getStats(userId: string) {
    const grouped = await this.prisma.referral.groupBy({
      by: ['status'],
      where: { userId },
      _count: { _all: true },
    });

    const base = {
      total: 0,
      recebido: 0,
      analise: 0,
      negociacao: 0,
      fechado: 0,
      invalido: 0,
    };

    grouped.forEach((item) => {
      base[item.status] = item._count._all;
      base.total += item._count._all;
    });

    return base;
  }

  async updateFinancial(
    referralId: string,
    contractValue?: number,
    paymentStatus?: PaymentStatus,
  ) {
    return this.prisma.referral.update({
      where: { id: referralId },
      data: {
        ...(contractValue !== undefined ? { contractValue } : {}),
        ...(paymentStatus ? { paymentStatus } : {}),
      },
      include: { user: true },
    }).then((ref) => this.withCommission(ref));
  }

  private getRate(level?: UserLevel) {
    if (level === UserLevel.ouro) return 0.2;
    if (level === UserLevel.prata) return 0.15;
    return 0.1;
  }

  private withCommission<T extends { contractValue?: any; user?: { level?: UserLevel } }>(ref: T) {
    const value = Number(ref.contractValue ?? 0);
    const rate = this.getRate(ref.user?.level);
    return {
      ...ref,
      commission: value * rate,
    };
  }
}
