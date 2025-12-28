import 'dotenv/config';
import {
  ParticipantType,
  PrismaClient,
  UserLevel,
  UserRole,
  UserStatus,
} from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  const adminEmail = 'admin@dunamisgrow.com.br';
  const existingAdmin = await prisma.user.findUnique({ where: { email: adminEmail } });

  if (!existingAdmin) {
    const password = await bcrypt.hash('admin123', 10);
    await prisma.user.create({
      data: {
        name: 'Admin',
        email: adminEmail,
        whatsapp: '5599999999999',
        password,
        role: UserRole.admin,
        level: UserLevel.ouro,
        status: UserStatus.active,
        participantType: ParticipantType.profissional,
      },
    });
    console.log('Admin seed criado:', adminEmail);
  } else {
    console.log('Admin já existe, mantendo registro.');
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
