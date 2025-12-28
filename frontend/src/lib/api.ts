const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api";

type ApiOptions = RequestInit & { ignoreAuthError?: boolean };

export async function apiFetch<T>(path: string, options: ApiOptions = {}): Promise<T> {
  const { ignoreAuthError, ...fetchOptions } = options;
  const res = await fetch(`${API_BASE}${path}`, {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(fetchOptions.headers || {}),
    },
    ...fetchOptions,
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    const message = body?.message || "Não foi possível completar a operação.";
    if (res.status === 401) {
      if (ignoreAuthError) {
        throw new Error("UNAUTHORIZED");
      }
      throw new Error("Sessão expirada. Faça login novamente.");
    }
    throw new Error(message);
  }

  if (res.status === 204) return {} as T;
  return res.json() as Promise<T>;
}

export { API_BASE };
