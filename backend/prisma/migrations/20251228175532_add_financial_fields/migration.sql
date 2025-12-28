-- CreateEnum
CREATE TYPE "PaymentStatus" AS ENUM ('pendente', 'agendado', 'pago');

-- AlterTable
ALTER TABLE "Referral" ADD COLUMN     "contractValue" DECIMAL(12,2),
ADD COLUMN     "paymentStatus" "PaymentStatus" NOT NULL DEFAULT 'pendente';
