"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "@/contexts/auth-context";

const navItems = [
  { label: "Dashboard", href: "/app" },
  { label: "Nova Indicação", href: "/app/nova-indicacao" },
  { label: "Minhas Indicações", href: "/app/indicacoes" },
  { label: "Financeiro", href: "/app/financeiro" },
  { label: "Perfil", href: "/app/perfil" },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { user, loading, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [loading, user, router]);

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        <div className="text-sm text-gray-700">Carregando sessão...</div>
      </div>
    );
  }

  const handleLogout = async () => {
    await logout();
    router.push("/login");
  };

  const menu = [...navItems, ...(user.role === "admin" ? [{ label: "Admin", href: "/app/admin" }] : [])];

  return (
    <div className="min-h-screen bg-[#f7fff9] md:grid md:grid-cols-[240px_1fr]">
      <aside className="flex flex-col justify-between border-b border-gray-100 bg-white px-4 py-4 md:min-h-screen md:border-b-0 md:border-r md:py-6">
        <div>
          <div className="mb-8 flex items-center gap-2 text-lg font-bold text-[var(--brand-dark)]">
            <span className="h-3 w-3 rounded-full bg-[var(--brand-green)]" />
            Dunamis Indica
          </div>
          <nav className="space-y-1">
            {menu.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center rounded-lg px-3 py-2 text-sm font-medium transition ${
                    isActive
                      ? "bg-[var(--brand-green)]/20 text-[var(--brand-dark)]"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
        <button onClick={handleLogout} className="btn-secondary w-full justify-center text-sm">
          Sair
        </button>
      </aside>

      <div className="flex flex-col">
        <header className="flex items-center justify-between border-b border-gray-100 bg-white px-8 py-4">
          <div>
            <p className="text-xs uppercase text-gray-500">Usuário</p>
            <div className="text-sm font-semibold text-[var(--brand-dark)]">{user.name}</div>
            <div className="text-xs text-gray-600">
              Nível {user.level} · {user.participantType}
            </div>
          </div>
          <div className="rounded-full bg-[var(--brand-green)]/20 px-3 py-1 text-xs font-semibold text-[var(--brand-dark)]">
            Sessão autenticada
          </div>
        </header>
        <main className="flex-1 px-8 py-8">{children}</main>
      </div>
    </div>
  );
}
