import { Body, Controller, Get, Param, Patch, UseGuards } from '@nestjs/common';
import { ReferralsService } from './referrals.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { UserRole } from '@prisma/client';
import { UpdateReferralStatusDto } from './dto/update-referral-status.dto';
import { UpdateReferralFinancialDto } from './dto/update-referral-financial.dto';

@Controller('admin/referrals')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.admin)
export class AdminReferralsController {
  constructor(private readonly referralsService: ReferralsService) {}

  @Get()
  findAll() {
    return this.referralsService.findAllAdmin();
  }

  @Patch(':id/status')
  updateStatus(@Param('id') id: string, @Body() dto: UpdateReferralStatusDto) {
    return this.referralsService.updateStatus(
      id,
      dto.status,
      dto.contractValue,
      dto.paymentStatus,
    );
  }

  @Patch(':id/financial')
  updateFinancial(
    @Param('id') id: string,
    @Body() dto: UpdateReferralFinancialDto,
  ) {
    return this.referralsService.updateFinancial(id, dto.contractValue, dto.paymentStatus);
  }
}
