import { IsEnum, IsOptional } from 'class-validator';
import { ParticipantType, UserLevel, UserRole, UserStatus } from '@prisma/client';

export class AdminUpdateUserDto {
  @IsEnum(UserLevel)
  @IsOptional()
  level?: UserLevel;

  @IsEnum(UserStatus)
  @IsOptional()
  status?: UserStatus;

  @IsEnum(ParticipantType)
  @IsOptional()
  participantType?: ParticipantType;

  @IsEnum(UserRole)
  @IsOptional()
  role?: UserRole;
}
