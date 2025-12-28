import { Transform } from 'class-transformer';
import { IsEnum, IsNumber, IsOptional } from 'class-validator';
import { PaymentStatus, ReferralStatus } from '@prisma/client';

export class UpdateReferralStatusDto {
  @IsEnum(ReferralStatus)
  status: ReferralStatus;

  @Transform(({ value }) =>
    value === null || value === undefined ? undefined : Number(String(value).replace(',', '.')),
  )
  @IsNumber()
  @IsOptional()
  contractValue?: number;

  @IsEnum(PaymentStatus)
  @IsOptional()
  paymentStatus?: PaymentStatus;
}
