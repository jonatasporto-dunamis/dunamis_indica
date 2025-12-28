import { Module } from '@nestjs/common';
import { ReferralsService } from './referrals.service';
import { ReferralsController } from './referrals.controller';
import { PrismaModule } from '../common/prisma/prisma.module';
import { AdminReferralsController } from './admin-referrals.controller';

@Module({
  imports: [PrismaModule],
  providers: [ReferralsService],
  controllers: [ReferralsController, AdminReferralsController],
})
export class ReferralsModule {}
