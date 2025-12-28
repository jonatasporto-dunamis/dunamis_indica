"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";

type ReferralStats = {
  total: number;
  recebido: number;
  analise: number;
  negociacao: number;
  fechado: number;
  invalido: number;
};

const statLabels: { key: keyof ReferralStats; label: string }[] = [
  { key: "total", label: "Total" },
  { key: "recebido", label: "Recebidos" },
  { key: "analise", label: "Em análise" },
  { key: "negociacao", label: "Negociação" },
  { key: "fechado", label: "Fechados" },
  { key: "invalido", label: "Inválidos" },
];

export default function DashboardPage() {
  const [stats, setStats] = useState<ReferralStats | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const data = await apiFetch<ReferralStats>("/referrals/stats", { method: "GET" });
        setStats(data);
      } catch (err: any) {
        setError(err.message || "Erro ao carregar indicadores.");
      }
    };
    loadStats();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold text-[var(--brand-dark)]">Dashboard</h1>
        <p className="text-sm text-gray-700">Resumo das suas indicações.</p>
      </div>

      {error && <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

      <div className="grid gap-4 md:grid-cols-3">
        {statLabels.map((item) => (
          <div key={item.key} className="card p-4">
            <div className="text-sm text-gray-600">{item.label}</div>
            <div className="text-2xl font-bold text-[var(--brand-dark)]">
              {stats ? stats[item.key] : "--"}
            </div>
          </div>
        ))}
      </div>

      <div className="card p-6">
        <h2 className="text-lg font-semibold text-[var(--brand-dark)]">Próximos passos</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-gray-700">
          <li>Cadastre novas indicações com contato qualificado.</li>
          <li>Acompanhe o status até o fechamento.</li>
          <li>Mantenha seus dados atualizados no perfil.</li>
        </ul>
      </div>
    </div>
  );
}
