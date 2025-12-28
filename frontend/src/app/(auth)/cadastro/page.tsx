"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/contexts/auth-context";
import { ParticipantType, User } from "@/types";

const participantOptions: { label: string; value: ParticipantType }[] = [
  { label: "Cliente", value: "cliente" },
  { label: "Parceiro", value: "parceiro" },
  { label: "Profissional", value: "profissional" },
];

export default function RegisterPage() {
  const router = useRouter();
  const { setUser } = useAuth();
  const [form, setForm] = useState({
    name: "",
    email: "",
    whatsapp: "",
    participantType: "cliente" as ParticipantType,
    password: "",
    confirmPassword: "",
    acceptRules: false,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (key: string, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!form.acceptRules) {
      setError("É necessário aceitar o regulamento.");
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError("As senhas não conferem.");
      return;
    }

    setLoading(true);
    try {
      const { user } = await apiFetch<{ user: User; accessToken?: string }>("/auth/register", {
        method: "POST",
        body: JSON.stringify(form),
      });
      setUser(user);
      router.push("/app");
    } catch (err: any) {
      setError(err.message || "Erro ao criar conta.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f7fff9] px-4">
      <div className="card w-full max-w-2xl p-8">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-[var(--brand-green)]">Faça parte do programa</p>
            <h1 className="text-2xl font-bold text-[var(--brand-dark)]">Cadastro</h1>
            <p className="text-sm text-gray-700">Dados seguros. Use um e-mail ativo para acompanhar suas indicações.</p>
          </div>
          <Link href="/login" className="btn-secondary">
            Já tenho conta
          </Link>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
          <div className="md:col-span-2">
            <label className="text-sm font-medium text-[var(--brand-dark)]">Nome completo</label>
            <input
              className="input mt-1"
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
              placeholder="Seu nome"
              required
            />
          </div>
          <div>
            <label className="text-sm font-medium text-[var(--brand-dark)]">E-mail</label>
            <input
              type="email"
              className="input mt-1"
              value={form.email}
              onChange={(e) => handleChange("email", e.target.value)}
              placeholder="voce@empresa.com"
              required
            />
          </div>
          <div>
            <label className="text-sm font-medium text-[var(--brand-dark)]">WhatsApp</label>
            <input
              className="input mt-1"
              value={form.whatsapp}
              onChange={(e) => handleChange("whatsapp", e.target.value)}
              placeholder="DDD + número"
              minLength={8}
              required
            />
          </div>
          <div>
            <label className="text-sm font-medium text-[var(--brand-dark)]">Tipo de participante</label>
            <select
              className="input mt-1"
              value={form.participantType}
              onChange={(e) => handleChange("participantType", e.target.value as ParticipantType)}
            >
              {participantOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-[var(--brand-dark)]">Senha</label>
            <input
              type="password"
              className="input mt-1"
              value={form.password}
              onChange={(e) => handleChange("password", e.target.value)}
              placeholder="••••••••"
              minLength={8}
              required
            />
          </div>
          <div>
            <label className="text-sm font-medium text-[var(--brand-dark)]">Confirmar senha</label>
            <input
              type="password"
              className="input mt-1"
              value={form.confirmPassword}
              onChange={(e) => handleChange("confirmPassword", e.target.value)}
              placeholder="••••••••"
              minLength={8}
              required
            />
          </div>
          <div className="md:col-span-2">
            <label className="flex items-start gap-3 text-sm text-gray-700">
              <input
                type="checkbox"
                className="mt-1"
                checked={form.acceptRules}
                onChange={(e) => handleChange("acceptRules", e.target.checked)}
              />
              <span>
                Confirmo que li e aceito o{" "}
                <Link href="/regulamento" className="font-semibold text-[var(--brand-green)] underline">
                  regulamento do programa de indicações
                </Link>{" "}
                da Dunamis Grow. Estou ciente das regras de elegibilidade e pagamento.
              </span>
            </label>
          </div>
          {error && (
            <div className="md:col-span-2 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
          )}
          <div className="md:col-span-2">
            <button type="submit" disabled={loading} className="btn-primary w-full justify-center">
              {loading ? "Criando conta..." : "Criar conta"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
