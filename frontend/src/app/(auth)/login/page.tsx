"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/contexts/auth-context";
import { User } from "@/types";

export default function LoginPage() {
  const router = useRouter();
  const { setUser } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const { user } = await apiFetch<{ user: User; accessToken?: string }>("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      setUser(user);
      router.push("/app");
    } catch (err: any) {
      setError(err.message || "Erro ao entrar.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f7fff9] px-4">
      <div className="card w-full max-w-md p-8">
        <div className="mb-6">
          <p className="text-sm font-semibold text-[var(--brand-green)]">Bem-vindo de volta</p>
          <h1 className="text-2xl font-bold text-[var(--brand-dark)]">Login</h1>
          <p className="text-sm text-gray-700">Acesse para enviar e acompanhar suas indicações.</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-[var(--brand-dark)]">E-mail</label>
            <input
              type="email"
              className="input mt-1"
              placeholder="voce@empresa.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="text-sm font-medium text-[var(--brand-dark)]">Senha</label>
            <input
              type="password"
              className="input mt-1"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {error && <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
          <button type="submit" disabled={loading} className="btn-primary w-full justify-center">
            {loading ? "Entrando..." : "Entrar"}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-gray-700">
          Ainda não participa?{" "}
          <Link href="/cadastro" className="font-semibold text-[var(--brand-green)]">
            Criar conta
          </Link>
        </p>
      </div>
    </div>
  );
}
