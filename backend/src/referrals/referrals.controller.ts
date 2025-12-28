import {
  Body,
  Controller,
  ForbiddenException,
  Get,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ReferralsService } from './referrals.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { CreateReferralDto } from './dto/create-referral.dto';
import type { AuthUser } from '../auth/auth.types';

@Controller('referrals')
@UseGuards(JwtAuthGuard)
export class ReferralsController {
  constructor(private readonly referralsService: ReferralsService) {}

  @Post()
  create(@CurrentUser() user: AuthUser, @Body() dto: CreateReferralDto) {
    if (user.status !== 'active') {
      throw new ForbiddenException('Usuário bloqueado.');
    }
    return this.referralsService.create(user.id, dto);
  }

  @Get()
  findAll(@CurrentUser('id') userId: string) {
    return this.referralsService.findAll(userId);
  }

  @Get('stats')
  getStats(@CurrentUser('id') userId: string) {
    return this.referralsService.getStats(userId);
  }
}
