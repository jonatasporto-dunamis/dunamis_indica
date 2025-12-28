"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { Referral, PaymentStatus, ReferralStatus } from "@/types";

type FinanceData = {
  level: string;
  rate: number;
  totals: { expected: number; pending: number; paid: number };
  referrals: (Referral & { commission: number })[];
};

const paymentLabels: Record<PaymentStatus, string> = {
  pendente: "Pendente",
  agendado: "Agendado",
  pago: "Pago",
};

const statusLabels: Record<ReferralStatus, string> = {
  recebido: "Recebido",
  analise: "Análise",
  negociacao: "Negociação",
  fechado: "Fechado",
  invalido: "Inválido",
};

export default function FinanceiroPage() {
  const [data, setData] = useState<FinanceData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      setError(null);
      try {
        const res = await apiFetch<FinanceData>("/users/me/finance", { method: "GET" });
        setData(res);
      } catch (err: any) {
        setError(err.message || "Erro ao carregar financeiro.");
      }
    };
    load();
  }, []);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-[var(--brand-dark)]">Financeiro</h1>
        <p className="text-sm text-gray-700">Acompanhe os valores das indicações fechadas.</p>
      </div>
      {error && <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

      {data && (
        <>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="card p-4">
              <div className="text-xs uppercase text-gray-500">Comissão esperada</div>
              <div className="text-2xl font-bold text-[var(--brand-dark)]">
                R$ {data.totals.expected.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
              </div>
            </div>
            <div className="card p-4">
              <div className="text-xs uppercase text-gray-500">A receber</div>
              <div className="text-2xl font-bold text-[var(--brand-dark)]">
                R$ {data.totals.pending.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
              </div>
            </div>
            <div className="card p-4">
              <div className="text-xs uppercase text-gray-500">Recebido</div>
              <div className="text-2xl font-bold text-[var(--brand-dark)]">
                R$ {data.totals.paid.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
              </div>
            </div>
          </div>

          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-gray-50">
                  <tr className="text-xs uppercase text-gray-500">
                    <th className="px-4 py-3 font-semibold">Empresa</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                    <th className="px-4 py-3 font-semibold">Valor</th>
                    <th className="px-4 py-3 font-semibold">Comissão</th>
                    <th className="px-4 py-3 font-semibold">Pagamento</th>
                  </tr>
                </thead>
                <tbody>
                  {data.referrals.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-4 py-6 text-center text-gray-600">
                        Nenhuma indicação fechada ainda.
                      </td>
                    </tr>
                  ) : (
                    data.referrals.map((ref) => (
                      <tr key={ref.id} className="border-t border-gray-100">
                        <td className="px-4 py-3 font-semibold text-[var(--brand-dark)]">
                          {ref.companyName}
                          <div className="text-xs text-gray-600">{ref.contactName}</div>
                        </td>
                        <td className="px-4 py-3 text-gray-700">{statusLabels[ref.status]}</td>
                        <td className="px-4 py-3 text-gray-700">
                          R$ {(ref.contractValue ?? 0).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                        </td>
                        <td className="px-4 py-3 text-gray-700">
                          R$ {(ref.commission ?? 0).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                        </td>
                        <td className="px-4 py-3 text-gray-700">
                          {ref.paymentStatus ? paymentLabels[ref.paymentStatus as PaymentStatus] : "Pendente"}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
