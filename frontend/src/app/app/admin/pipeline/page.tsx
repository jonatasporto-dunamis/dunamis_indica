"use client";

import { DragEvent, useEffect, useMemo, useState } from "react";
import { apiFetch } from "@/lib/api";
import { Referral, ReferralStatus } from "@/types";
import { useAuth } from "@/contexts/auth-context";

const columns: { key: ReferralStatus; title: string }[] = [
  { key: "recebido", title: "Recebido" },
  { key: "analise", title: "Análise" },
  { key: "negociacao", title: "Negociação" },
  { key: "fechado", title: "Fechado" },
  { key: "invalido", title: "Inválido" },
];

const statusColor: Record<ReferralStatus, string> = {
  recebido: "bg-gray-100 text-gray-800",
  analise: "bg-blue-100 text-blue-700",
  negociacao: "bg-amber-100 text-amber-700",
  fechado: "bg-green-100 text-green-700",
  invalido: "bg-red-100 text-red-700",
};

const normalizePhone = (phone: string) => phone.replace(/\D/g, "");

export default function PipelinePage() {
  const { user: currentUser } = useAuth();
  const [referrals, setReferrals] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [dragging, setDragging] = useState<string | null>(null);

  const load = async () => {
    setError(null);
    setLoading(true);
    try {
      const data = await apiFetch<any[]>("/admin/referrals", { method: "GET" });
      setReferrals(data);
    } catch (err: any) {
      setError(err.message || "Erro ao carregar pipeline.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const grouped = useMemo(() => {
    const map: Record<ReferralStatus, any[]> = {
      recebido: [],
      analise: [],
      negociacao: [],
      fechado: [],
      invalido: [],
    };
    referrals.forEach((r) => map[r.status]?.push(r));
    return map;
  }, [referrals]);

  const handleDragStart = (e: DragEvent<HTMLDivElement>, id: string) => {
    setDragging(id);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", id);
  };

  const handleDrop = async (e: DragEvent<HTMLDivElement>, status: ReferralStatus) => {
    e.preventDefault();
    const id = dragging || e.dataTransfer.getData("text/plain");
    if (!id) return;
    setDragging(null);
    try {
      await apiFetch(`/admin/referrals/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      await load();
    } catch (err: any) {
      setError(err.message || "Erro ao mover indicação.");
    }
  };

  if (!currentUser || currentUser.role !== "admin") {
    return (
      <div className="card p-6">
        <div className="text-sm text-gray-700">Acesso restrito a administradores.</div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[var(--brand-dark)]">Pipeline de Indicações</h1>
          <p className="text-sm text-gray-700">Visualize por status e acione leads via WhatsApp rapidamente.</p>
        </div>
        <button
          onClick={load}
          className="btn-secondary h-10 px-4 text-sm"
          disabled={loading}
        >
          {loading ? "Atualizando..." : "Atualizar"}
        </button>
      </div>

      {error && <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {columns.map((col) => (
          <div
            key={col.key}
            className="flex flex-col rounded-xl bg-white p-4 shadow-card"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => handleDrop(e, col.key)}
          >
            <div className="mb-3 flex items-center justify-between">
              <div className="text-sm font-semibold text-[var(--brand-dark)]">{col.title}</div>
              <span className="rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-700">
                {grouped[col.key]?.length || 0}
              </span>
            </div>
            <div className="space-y-3">
              {(grouped[col.key] || []).map((ref) => {
                const phone = normalizePhone(ref.contactWhatsapp || "");
                return (
                  <div
                    key={ref.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, ref.id)}
                    className="rounded-lg border border-gray-100 bg-[#f9fafb] p-3 shadow-sm cursor-move"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-sm font-semibold text-[var(--brand-dark)]">{ref.companyName}</div>
                        <div className="text-xs text-gray-600">{ref.segment}</div>
                      </div>
                      <span className={`rounded-full px-2 py-1 text-[10px] font-semibold ${statusColor[ref.status]}`}>
                        {col.title}
                      </span>
                    </div>
                    <div className="mt-2 text-xs text-gray-700">
                      <div className="font-semibold">{ref.contactName}</div>
                      <div className="text-gray-600">{ref.contactEmail}</div>
                      <div className="text-gray-600">{ref.contactWhatsapp}</div>
                    </div>
                    <div className="mt-2 text-xs text-gray-600">
                      <div>Indicador: {ref.user?.name ?? "-"}</div>
                      <div className="text-[11px] text-gray-500">
                        {ref.createdAt ? new Date(ref.createdAt).toLocaleDateString("pt-BR") : ""}
                      </div>
                    </div>
                    {phone && (
                      <a
                        href={`https://wa.me/${phone}`}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-[var(--brand-green)] hover:underline"
                      >
                        Abrir WhatsApp
                      </a>
                    )}
                  </div>
                );
              })}
              {(grouped[col.key]?.length || 0) === 0 && (
                <div className="rounded-lg border border-dashed border-gray-200 p-3 text-center text-xs text-gray-500">
                  Sem registros
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
