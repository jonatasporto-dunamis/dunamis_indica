"use client";

import { FormEvent, useEffect, useState } from "react";
import { useAuth } from "@/contexts/auth-context";
import { apiFetch } from "@/lib/api";
import { ParticipantType, User } from "@/types";

export default function ProfilePage() {
  const { user, setUser } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || "",
    whatsapp: user?.whatsapp || "",
    participantType: user?.participantType || "cliente",
    password: "",
  });
  const [feedback, setFeedback] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (!user) return null;

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name,
        whatsapp: user.whatsapp,
        participantType: user.participantType,
        password: "",
      });
    }
  }, [user]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setLoading(true);

    const payload: Partial<User> & { password?: string } = {};
    if (form.name && form.name !== user.name) payload.name = form.name;
    if (form.whatsapp && form.whatsapp !== user.whatsapp) payload.whatsapp = form.whatsapp;
    if (form.participantType && form.participantType !== user.participantType) {
      payload.participantType = form.participantType as ParticipantType;
    }
    if (form.password) payload.password = form.password;

    try {
      const updated = await apiFetch<User>("/users/me", {
        method: "PATCH",
        body: JSON.stringify(payload),
      });
      setUser(updated);
      setFeedback("Perfil atualizado.");
    } catch (err: any) {
      setFeedback(err.message || "Erro ao atualizar perfil.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[var(--brand-dark)]">Perfil</h1>
        <p className="text-sm text-gray-700">Seus dados básicos.</p>
      </div>

      <div className="card p-6">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <p className="text-xs uppercase text-gray-500">E-mail</p>
            <p className="text-sm font-semibold text-[var(--brand-dark)]">{user.email}</p>
          </div>
          <div>
            <p className="text-xs uppercase text-gray-500">Nível</p>
            <p className="text-sm font-semibold text-[var(--brand-dark)]">{user.level}</p>
          </div>
          <div>
            <p className="text-xs uppercase text-gray-500">Status</p>
            <p className="text-sm font-semibold text-[var(--brand-dark)]">{user.status}</p>
          </div>
          <div>
            <p className="text-xs uppercase text-gray-500">Tipo</p>
            <p className="text-sm font-semibold text-[var(--brand-dark)]">{user.participantType}</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="card grid gap-4 p-6 md:grid-cols-2">
        <div className="md:col-span-2">
          <label className="text-sm font-medium text-[var(--brand-dark)]">Nome</label>
          <input
            className="input mt-1"
            value={form.name}
            onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
          />
        </div>
        <div>
          <label className="text-sm font-medium text-[var(--brand-dark)]">WhatsApp</label>
          <input
            className="input mt-1"
            value={form.whatsapp}
            onChange={(e) => setForm((prev) => ({ ...prev, whatsapp: e.target.value }))}
          />
        </div>
        <div>
          <label className="text-sm font-medium text-[var(--brand-dark)]">Tipo de participante</label>
          <select
            className="input mt-1"
            value={form.participantType}
            onChange={(e) => setForm((prev) => ({ ...prev, participantType: e.target.value }))}
          >
            <option value="cliente">Cliente</option>
            <option value="parceiro">Parceiro</option>
            <option value="profissional">Profissional</option>
          </select>
        </div>
        <div className="md:col-span-2">
          <label className="text-sm font-medium text-[var(--brand-dark)]">Nova senha (opcional)</label>
          <input
            type="password"
            className="input mt-1"
            value={form.password}
            onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
            placeholder="Deixe em branco para não alterar"
          />
        </div>
        {feedback && (
          <div className="md:col-span-2 rounded-lg bg-gray-50 px-4 py-3 text-sm text-gray-800">{feedback}</div>
        )}
        <div className="md:col-span-2">
          <button type="submit" disabled={loading} className="btn-primary w-full justify-center">
            {loading ? "Salvando..." : "Salvar alterações"}
          </button>
        </div>
      </form>
    </div>
  );
}
