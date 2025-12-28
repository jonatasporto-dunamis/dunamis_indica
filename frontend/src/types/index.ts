export type UserLevel = "bronze" | "prata" | "ouro";
export type UserRole = "participant" | "admin";
export type UserStatus = "active" | "blocked";
export type ParticipantType = "cliente" | "parceiro" | "profissional";

export type ReferralStatus =
  | "recebido"
  | "analise"
  | "negociacao"
  | "fechado"
  | "invalido";

export type PaymentStatus = "pendente" | "agendado" | "pago";

export interface User {
  id: string;
  name: string;
  email: string;
  whatsapp: string;
  level: UserLevel;
  role: UserRole;
  status: UserStatus;
  participantType: ParticipantType;
  createdAt?: string;
}

export interface Referral {
  id: string;
  userId: string;
  companyName: string;
  contactName: string;
  contactWhatsapp: string;
  contactEmail: string;
  segment: string;
  notes?: string | null;
  status: ReferralStatus;
  createdAt: string;
  contractValue?: number | null;
  paymentStatus?: PaymentStatus;
  user?: Partial<User>;
}
