import {
  ParticipantType,
  UserLevel,
  UserRole,
  UserStatus,
} from '@prisma/client';

export interface JwtPayload {
  sub: string;
  email: string;
  role: UserRole;
}

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  level: UserLevel;
  status: UserStatus;
  participantType: ParticipantType;
}
