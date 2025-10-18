export const API_BASE_URL = "https://api-ainun.nuncorp.id";

export async function apiRequest(path: string, options: RequestInit = {}) {
  const token = typeof window !== "undefined" ? localStorage.getItem("access_token") : null;

  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  const text = await res.text(); 
  const data = text ? JSON.parse(text) : {};

  if (!res.ok) throw new Error(data.message || "API Error");
  return data;
}
