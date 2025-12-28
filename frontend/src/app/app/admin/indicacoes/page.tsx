"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { PaymentStatus, Referral, ReferralStatus } from "@/types";
import { useAuth } from "@/contexts/auth-context";

const statusOptions: ReferralStatus[] = ["recebido", "analise", "negociacao", "fechado", "invalido"];
const statusLabels: Record<ReferralStatus, string> = {
  recebido: "Recebido",
  analise: "Análise",
  negociacao: "Negociação",
  fechado: "Fechado",
  invalido: "Inválido",
};

const paymentOptions: PaymentStatus[] = ["pendente", "agendado", "pago"];
const paymentLabels: Record<PaymentStatus, string> = {
  pendente: "Pendente",
  agendado: "Agendado",
  pago: "Pago",
};

const parseCurrency = (val: string) => {
  if (val === "") return undefined;
  const normalized = val.replace(/\./g, "").replace(",", ".");
  const num = parseFloat(normalized);
  return Number.isNaN(num) ? undefined : num;
};

export default function AdminIndicacoesPage() {
  const { user: currentUser } = useAuth();
  const [referrals, setReferrals] = useState<(Referral & { user?: any })[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [savingId, setSavingId] = useState<string | null>(null);

  const load = async () => {
    setError(null);
    try {
      const data = await apiFetch<any[]>("/admin/referrals", { method: "GET" });
      setReferrals(data);
    } catch (err: any) {
      setError(err.message || "Erro ao carregar indicações.");
    }
  };

  useEffect(() => {
    load();
  }, []);

  if (!currentUser || currentUser.role !== "admin") {
    return (
      <div className="card p-6">
        <div className="text-sm text-gray-700">Acesso restrito a administradores.</div>
      </div>
    );
  }

  const updateStatus = async (id: string, status: ReferralStatus) => {
    setSavingId(id);
    try {
      await apiFetch(`/admin/referrals/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      await load();
    } catch (err: any) {
      setError(err.message || "Erro ao atualizar status.");
    } finally {
      setSavingId(null);
    }
  };

  const updateFinancial = async (id: string, contractValue?: number, paymentStatus?: PaymentStatus) => {
    setSavingId(id);
    try {
      await apiFetch(`/admin/referrals/${id}/financial`, {
        method: "PATCH",
        body: JSON.stringify({ contractValue, paymentStatus }),
      });
      await load();
    } catch (err: any) {
      setError(err.message || "Erro ao atualizar financeiro.");
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-[var(--brand-dark)]">Indicações</h1>
        <p className="text-sm text-gray-700">Todas as indicações enviadas pelos participantes.</p>
      </div>
      {error && <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-gray-50">
              <tr className="text-xs uppercase text-gray-500">
                <th className="px-4 py-3 font-semibold">Empresa</th>
                <th className="px-4 py-3 font-semibold">Responsável</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Financeiro</th>
                <th className="px-4 py-3 font-semibold">Indicador</th>
                <th className="px-4 py-3 font-semibold">Data</th>
              </tr>
            </thead>
            <tbody>
              {referrals.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-6 text-center text-gray-600">
                    Nenhuma indicação encontrada.
                  </td>
                </tr>
              ) : (
                referrals.map((referral) => (
                  <tr key={referral.id} className="border-top border-gray-100">
                    <td className="px-4 py-3 font-semibold text-[var(--brand-dark)]">
                      {referral.companyName}
                      <div className="text-xs text-gray-600">{referral.segment}</div>
                    </td>
                    <td className="px-4 py-3 text-gray-700">
                      <div className="font-medium">{referral.contactName}</div>
                      <div className="text-xs text-gray-500">{referral.contactEmail}</div>
                      <div className="text-xs text-gray-500">{referral.contactWhatsapp}</div>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        className="input"
                        value={referral.status}
                        onChange={(e) => updateStatus(referral.id, e.target.value as ReferralStatus)}
                        disabled={savingId === referral.id}
                      >
                        {statusOptions.map((st) => (
                          <option key={st} value={st}>
                            {statusLabels[st]}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-col gap-2">
                        <input
                          type="text"
                          inputMode="decimal"
                          className="input"
                          placeholder="Valor do contrato"
                          value={referral.contractValue ?? ""}
                          onChange={(e) =>
                            updateFinancial(referral.id, parseCurrency(e.target.value), referral.paymentStatus)
                          }
                          disabled={savingId === referral.id}
                        />
                        <select
                          className="input"
                          value={referral.paymentStatus || "pendente"}
                          onChange={(e) => updateFinancial(referral.id, referral.contractValue ?? undefined, e.target.value as PaymentStatus)}
                          disabled={savingId === referral.id}
                        >
                          {paymentOptions.map((p) => (
                            <option key={p} value={p}>
                              {paymentLabels[p]}
                            </option>
                          ))}
                        </select>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-700">
                      {referral.user ? (
                        <>
                          <div className="font-medium">{referral.user.name}</div>
                          <div className="text-xs text-gray-500">{referral.user.email}</div>
                          <div className="text-xs text-gray-500">
                            {referral.user.level} · {referral.user.status}
                          </div>
                        </>
                      ) : (
                        "-"
                      )}
                    </td>
                    <td className="px-4 py-3 text-gray-700">
                      {referral.createdAt ? new Date(referral.createdAt).toLocaleDateString("pt-BR") : "-"}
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
