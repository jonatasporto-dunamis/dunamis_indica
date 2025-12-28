import {
  IsBoolean,
  IsEmail,
  IsEnum,
  IsString,
  MinLength,
} from 'class-validator';
import { ParticipantType } from '@prisma/client';

export class RegisterDto {
  @IsString()
  @MinLength(2)
  name: string;

  @IsEmail()
  email: string;

  @IsString()
  @MinLength(8)
  password: string;

  @IsString()
  @MinLength(8)
  confirmPassword: string;

  @IsString()
  @MinLength(8)
  whatsapp: string;

  @IsEnum(ParticipantType)
  participantType: ParticipantType;

  @IsBoolean()
  acceptRules: boolean;
}
