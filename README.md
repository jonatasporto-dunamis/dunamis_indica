# Dunamis Indica

Stack: NestJS + Prisma + PostgreSQL + JWT/bcrypt (backend) e Next.js (App Router) + TailwindCSS (frontend).

## Requisitos
- Node.js 20+ e npm
- Docker + Docker Compose (para o PostgreSQL local)

## Subir infraestrutura
```bash
docker compose up -d db
```
Banco exposto em `localhost:5432` (user: `dunamis`, senha: `dunamis`, db: `dunamis_indica`).

## Backend (`/backend`)
1. Copie as variáveis: `cp .env.example .env`
2. Instale deps: `npm install`
3. Gere cliente Prisma: `npm run prisma:generate`
4. Rode migração: `npm run prisma:migrate -- --name init`
5. Seed opcional (cria admin `admin@dunamisgrow.com.br` / `admin123`): `npm run prisma:seed`
6. Start dev: `npm run start:dev` (porta `3001`, prefixo `/api`)

SMTP opcional (notificações): configurar `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`.

Principais rotas:
- `POST /api/auth/register` · cria usuário (cookie httpOnly + token)
- `POST /api/auth/login` · autentica e seta cookie
- `POST /api/auth/logout` · limpa sessão
- `GET /api/users/me` · perfil autenticado
- `PATCH /api/users/me` · atualiza nome/whatsapp/tipo/senha
- `POST /api/referrals` · cria indicação (status inicial `recebido`)
- `GET /api/referrals` · lista indicações do usuário
- `GET /api/referrals/stats` · resumo por status

## Frontend (`/frontend`)
1. Copie as variáveis: `cp .env.example .env` (API padrão `http://localhost:3001/api`)
2. Instale deps: `npm install`
3. Start dev: `npm run dev` (porta `3000`)

Páginas:
- `/` landing pública
- `/cadastro` cadastro de participante
- `/login` autenticação
- `/regulamento` regras completas do programa
- `/app` dashboard autenticado + menu lateral
- `/app/nova-indicacao` formulário de indicação
- `/app/indicacoes` listagem de indicações
- `/app/perfil` dados e atualização de perfil
- `/app/financeiro` visão de valores/comissões do inscrito
- `/app/admin` home admin (acesso apenas `role=admin` com gestão de usuários e indicações)
- `/app/admin/pipeline` kanban com drag-and-drop por status
- `/app/admin/indicacoes` gestão de status/financeiro dos leads
- `/app/admin/usuarios` gestão de usuários (nível/status/tipo/role)
- `/app/admin/ranking` ranking por valor fechado/comissão estimada

## Observações
- Autenticação via JWT armazenado em cookie httpOnly; chamadas do frontend usam `credentials: include`.
- Se o Docker não estiver disponível, ajuste `DATABASE_URL` para um Postgres acessível e rode as migrações.

## Preparar para versionamento (Git)
- Garanta que nenhum `.env` real seja commitado (`.gitignore` já cobre `.env*`).
- Inicialize o repositório:
  ```bash
  git init
  git add .
  git commit -m "chore: prepare project for production and docker"
  git remote add origin <repo_url>
  git push -u origin main
  ```

## Deploy (VPS/Docker) – visão geral
- Banco PostgreSQL externo configurado em `DATABASE_URL`.
- Backend:
  ```bash
  cd backend
  npm install
  npm run prisma:generate
  npm run prisma:migrate -- --name init
  npm run build
  npm run start:prod
  ```
- Frontend:
  ```bash
  cd frontend
  npm install
  npm run build
  npm run start -- -p 3000
  ```
- Opcional: usar `docker-compose.yml` existente (Postgres local). Para produção, crie/ajuste um compose apontando para o backend (`3001`) e frontend (`3000`) e configure proxy reverso/HTTPS na VPS.
