-- CreateEnum
CREATE TYPE "UserLevel" AS ENUM ('bronze', 'prata', 'ouro');

-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('participant', 'admin');

-- CreateEnum
CREATE TYPE "UserStatus" AS ENUM ('active', 'blocked');

-- CreateEnum
CREATE TYPE "ParticipantType" AS ENUM ('cliente', 'parceiro', 'profissional');

-- CreateEnum
CREATE TYPE "ReferralStatus" AS ENUM ('recebido', 'analise', 'negociacao', 'fechado', 'invalido');

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "whatsapp" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "level" "UserLevel" NOT NULL DEFAULT 'bronze',
    "role" "UserRole" NOT NULL DEFAULT 'participant',
    "status" "UserStatus" NOT NULL DEFAULT 'active',
    "participantType" "ParticipantType" NOT NULL DEFAULT 'cliente',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Referral" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "companyName" TEXT NOT NULL,
    "contactName" TEXT NOT NULL,
    "contactWhatsapp" TEXT NOT NULL,
    "contactEmail" TEXT NOT NULL,
    "segment" TEXT NOT NULL,
    "status" "ReferralStatus" NOT NULL DEFAULT 'recebido',
    "notes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Referral_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE INDEX "Referral_userId_idx" ON "Referral"("userId");

-- CreateIndex
CREATE INDEX "Referral_status_idx" ON "Referral"("status");

-- AddForeignKey
ALTER TABLE "Referral" ADD CONSTRAINT "Referral_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
