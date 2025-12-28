"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { Referral } from "@/types";

const statusLabels: Record<Referral["status"], string> = {
  recebido: "Recebido",
  analise: "Análise",
  negociacao: "Negociação",
  fechado: "Fechado",
  invalido: "Inválido",
};

const statusColors: Record<Referral["status"], string> = {
  recebido: "bg-gray-100 text-gray-800",
  analise: "bg-blue-100 text-blue-700",
  negociacao: "bg-amber-100 text-amber-700",
  fechado: "bg-green-100 text-green-700",
  invalido: "bg-red-100 text-red-700",
};

export default function ReferralsPage() {
  const [referrals, setReferrals] = useState<Referral[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await apiFetch<Referral[]>("/referrals", { method: "GET" });
        setReferrals(data);
      } catch (err: any) {
        setError(err.message || "Erro ao listar indicações.");
      }
    };
    load();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[var(--brand-dark)]">Minhas Indicações</h1>
        <p className="text-sm text-gray-700">Visualize todas as empresas enviadas.</p>
      </div>

      {error && <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-gray-50">
              <tr className="text-xs uppercase text-gray-500">
                <th className="px-6 py-3 font-semibold">Empresa</th>
                <th className="px-6 py-3 font-semibold">Responsável</th>
                <th className="px-6 py-3 font-semibold">Status</th>
                <th className="px-6 py-3 font-semibold">Data</th>
              </tr>
            </thead>
            <tbody>
              {referrals.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-6 text-center text-gray-600">
                    Nenhuma indicação enviada ainda.
                  </td>
                </tr>
              ) : (
                referrals.map((referral) => (
                  <tr key={referral.id} className="border-t border-gray-100">
                    <td className="px-6 py-4 font-semibold text-[var(--brand-dark)]">{referral.companyName}</td>
                    <td className="px-6 py-4 text-gray-700">
                      <div className="font-medium">{referral.contactName}</div>
                      <div className="text-xs text-gray-500">{referral.contactEmail}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusColors[referral.status]}`}
                      >
                        {statusLabels[referral.status]}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-700">
                      {new Date(referral.createdAt).toLocaleDateString("pt-BR")}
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
