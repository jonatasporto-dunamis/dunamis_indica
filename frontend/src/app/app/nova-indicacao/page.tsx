"use client";

import { FormEvent, useState } from "react";
import { apiFetch } from "@/lib/api";

const initialState = {
  companyName: "",
  contactName: "",
  contactWhatsapp: "",
  contactEmail: "",
  segment: "",
  notes: "",
};

export default function NewReferralPage() {
  const [form, setForm] = useState({ ...initialState });
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setLoading(true);
    try {
      await apiFetch("/referrals", {
        method: "POST",
        body: JSON.stringify(form),
      });
      setForm({ ...initialState });
      setFeedback("Indicação enviada com sucesso.");
    } catch (err: any) {
      setFeedback(err.message || "Erro ao enviar indicação.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (key: string, value: string) => setForm((prev) => ({ ...prev, [key]: value }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold text-[var(--brand-dark)]">Nova Indicação</h1>
        <p className="text-sm text-gray-700">Preencha os dados da empresa a ser indicada.</p>
      </div>

      {feedback && (
        <div
          className={`rounded-lg px-4 py-3 text-sm ${
            feedback.includes("sucesso") ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
          }`}
        >
          {feedback}
        </div>
      )}

      <form onSubmit={handleSubmit} className="card grid gap-4 p-6 md:grid-cols-2">
        <div className="md:col-span-2">
          <label className="text-sm font-medium text-[var(--brand-dark)]">Nome da empresa</label>
          <input
            className="input mt-1"
            value={form.companyName}
            onChange={(e) => handleChange("companyName", e.target.value)}
            required
          />
        </div>
        <div>
          <label className="text-sm font-medium text-[var(--brand-dark)]">Nome do responsável</label>
          <input
            className="input mt-1"
            value={form.contactName}
            onChange={(e) => handleChange("contactName", e.target.value)}
            required
          />
        </div>
        <div>
          <label className="text-sm font-medium text-[var(--brand-dark)]">WhatsApp</label>
          <input
            className="input mt-1"
            value={form.contactWhatsapp}
            onChange={(e) => handleChange("contactWhatsapp", e.target.value)}
            required
          />
        </div>
        <div>
          <label className="text-sm font-medium text-[var(--brand-dark)]">E-mail</label>
          <input
            type="email"
            className="input mt-1"
            value={form.contactEmail}
            onChange={(e) => handleChange("contactEmail", e.target.value)}
            required
          />
        </div>
        <div>
          <label className="text-sm font-medium text-[var(--brand-dark)]">Segmento</label>
          <input
            className="input mt-1"
            value={form.segment}
            onChange={(e) => handleChange("segment", e.target.value)}
            required
          />
        </div>
        <div className="md:col-span-2">
          <label className="text-sm font-medium text-[var(--brand-dark)]">Observações (opcional)</label>
          <textarea
            className="input mt-1 min-h-[120px]"
            value={form.notes}
            onChange={(e) => handleChange("notes", e.target.value)}
            placeholder="Informações adicionais para qualificar a oportunidade."
          />
        </div>
        <div className="md:col-span-2">
          <button type="submit" disabled={loading} className="btn-primary w-full justify-center">
            {loading ? "Enviando..." : "Enviar indicação"}
          </button>
        </div>
      </form>
    </div>
  );
}
