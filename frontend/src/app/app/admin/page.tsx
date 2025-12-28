"use client";

import Link from "next/link";
import { useAuth } from "@/contexts/auth-context";

export default function AdminHome() {
  const { user } = useAuth();

  if (!user || user.role !== "admin") {
    return (
      <div className="card p-6">
        <div className="text-sm text-gray-700">Acesso restrito a administradores.</div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-[var(--brand-dark)]">Administração</h1>
      <p className="text-sm text-gray-700">Gerencie inscrições, indicações e status.</p>
      <div className="grid gap-4 md:grid-cols-2">
        <Link href="/app/admin/usuarios" className="card p-5 hover:shadow-lg transition">
          <h2 className="text-lg font-semibold text-[var(--brand-dark)]">Usuários</h2>
          <p className="text-sm text-gray-700">Listar participantes, alterar nível e status.</p>
        </Link>
        <Link href="/app/admin/indicacoes" className="card p-5 hover:shadow-lg transition">
          <h2 className="text-lg font-semibold text-[var(--brand-dark)]">Indicações</h2>
          <p className="text-sm text-gray-700">Acompanhar todas as indicações e atualizar status.</p>
        </Link>
        <Link href="/app/admin/pipeline" className="card p-5 hover:shadow-lg transition">
          <h2 className="text-lg font-semibold text-[var(--brand-dark)]">Pipeline (Kanban)</h2>
          <p className="text-sm text-gray-700">Gerencie o fluxo por status e acione contatos rapidamente.</p>
        </Link>
        <Link href="/app/admin/ranking" className="card p-5 hover:shadow-lg transition">
          <h2 className="text-lg font-semibold text-[var(--brand-dark)]">Ranking</h2>
          <p className="text-sm text-gray-700">Acompanhe o desempenho dos inscritos por valor fechado.</p>
        </Link>
      </div>
    </div>
  );
}
