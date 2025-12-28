"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { ParticipantType, User, UserLevel, UserRole, UserStatus } from "@/types";
import { useAuth } from "@/contexts/auth-context";

const levels: UserLevel[] = ["bronze", "prata", "ouro"];
const statuses: UserStatus[] = ["active", "blocked"];
const participantTypes: ParticipantType[] = ["cliente", "parceiro", "profissional"];
const roles: UserRole[] = ["participant", "admin"];

export default function AdminUsuariosPage() {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [savingId, setSavingId] = useState<string | null>(null);

  const load = async () => {
    setError(null);
    try {
      const data = await apiFetch<User[]>("/admin/users", { method: "GET" });
      setUsers(data);
    } catch (err: any) {
      setError(err.message || "Erro ao carregar usuários.");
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

  const updateUser = async (
    id: string,
    changes: Partial<Pick<User, "level" | "status" | "participantType" | "role">>,
  ) => {
    setSavingId(id);
    try {
      await apiFetch(`/admin/users/${id}`, {
        method: "PATCH",
        body: JSON.stringify(changes),
      });
      await load();
    } catch (err: any) {
      setError(err.message || "Erro ao atualizar usuário.");
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-[var(--brand-dark)]">Usuários</h1>
        <p className="text-sm text-gray-700">Listagem de todos os participantes.</p>
      </div>
      {error && <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-gray-50">
              <tr className="text-xs uppercase text-gray-500">
                <th className="px-4 py-3 font-semibold">Nome</th>
                <th className="px-4 py-3 font-semibold">E-mail</th>
                <th className="px-4 py-3 font-semibold">Nível</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Tipo</th>
                <th className="px-4 py-3 font-semibold">Role</th>
                <th className="px-4 py-3 font-semibold">Criado em</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-6 text-center text-gray-600">
                    Nenhum usuário encontrado.
                  </td>
                </tr>
              ) : (
                users.map((user) => (
                  <tr key={user.id} className="border-t border-gray-100">
                    <td className="px-4 py-3 font-semibold text-[var(--brand-dark)]">{user.name}</td>
                    <td className="px-4 py-3 text-gray-700">{user.email}</td>
                    <td className="px-4 py-3">
                      <select
                        className="input"
                        value={user.level}
                        onChange={(e) => updateUser(user.id, { level: e.target.value as UserLevel })}
                        disabled={savingId === user.id}
                      >
                        {levels.map((lvl) => (
                          <option key={lvl} value={lvl}>
                            {lvl}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        className="input"
                        value={user.status}
                        onChange={(e) => updateUser(user.id, { status: e.target.value as UserStatus })}
                        disabled={savingId === user.id}
                      >
                        {statuses.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        className="input"
                        value={user.participantType}
                        onChange={(e) =>
                          updateUser(user.id, { participantType: e.target.value as ParticipantType })
                        }
                        disabled={savingId === user.id}
                      >
                        {participantTypes.map((pt) => (
                          <option key={pt} value={pt}>
                            {pt}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        className="input"
                        value={user.role}
                        onChange={(e) => updateUser(user.id, { role: e.target.value as UserRole })}
                        disabled={savingId === user.id}
                      >
                        {roles.map((r) => (
                          <option key={r} value={r}>
                            {r}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3 text-gray-700">
                      {user.createdAt ? new Date(user.createdAt).toLocaleDateString("pt-BR") : "-"}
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
