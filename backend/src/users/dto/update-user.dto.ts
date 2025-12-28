import { IsEnum, IsOptional, IsString, MinLength } from 'class-validator';
import { ParticipantType } from '@prisma/client';

export class UpdateUserDto {
  @IsString()
  @IsOptional()
  @MinLength(2)
  name?: string;

  @IsString()
  @IsOptional()
  @MinLength(8)
  whatsapp?: string;

  @IsString()
  @IsOptional()
  @MinLength(8)
  password?: string;

  @IsEnum(ParticipantType)
  @IsOptional()
  participantType?: ParticipantType;
}
