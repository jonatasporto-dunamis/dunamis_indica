"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { UserLevel } from "@/types";
import { useAuth } from "@/contexts/auth-context";

type RankingItem = {
  id: string;
  name: string;
  email: string;
  level: UserLevel;
  totalValue: number;
  totalCommission: number;
  referrals: number;
};

export default function RankingPage() {
  const { user } = useAuth();
  const [items, setItems] = useState<RankingItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      setError(null);
      try {
        const data = await apiFetch<RankingItem[]>("/admin/users/ranking/top", { method: "GET" });
        setItems(data);
      } catch (err: any) {
        setError(err.message || "Erro ao carregar ranking.");
      }
    };
    load();
  }, []);

  if (!user || user.role !== "admin") {
    return (
      <div className="card p-6">
        <div className="text-sm text-gray-700">Acesso restrito a administradores.</div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-[var(--brand-dark)]">Ranking de Indicadores</h1>
        <p className="text-sm text-gray-700">Top participantes por valor fechado.</p>
      </div>
      {error && <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-gray-50">
              <tr className="text-xs uppercase text-gray-500">
                <th className="px-4 py-3 font-semibold">Posição</th>
                <th className="px-4 py-3 font-semibold">Nome</th>
                <th className="px-4 py-3 font-semibold">Nível</th>
                <th className="px-4 py-3 font-semibold">Indicações fechadas</th>
                <th className="px-4 py-3 font-semibold">Valor fechado</th>
                <th className="px-4 py-3 font-semibold">Comissão estimada</th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-6 text-center text-gray-600">
                    Sem dados de ranking.
                  </td>
                </tr>
              ) : (
                items.map((item, idx) => (
                  <tr key={item.id} className="border-t border-gray-100">
                    <td className="px-4 py-3 text-gray-700 font-semibold">{idx + 1}</td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-[var(--brand-dark)]">{item.name}</div>
                      <div className="text-xs text-gray-600">{item.email}</div>
                    </td>
                    <td className="px-4 py-3 text-gray-700">{item.level}</td>
                    <td className="px-4 py-3 text-gray-700">{item.referrals}</td>
                    <td className="px-4 py-3 text-gray-700">
                      R$ {item.totalValue?.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                    </td>
                    <td className="px-4 py-3 text-gray-700">
                      R$ {item.totalCommission?.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
