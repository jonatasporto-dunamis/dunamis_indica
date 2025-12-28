import { IsEmail, IsOptional, IsString, MinLength } from 'class-validator';

export class CreateReferralDto {
  @IsString()
  @MinLength(2)
  companyName: string;

  @IsString()
  @MinLength(2)
  contactName: string;

  @IsString()
  @MinLength(8)
  contactWhatsapp: string;

  @IsEmail()
  contactEmail: string;

  @IsString()
  @MinLength(2)
  segment: string;

  @IsString()
  @IsOptional()
  notes?: string;
}
